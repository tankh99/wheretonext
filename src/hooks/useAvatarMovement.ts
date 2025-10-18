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
  speed?: number; // Movement speed (0-1, lower = slower)
  radius?: number; // Globe radius
}

export function useAvatarMovement({
  startLat,
  startLon,
  targetLat,
  targetLon,
  onArrived,
  speed = 0.015,
  radius = 1,
}: UseAvatarMovementProps) {
  const [currentPosition, setCurrentPosition] = useState<THREE.Vector3>(
    new THREE.Vector3()
  );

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
  const progressRef = useRef(0);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    // If we have a target, calculate the path and start moving
    if (targetLat !== undefined && targetLon !== undefined) {
      const path = calculateGreatCirclePath(
        { lat: startLat, lon: startLon },
        { lat: targetLat, lon: targetLon },
        100,
        radius
      );

      pathRef.current = path;
      progressRef.current = 0;
      setIsMoving(true);

      const animate = () => {
        if (progressRef.current >= 1) {
          setIsMoving(false);
          if (onArrived) {
            onArrived(targetLat, targetLon);
          }
          return;
        }

        progressRef.current = Math.min(progressRef.current + speed, 1);
        const index = Math.floor(progressRef.current * (pathRef.current.length - 1));
        const nextIndex = Math.min(index + 1, pathRef.current.length - 1);
        const localProgress = (progressRef.current * (pathRef.current.length - 1)) - index;

        const currentPoint = pathRef.current[index];
        const nextPoint = pathRef.current[nextIndex];
        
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
  }, [targetLat, targetLon, startLat, startLon, speed, radius, onArrived]);

  return {
    position: currentPosition,
    isMoving,
  };
}

