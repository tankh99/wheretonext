import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { AvatarMesh } from "@/components/Avatar";

interface UseCameraControllerProps {
  cameraRef: React.RefObject<THREE.PerspectiveCamera | null>;
  controlsRef: React.RefObject<OrbitControls | null>;
  avatarMeshRef: React.RefObject<AvatarMesh | null>;
  avatarPosition: THREE.Vector3;
  isUserInteractingRef: React.RefObject<boolean>;
}

/**
 * Custom hook to manage camera behavior in the 3D globe scene.
 * Handles three distinct camera modes:
 * 1. Initial panning - smoothly positions camera when first loaded
 * 2. Eye-level panning - moves camera to avatar's perspective
 * 3. Avatar following - continuously tracks avatar with high-angle shot
 */
export function useCameraController({
  cameraRef,
  controlsRef,
  avatarMeshRef,
  avatarPosition,
  isUserInteractingRef,
}: UseCameraControllerProps) {
  const [isInitialPanning, setIsInitialPanning] = useState(true);
  const [isPanningToEyeLevel, setIsPanningToEyeLevel] = useState(false);
  const targetCameraPositionRef = useRef<THREE.Vector3 | null>(null);

  // Refs for animation frame access
  const isInitialPanningRef = useRef(isInitialPanning);
  const isPanningToEyeLevelRef = useRef(isPanningToEyeLevel);

  useEffect(() => {
    isInitialPanningRef.current = isInitialPanning;
  }, [isInitialPanning]);

  useEffect(() => {
    isPanningToEyeLevelRef.current = isPanningToEyeLevel;
  }, [isPanningToEyeLevel]);

  /**
   * Main camera update function to be called in the animation loop
   */
  const updateCamera = useCallback(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const avatarMesh = avatarMeshRef.current;
    const isUserInteracting = isUserInteractingRef.current;

    if (!camera || !controls) {
      console.log('[useCameraController] Early return - camera:', camera, 'controls:', controls);
      return;
    }

    // Mode 1: Initial panning to avatar
    if (isInitialPanningRef.current) {
      if (avatarPosition.length() > 0.1) {
        const targetPos = avatarPosition.clone();
        controls.target.lerp(targetPos, 0.05);

        const surfaceNormal = targetPos.clone().normalize();
        const idealCameraPos = targetPos.clone().add(surfaceNormal.clone().multiplyScalar(2));
        camera.position.lerp(idealCameraPos, 0.05);
        camera.up.lerp(surfaceNormal, 0.05);

        if (controls.target.distanceTo(targetPos) < 0.01) {
          controls.target.copy(targetPos);
          camera.position.copy(idealCameraPos);
          camera.up.copy(surfaceNormal);
          setIsInitialPanning(false);
        }
      }
      return;
    }

    // Mode 2: Panning to eye level
    if (isPanningToEyeLevelRef.current) {
      const avatar = avatarMesh?.group;
      if (!avatar) return;

      if (!targetCameraPositionRef.current) {
        // Calculate target position once
        const offset = new THREE.Vector3(0, 0.2, 0.65); // x, y (height), z (distance)
        targetCameraPositionRef.current = avatar.localToWorld(offset.clone());
        controls.enabled = false;
      }

      const targetPos = targetCameraPositionRef.current;
      if (targetPos) {
        camera.position.lerp(targetPos, 0.03);

        const avatarWorldPos = new THREE.Vector3();
        avatar.getWorldPosition(avatarWorldPos);
        controls.target.lerp(avatarWorldPos, 0.03);

        const surfaceNormal = avatarWorldPos.clone().normalize();
        camera.up.lerp(surfaceNormal, 0.03);

        if (camera.position.distanceTo(targetPos) < 0.01) {
          setIsPanningToEyeLevel(false);
          targetCameraPositionRef.current = null;
          controls.enabled = true;
        }
      }
      return;
    }

    // Mode 3: Follow avatar (when not in other modes and user isn't interacting)
    if (avatarMesh && !isUserInteracting) {
      const avatar = avatarMesh.group;

      // Capture previous frame state before mutating target
      const previousTarget = controls.target.clone();
      const previousOffset = camera.position.clone().sub(previousTarget);
      const preservedDistance = previousOffset.length();

      const avatarWorldPos = new THREE.Vector3();
      avatar.getWorldPosition(avatarWorldPos);

      // Target the avatar directly
      const cameraTarget = avatarWorldPos;
      controls.target.lerp(cameraTarget, 0.05);

      const surfaceNormal = avatarWorldPos.clone().normalize();

      // Stable planar/back direction based on previous offset
      let planarDirection = previousOffset.clone().projectOnPlane(surfaceNormal);
      if (planarDirection.lengthSq() < 1e-6) {
        // Fallback to a deterministic tangent if projection degenerates
        planarDirection = surfaceNormal.clone().cross(new THREE.Vector3(0, 1, 0));
        if (planarDirection.lengthSq() < 1e-6) {
          // If still degenerate (at poles), cross with X axis
          planarDirection = surfaceNormal.clone().cross(new THREE.Vector3(1, 0, 0));
        }
      }
      planarDirection.normalize();

      // High-angle shot: choose polar angle and derive vertical/horizontal components
      const highAngle = Math.PI * 0.5 * 0.6; // ~54 degrees
      const height = preservedDistance * Math.sin(highAngle);
      const horizontalDistance = preservedDistance * Math.cos(highAngle);

      const offset = planarDirection
        .multiplyScalar(horizontalDistance)
        .add(surfaceNormal.clone().multiplyScalar(height));

      const idealCameraPos = controls.target.clone().add(offset);

      camera.position.lerp(idealCameraPos, 0.05);
      camera.up.lerp(surfaceNormal, 0.05);
    }
  }, [cameraRef, controlsRef, avatarMeshRef, isUserInteractingRef, avatarPosition]);

  /**
   * Trigger eye-level camera view
   */
  const panToEyeLevel = () => {
    setIsPanningToEyeLevel(true);
  };

  /**
   * Reset to initial panning state
   */
  const resetToInitialPan = () => {
    setIsInitialPanning(true);
  };

  return {
    updateCamera,
    panToEyeLevel,
    resetToInitialPan,
    cameraState: {
      isInitialPanning,
      isPanningToEyeLevel,
    },
  };
}

