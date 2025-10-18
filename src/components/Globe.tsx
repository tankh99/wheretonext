"use client";

import {useEffect, useRef} from "react";
import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";
import {
  createAvatar,
  updateAvatarPosition,
  animateAvatar,
  disposeAvatar,
  type AvatarMesh,
} from "./Avatar";
import {useAvatarMovement} from "@/hooks/useAvatarMovement";

interface GlobeProps {
  avatarLat?: number;
  avatarLon?: number;
  targetLat?: number;
  targetLon?: number;
  avatarColor?: string;
  onAvatarArrived?: (lat: number, lon: number) => void;
  onGlobeClick?: (lat: number, lon: number) => void;
}

export default function Globe({
  avatarLat = 40.7128,
  avatarLon = -74.006,
  targetLat,
  targetLon,
  avatarColor = "#4A90E2",
  onAvatarArrived,
  onGlobeClick,
}: GlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const avatarMeshRef = useRef<AvatarMesh | null>(null);

  const {position: avatarPosition, isMoving} = useAvatarMovement({
    startLat: avatarLat,
    startLon: avatarLon,
    targetLat,
    targetLon,
    onArrived: onAvatarArrived,
    radius: 1.02, // Slightly above globe surface
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Setup renderer
    const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Setup scene
    const scene = new THREE.Scene();

    // Setup camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 3);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 3, 5);
    dirLight.castShadow = true;
    scene.add(ambientLight);
    scene.add(dirLight);

    // Create Earth
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const earthTextureUrl =
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg";

    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff, // White color so texture shows its true colors
    });
    const earthMesh = new THREE.Mesh(geometry, earthMaterial);
    earthMesh.receiveShadow = true;
    scene.add(earthMesh);

    let disposed = false;
    textureLoader.load(
      earthTextureUrl,
      (texture) => {
        if (!disposed) {
          earthMaterial.map = texture;
          earthMaterial.color.setHex(0xffffff); // Ensure no color tint
          earthMaterial.needsUpdate = true;
        }
      },
      undefined,
      () => {
        // Texture load failed; use a blue-ish earth color as fallback
        if (!disposed) {
          earthMaterial.color.setHex(0x2244aa);
        }
      }
    );

    // Create avatar
    const avatar = createAvatar(scene, avatarPosition, avatarColor);
    avatarMeshRef.current = avatar;

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 1.5;
    controls.maxDistance = 6;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.3;

    // Handle globe clicks
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleClick = (event: MouseEvent) => {
      if (!onGlobeClick) return;

      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(earthMesh);

      if (intersects.length > 0) {
        const point = intersects[0].point;
        const normalized = point.clone().normalize();
        
        // Convert to lat/lon
        const lat = 90 - Math.acos(normalized.y) * (180 / Math.PI);
        const lon = ((270 + Math.atan2(normalized.x, normalized.z) * (180 / Math.PI)) % 360) - 180;
        
        onGlobeClick(lat, lon);
      }
    };

    container.addEventListener("click", handleClick);

    // Animation loop
    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      if (!isMoving) {
        earthMesh.rotation.y += 0.001; // gentle auto-rotation when not moving
      }

      // Animate avatar
      if (avatarMeshRef.current) {
        animateAvatar(avatarMeshRef.current, isMoving);
      }
      
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      container.removeEventListener("click", handleClick);
      
      if (avatarMeshRef.current) {
        disposeAvatar(scene, avatarMeshRef.current);
        avatarMeshRef.current = null;
      }
      
      controls.dispose();
      geometry.dispose();
      earthMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onGlobeClick, isMoving, avatarColor, avatarPosition]);

  // Update avatar position when it changes
  useEffect(() => {
    if (avatarMeshRef.current) {
      updateAvatarPosition(avatarMeshRef.current.group, avatarPosition);
    }
  }, [avatarPosition]);

  return (
    <div className="w-full h-full" ref={containerRef} />
  );
}


