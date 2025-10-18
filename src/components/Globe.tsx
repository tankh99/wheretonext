"use client";

import {useEffect, useRef, useState} from "react";
import * as THREE from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";
import {Sky} from "three/examples/jsm/objects/Sky.js";
import {
  createAvatar,
  updateAvatarPosition,
  animateAvatar,
  disposeAvatar,
  type AvatarMesh,
} from "./Avatar";
import {useAvatarMovement} from "@/hooks/useAvatarMovement";
import {createWorldTexture} from "@/utils/textureUtils";
import ActivityPopup from "./ActivityPopup";

interface GlobeProps {
  avatarLat?: number;
  avatarLon?: number;
  targetLat?: number;
  targetLon?: number;
  avatarColor?: string;
  onAvatarArrived?: (lat: number, lon: number) => void;
  onGlobeClick?: (lat: number, lon: number) => void;
  avatarActivity?: string | null;
  popups?: React.RefObject<{ id: number; type: 'image' | 'video'; content: string }[]>;
}

export default function Globe({
  avatarLat = 40.7128,
  avatarLon = -74.006,
  targetLat,
  targetLon,
  avatarColor = "#4A90E2",
  onAvatarArrived,
  onGlobeClick,
  avatarActivity,
  popups,
}: GlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const avatarMeshRef = useRef<AvatarMesh | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const targetPositionRef = useRef<THREE.Vector3 | null>(null);
  const pickingContextRef = useRef<CanvasRenderingContext2D | null>(null);
  const colorToCountryMapRef = useRef<Map<string, string> | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const isDraggingRef = useRef(false);
  const isUserInteractingRef = useRef(false);
  const mouseDownPosRef = useRef<THREE.Vector2 | null>(null);
  const [speechBubble, setSpeechBubble] = useState<{x: number; y: number; text: string} | null>(null);
  const avatarActivityRef = useRef(avatarActivity);
  const [popupPositions, setPopupPositions] = useState<{ id: number; x: number; y: number; content: string; type: 'image' | 'video'}[]>([]);
  const [isPanningToEyeLevel, setIsPanningToEyeLevel] = useState(false);
  const isPanningToEyeLevelRef = useRef(isPanningToEyeLevel);
  useEffect(() => {
    isPanningToEyeLevelRef.current = isPanningToEyeLevel;
  }, [isPanningToEyeLevel]);
  const targetCameraPositionForPanRef = useRef<THREE.Vector3 | null>(null);
  const [isInitialPanning, setIsInitialPanning] = useState(true);
  const isInitialPanningRef = useRef(isInitialPanning);
  useEffect(() => {
    isInitialPanningRef.current = isInitialPanning;
  }, [isInitialPanning]);
  
  useEffect(() => {
    avatarActivityRef.current = avatarActivity;
  }, [avatarActivity]);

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
    onArrived: (lat, lon) => {
      if (onAvatarArrivedRef.current) {
        onAvatarArrivedRef.current(lat, lon);
      }
    },
    radius: 1, // Slightly above globe surface
  });

  const isMovingRef = useRef(isMoving);
  useEffect(() => {
    isMovingRef.current = isMoving;
  }, [isMoving]);

  // Setup scene only once on mount
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Setup renderer
    const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.8; // Increased exposure for a brighter look
    container.appendChild(renderer.domElement);

    // Setup scene
    const scene = new THREE.Scene();

    // Add sky
    const sky = new Sky();
    sky.scale.setScalar(1000);
    scene.add(sky);

    const sun = new THREE.Vector3();

    const effectController = {
      turbidity: 10,
      rayleigh: 2,
      mieCoefficient: 0.005,
      mieDirectionalG: 0.8,
      elevation: 5,
      azimuth: 180,
    };

    const uniforms = sky.material.uniforms;
    uniforms["turbidity"].value = effectController.turbidity;
    uniforms["rayleigh"].value = effectController.rayleigh;
    uniforms["mieCoefficient"].value = effectController.mieCoefficient;
    uniforms["mieDirectionalG"].value = effectController.mieDirectionalG;

    const phi = THREE.MathUtils.degToRad(90 - effectController.elevation);
    const theta = THREE.MathUtils.degToRad(effectController.azimuth);

    sun.setFromSphericalCoords(1, phi, theta);

    uniforms["sunPosition"].value.copy(sun);

    // Setup camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 3);

    // Cinematic Lighting with red and blue tones
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7); // Upped intensity
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5); // Upped intensity
    dirLight.position.set(5, 3, 5);
    dirLight.castShadow = true;
    
    // Add a hemisphere light for a soft, ambient glow
    const hemisphereLight = new THREE.HemisphereLight(0x86c0d5, 0x544284, 0.5);
    
    // Add colored accent lights for futuristic effect
    const blueLight = new THREE.PointLight(0x86c0d5, 0.8, 10);
    blueLight.position.set(-3, 2, 3);
    const redLight = new THREE.PointLight(0xa2171d, 0.6, 10);
    redLight.position.set(3, -2, -3);
    
    scene.add(ambientLight);
    scene.add(dirLight);
    scene.add(hemisphereLight);
    // The colored lights might be too much with the sky, let's remove them for now.
    // scene.add(blueLight);
    // scene.add(redLight);

    // Create Earth
    const geometry = new THREE.SphereGeometry(1, 12, 12);
    const earthMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      flatShading: true,
    });
    const earthMesh = new THREE.Mesh(geometry, earthMaterial);
    earthMesh.receiveShadow = true;
    scene.add(earthMesh);

    let disposed = false;

    createWorldTexture()
      .then(({canvas, pickingCanvas, colorToCountryMap}) => {
        if (!disposed) {
          const texture = new THREE.CanvasTexture(canvas);
          texture.needsUpdate = true;
          earthMaterial.map = texture;
          earthMaterial.needsUpdate = true;

          pickingContextRef.current = pickingCanvas.getContext("2d");
          colorToCountryMapRef.current = colorToCountryMap;
        }
      })
      .catch(() => {
        // Texture creation failed; use a blue-ish earth color as fallback
        if (!disposed) {
          earthMaterial.color.setHex(0x2244aa);
        }
      });

    // Create avatar as a child of the Earth mesh so it rotates with the globe
    // Initial position will be updated in separate effect
    const avatar = createAvatar(earthMesh, new THREE.Vector3(0, 1, 0), avatarColor);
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

    const onInteractionStart = () => {
      isUserInteractingRef.current = true;
    };

    const onInteractionEnd = () => {
      isUserInteractingRef.current = false;
    };

    controls.addEventListener("start", onInteractionStart);
    controls.addEventListener("end", onInteractionEnd);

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

    const handleMouseDown = (event: MouseEvent) => {
      isDraggingRef.current = false;
      mouseDownPosRef.current = new THREE.Vector2(event.clientX, event.clientY);
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (mouseDownPosRef.current) {
        const currentMousePos = new THREE.Vector2(event.clientX, event.clientY);
        if (mouseDownPosRef.current.distanceTo(currentMousePos) > 2) {
          isDraggingRef.current = true;
        }
      }

      if (!pickingContextRef.current || !colorToCountryMapRef.current) return;

      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObject(earthMesh);

      if (intersects.length > 0) {
        const uv = intersects[0].uv;
        if (uv) {
          const x = Math.floor(uv.x * pickingContextRef.current.canvas.width);
          const y = Math.floor(uv.y * pickingContextRef.current.canvas.height);
          const pixel = pickingContextRef.current.getImageData(x, y, 1, 1).data;
          const color = `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`;

          const country = colorToCountryMapRef.current.get(color);
          setHoveredCountry(country || null);
          return;
        }
      }
      setHoveredCountry(null);
    };

    const handleMouseUp = (event: MouseEvent) => {
      if (!isDraggingRef.current) {
        handleClick(event);
      }
      mouseDownPosRef.current = null;
    };

    container.addEventListener("mousedown", handleMouseDown);
    container.addEventListener("mouseup", handleMouseUp);
    container.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Animate avatar
      if (avatarMeshRef.current) {
        animateAvatar(avatarMeshRef.current, isMoving);
      }

      // Update speech bubble position
      if (avatarActivityRef.current && avatarMeshRef.current && container) {
        const avatarWorldPos = new THREE.Vector3();
        avatarMeshRef.current.group.getWorldPosition(avatarWorldPos);
        
        // Project 3D position to 2D screen coordinates
        const screenPos = avatarWorldPos.clone().project(camera);
        const x = (screenPos.x * 0.5 + 0.5) * container.clientWidth;
        const y = (-screenPos.y * 0.5 + 0.5) * container.clientHeight;
        
        setSpeechBubble({ x, y, text: avatarActivityRef.current });
      } else {
        setSpeechBubble(null);
      }
      // Update popup positions
      if (popups?.current && popups.current.length > 0 && avatarMeshRef.current && container) {
        const avatarWorldPos = new THREE.Vector3();
        avatarMeshRef.current.group.getWorldPosition(avatarWorldPos);
        const screenPos = avatarWorldPos.clone().project(camera);
        const baseX = (screenPos.x * 0.5 + 0.5) * container.clientWidth;
        const baseY = (-screenPos.y * 0.5 + 0.5) * container.clientHeight;

        const radius = 150; // pixels
        const totalPopups = popups.current.length;
        const rotationSpeed = 0.00025; // radians per ms
        const newPopupPositions = popups.current.map((popup, index) => {
            const angle = (index / totalPopups) * 2 * Math.PI + Date.now() * rotationSpeed;
            const x = baseX + radius * Math.cos(angle);
            const y = baseY + radius * Math.sin(angle);
            return { ...popup, x, y };
        });
        setPopupPositions(newPopupPositions);
      } else {
        setPopupPositions([]);
      }

      if (isInitialPanningRef.current) {
        const controls = controlsRef.current;
        if (controls && avatarPosition.length() > 0.1) {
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
    } else if (isPanningToEyeLevelRef.current) {
        const avatar = avatarMeshRef.current?.group;
        const controls = controlsRef.current;
        if (avatar && controls) {
          if (!targetCameraPositionForPanRef.current) {
            // Calculate target position once
            const offset = new THREE.Vector3(0, 0.2, 0.65); // x, y (height), z (distance)
            targetCameraPositionForPanRef.current = avatar.localToWorld(
              offset.clone()
            );
            controls.enabled = false;
          }

          const targetPos = targetCameraPositionForPanRef.current;
          if (targetPos) {
            camera.position.lerp(targetPos, 0.03);

            const avatarWorldPos = new THREE.Vector3();
            avatar.getWorldPosition(avatarWorldPos);
            controls.target.lerp(avatarWorldPos, 0.03);

            const surfaceNormal = avatarWorldPos.clone().normalize();
            camera.up.lerp(surfaceNormal, 0.03);

            if (camera.position.distanceTo(targetPos) < 0.01) {
              setIsPanningToEyeLevel(false);
              targetCameraPositionForPanRef.current = null;
              controls.enabled = true;
            }
          }
        }
      } else if (
        avatarMeshRef.current &&
        isMovingRef.current
      ) {
        const controls = controlsRef.current;
        if (controls) {
          // Get avatar's world position
          const avatarWorldPos = new THREE.Vector3();
          avatarMeshRef.current.group.getWorldPosition(avatarWorldPos);

          // Add a slight offset to the target to look slightly above the avatar's center
          const targetOffset = avatarWorldPos.clone().normalize().multiplyScalar(0.1);
          const cameraTarget = avatarWorldPos.clone().add(targetOffset);

          // Very slowly lerp the camera orbit target to follow the avatar
          controls.target.lerp(cameraTarget, 0.02);

          // Calculate surface normal (direction from globe center to avatar)
          const surfaceNormal = avatarWorldPos.clone().normalize();

          // Get current zoom distance (preserve user's zoom level)
          const currentDistance = camera.position.distanceTo(controls.target);

          // Calculate ideal camera position: maintain distance but follow avatar around globe
          // Position camera along the surface normal at the user's chosen distance
          const idealCameraPos = cameraTarget
            .clone()
            .add(surfaceNormal.clone().multiplyScalar(currentDistance));

          // Slowly move camera to follow avatar around the globe (preserves zoom distance)
          camera.position.lerp(idealCameraPos, 0.02);

          // Update camera's up vector to ensure it's always "up" relative to the avatar's orientation
          const targetUp = surfaceNormal;
          camera.up.lerp(targetUp, 0.1);
        }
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
      container.removeEventListener("mousedown", handleMouseDown);
      container.removeEventListener("mouseup", handleMouseUp);
      container.removeEventListener("mousemove", handleMouseMove);
      
      if (avatarMeshRef.current) {
        disposeAvatar(earthMesh, avatarMeshRef.current);
        avatarMeshRef.current = null;
      }
      
      controls.removeEventListener("start", onInteractionStart);
      controls.removeEventListener("end", onInteractionEnd);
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
      const raisedPosition = avatarPosition.clone().multiplyScalar(1.00);
      updateAvatarPosition(avatarMeshRef.current.group, raisedPosition);
    }
  }, [avatarPosition]);

  return (
    <div className="w-full h-full relative" ref={containerRef}>
      {/* Speech Bubble */}
      {speechBubble && (
        <div
          className="speech-bubble"
          style={{
            left: speechBubble.x,
            top: speechBubble.y,
          }}
        >
          {speechBubble.text}
        </div>
      )}

      {/* Popups */}
      {popupPositions.map(p => (
        <ActivityPopup
          key={p.id}
          content={p.content}
          type={p.type}
          style={{
            left: p.x,
            top: p.y,
          }}
        />
      ))}

      {/* Futuristic corner decorations */}
      <div
        className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#86c0d5] 
                     opacity-50 pointer-events-none z-10"
      />
      <div
        className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#a2171d] 
                     opacity-50 pointer-events-none z-10"
      />
      <div
        className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#a2171d] 
                     opacity-50 pointer-events-none z-10"
      />
      <div
        className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#86c0d5] 
                     opacity-50 pointer-events-none z-10"
      />
      {hoveredCountry && (
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white 
                       px-4 py-2 rounded-full shadow-lg pointer-events-none z-20"
        >
          {hoveredCountry}
        </div>
      )}
    </div>
  );
}


