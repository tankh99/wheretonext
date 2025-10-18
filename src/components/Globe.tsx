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
  const controlsRef = useRef<OrbitControls | null>(null);
  const targetPositionRef = useRef<THREE.Vector3 | null>(null);
  
  // Use refs for callbacks to avoid recreating the scene
  const onGlobeClickRef = useRef(onGlobeClick);
  const onAvatarArrivedRef = useRef(onAvatarArrived);
  
  useEffect(() => {
    onGlobeClickRef.current = onGlobeClick;
    onAvatarArrivedRef.current = onAvatarArrived;
  }, [onGlobeClick, onAvatarArrived]);

  const {position: avatarPosition, isMoving} = useAvatarMovement({
    startLat: avatarLat,
    startLon: avatarLon,
    targetLat,
    targetLon,
    onArrived: onAvatarArrived,
    radius: 1.02, // Slightly above globe surface
  });

  // Setup scene only once on mount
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

    // Cinematic Lighting with red and blue tones
    const ambientLight = new THREE.AmbientLight(0x86c0d5, 0.4);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 3, 5);
    dirLight.castShadow = true;
    
    // Add colored accent lights for futuristic effect
    const blueLight = new THREE.PointLight(0x86c0d5, 0.8, 10);
    blueLight.position.set(-3, 2, 3);
    const redLight = new THREE.PointLight(0xa2171d, 0.6, 10);
    redLight.position.set(3, -2, -3);
    
    scene.add(ambientLight);
    scene.add(dirLight);
    scene.add(blueLight);
    scene.add(redLight);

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

    // Create avatar as a child of the Earth mesh so it rotates with the globe
    // Initial position will be updated in separate effect
    const avatar = createAvatar(earthMesh, new THREE.Vector3(0, 1.02, 0), avatarColor);
    avatarMeshRef.current = avatar;

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 0.5; // Allow zooming closer to character
    controls.maxDistance = 6; // Allow zooming out to see full globe
    controls.autoRotate = false; // Disabled auto-rotation
    controls.autoRotateSpeed = 0;
    controlsRef.current = controls;

    // Handle globe clicks
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleClick = (event: MouseEvent) => {
      if (!onGlobeClickRef.current) return;

      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(earthMesh);

      if (intersects.length > 0) {
        const point = intersects[0].point;
        
        // Convert world space point to Earth's local space
        // since the avatar is a child of the Earth mesh
        const localPoint = earthMesh.worldToLocal(point.clone());
        const normalized = localPoint.normalize();
        
        // Convert to lat/lon using the same formula as latLonToVector3
        // phi: angle from north pole (0 to 180 degrees)
        // theta: angle from prime meridian (-180 to 180 degrees)
        const phi = Math.acos(normalized.y); // 0 to PI
        const theta = Math.atan2(normalized.z, -normalized.x); // -PI to PI
        
        const lat = 90 - (phi * 180 / Math.PI); // Convert phi to latitude
        const lon = (theta * 180 / Math.PI) - 180; // Convert theta to longitude
        
        // Store the target position for camera centering
        targetPositionRef.current = localPoint.clone();
        
        onGlobeClickRef.current(lat, lon);
      }
    };

    container.addEventListener("click", handleClick);

    // Animation loop
    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Animate avatar
      if (avatarMeshRef.current) {
        animateAvatar(avatarMeshRef.current, isMoving);
      }

      // Keep camera focused on avatar with slow, cinematic panning
      if (avatarMeshRef.current) {
        // Get avatar's world position
        const avatarWorldPos = new THREE.Vector3();
        avatarMeshRef.current.group.getWorldPosition(avatarWorldPos);
        
        // Very slowly lerp the camera orbit target to follow the avatar (slow cinematic panning)
        controls.target.lerp(avatarWorldPos, 0.01);
        
        // Calculate surface normal (direction from globe center to avatar)
        const surfaceNormal = avatarWorldPos.clone().normalize();
        
        // Get current zoom distance (preserve user's zoom level)
        const currentDistance = camera.position.distanceTo(controls.target);
        
        // Calculate ideal camera position: maintain distance but follow avatar around globe
        // Position camera along the surface normal at the user's chosen distance
        const idealCameraPos = avatarWorldPos.clone().add(
          surfaceNormal.clone().multiplyScalar(currentDistance)
        );
        
        // Slowly move camera to follow avatar around the globe (preserves zoom distance)
        camera.position.lerp(idealCameraPos, 0.01);
        
        // Update camera's up vector to match the surface normal (slow rotation)
        // This keeps the camera oriented correctly relative to the globe
        const targetUp = avatarWorldPos.clone().normalize();
        camera.up.lerp(targetUp, 0.1);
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
        disposeAvatar(earthMesh, avatarMeshRef.current);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [avatarColor]); // Only recreate scene if color changes (callbacks use refs)

  // Update avatar position when it changes
  useEffect(() => {
    if (avatarMeshRef.current) {
      updateAvatarPosition(avatarMeshRef.current.group, avatarPosition);
    }
  }, [avatarPosition]);

  return (
    <div className="w-full h-full relative" ref={containerRef}>
      {/* Futuristic corner decorations */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#86c0d5] 
                     opacity-50 pointer-events-none z-10" />
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#a2171d] 
                     opacity-50 pointer-events-none z-10" />
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#a2171d] 
                     opacity-50 pointer-events-none z-10" />
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#86c0d5] 
                     opacity-50 pointer-events-none z-10" />
    </div>
  );
}


