"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { calculateGreatCirclePath } from "@/utils/globeUtils";

interface UseAvatarMovementProps {
  startLat: number;
  startLon: number;
  targetLat?: number;
  targetLon?: number;
  onArrived?: (lat: number, lon: number) => void;
  speed?: number; // Constant speed in units per millisecond
  radius?: number; // Globe radius
}

export function useAvatarMovement({
  startLat,
  startLon,
  targetLat,
  targetLon,
  onArrived,
  speed = 0.0004, // Constant speed in units per millisecond
  radius = 1,
}: UseAvatarMovementProps) {
  const [currentPosition, setCurrentPosition] = useState<THREE.Vector3>(
    new THREE.Vector3()
  );

  const onArrivedRef = useRef(onArrived);
  useEffect(() => {
    onArrivedRef.current = onArrived;
  }, [onArrived]);

  // Initialize position
  useEffect(() => {
    const phi = (90 - startLat) * (Math.PI / 180);
    const theta = (startLon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    setCurrentPosition(new THREE.Vector3(x, y, z));
  }, [startLat, startLon, radius]);

  const [isMoving, setIsMoving] = useState(false);
  const pathRef = useRef<THREE.Vector3[]>([]);
  const startTimeRef = useRef<number>(0);
  const durationRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    // If we have a target, calculate the path and start moving
    if (targetLat !== undefined && targetLon !== undefined) {
      // Check if we're already at the destination (or very close)
      const latDiff = Math.abs(targetLat - startLat);
      const lonDiff = Math.abs(targetLon - startLon);
      const threshold = 0.01; // ~1km tolerance
      
      if (latDiff < threshold && lonDiff < threshold) {
        // Already at destination, no need to move
        setIsMoving(false);
        if (onArrivedRef.current) {
          onArrivedRef.current(targetLat, targetLon);
        }
        return;
      }

      const path = calculateGreatCirclePath(
        { lat: startLat, lon: startLon },
        { lat: targetLat, lon: targetLon },
        100,
        radius
      );

      // Validate path has enough points
      if (!path || path.length < 2) {
        console.warn("Path too short, already at destination");
        setIsMoving(false);
        if (onArrivedRef.current) {
          onArrivedRef.current(targetLat, targetLon);
        }
        return;
      }

      // Calculate total path distance
      let totalDistance = 0;
      for (let i = 0; i < path.length - 1; i++) {
        totalDistance += path[i].distanceTo(path[i + 1]);
      }

      // Check if distance is too small
      if (totalDistance < 0.001) {
        console.warn("Distance too small, already at destination");
        setIsMoving(false);
        if (onArrivedRef.current) {
          onArrivedRef.current(targetLat, targetLon);
        }
        return;
      }

      // Calculate duration based on distance and constant speed
      const duration = totalDistance / speed;

      pathRef.current = path;
      startTimeRef.current = Date.now();
      durationRef.current = duration;
      setIsMoving(true);

      const animate = () => {
        const elapsed = Date.now() - startTimeRef.current;
        const progress = Math.min(elapsed / durationRef.current, 1);

        if (progress >= 1 || isNaN(progress)) {
          // Ensure we end exactly at the target
          setCurrentPosition(pathRef.current[pathRef.current.length - 1]);
          setIsMoving(false);
          if (onArrivedRef.current) {
            onArrivedRef.current(targetLat, targetLon);
          }
          return;
        }

        const index = Math.floor(progress * (pathRef.current.length - 1));
        const nextIndex = Math.min(index + 1, pathRef.current.length - 1);
        const localProgress = (progress * (pathRef.current.length - 1)) - index;

        const currentPoint = pathRef.current[index];
        const nextPoint = pathRef.current[nextIndex];
        
        // Safety check
        if (!currentPoint || !nextPoint || isNaN(localProgress)) {
          console.error("Invalid animation state", { currentPoint, nextPoint, localProgress, progress, index, nextIndex });
          setIsMoving(false);
          if (onArrivedRef.current) {
            onArrivedRef.current(targetLat, targetLon);
          }
          return;
        }
        
        const interpolated = new THREE.Vector3().lerpVectors(
          currentPoint,
          nextPoint,
          localProgress
        );

        setCurrentPosition(interpolated);
        animationFrameRef.current = requestAnimationFrame(animate);
      };

      animate();
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [targetLat, targetLon, startLat, startLon, speed, radius]);

  return {
    position: currentPosition,
    isMoving,
  };
}

