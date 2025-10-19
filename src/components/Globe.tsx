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
import {useCameraController} from "@/hooks/useCameraController";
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
  popupRadiusPx?: number;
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
  popupRadiusPx = 240,
}: GlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const avatarMeshRef = useRef<AvatarMesh | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetPositionRef = useRef<THREE.Vector3 | null>(null);
  const pickingContextRef = useRef<CanvasRenderingContext2D | null>(null);
  const colorToCountryMapRef = useRef<Map<string, string> | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const isDraggingRef = useRef(false);
  const isUserInteractingRef = useRef(false);
  const mouseDownPosRef = useRef<THREE.Vector2 | null>(null);
  const [speechBubble, setSpeechBubble] = useState<{x: number; y: number; text: string} | null>(null);
  const avatarActivityRef = useRef(avatarActivity);
  const [popupPositions, setPopupPositions] = useState<{ id: number; x: number; y: number; content: string; type: 'image' | 'video'; delayMs?: number }[]>([]);
  const popupAnimationStartTime = useRef<number | null>(null);
  const prevPopupCount = useRef(0);
  
  useEffect(() => {
    avatarActivityRef.current = avatarActivity;
  }, [avatarActivity]);

  // Use refs for callbacks to avoid recreating the scene

  const {position: avatarPosition, isMoving} = useAvatarMovement({
    startLat: avatarLat,
    startLon: avatarLon,
    targetLat,
    targetLon,
    onArrived: (lat, lon) => {
      if (onAvatarArrived) {
        onAvatarArrived(lat, lon);
      }
    },
    radius: 1, // Slightly above globe surface
  });

  const isMovingRef = useRef(isMoving);
  useEffect(() => {
    isMovingRef.current = isMoving;
  }, [isMoving]);

  // Camera controller hook
  const { updateCamera } = useCameraController({
    cameraRef,
    controlsRef,
    avatarMeshRef,
    avatarPosition,
    isUserInteractingRef,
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
    cameraRef.current = camera;
    console.log('[Globe] Camera ref set:', cameraRef.current);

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
    console.log('[Globe] Controls ref set:', controlsRef.current);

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
      if (!onGlobeClick) return;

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
        
        if (onGlobeClick) {
          onGlobeClick(lat, lon);
        }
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
      if (popups?.current && popups.current.length === 6 && avatarMeshRef.current && container) {
        const totalPopups = popups.current.length;
        if (popupAnimationStartTime.current === null || prevPopupCount.current !== totalPopups) {
            popupAnimationStartTime.current = Date.now();
        }
        prevPopupCount.current = totalPopups;

        // Center around current camera/viewport center
        const baseX = container.clientWidth * 0.5;
        const baseY = container.clientHeight * 0.5;

        const staggerDelayMs = 100; // Fast sequential reveal per bubble

        const finalRadius = popupRadiusPx; // pixels
        const currentRadius = finalRadius; // Radius is now instant
        const rotationSpeed = 0.00025; // radians per ms
        
        const newPopupPositions = popups.current.map((popup, index) => {
            const baseAngle = (index / totalPopups) * 2 * Math.PI;
            const rotationAngle = Date.now() * rotationSpeed;

            const angle = baseAngle + rotationAngle;

            const x = baseX + currentRadius * Math.cos(angle);
            const y = baseY + currentRadius * Math.sin(angle);
            return { ...popup, x, y, delayMs: index * staggerDelayMs };
        });
        setPopupPositions(newPopupPositions);
      } else {
        popupAnimationStartTime.current = null;
        prevPopupCount.current = 0;
        setPopupPositions([]);
      }

      // Update camera position and target using the camera controller
      updateCamera();
      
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

      // Clear refs to prevent stale references
      console.log('[Globe] Cleanup - clearing refs');
      cameraRef.current = null;
      controlsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef.current, avatarColor]); // Only recreate scene if color changes (callbacks use refs)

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
            // Fast staggered reveal
            animationDelay: `${p.delayMs ?? 0}ms`,
            animationDuration: '250ms',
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


