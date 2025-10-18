"use client";

import {useEffect, useRef} from "react";
import {
  AmbientLight,
  DirectionalLight,
  Mesh,
  MeshPhongMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  TextureLoader,
  WebGLRenderer,
} from "three";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";

export default function Globe() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new WebGLRenderer({antialias: true, alpha: true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 3);

    const ambientLight = new AmbientLight(0xffffff, 0.7);
    const dirLight = new DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 3, 5);
    scene.add(ambientLight);
    scene.add(dirLight);

    const geometry = new SphereGeometry(1, 64, 64);
    const textureLoader = new TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const earthTextureUrl =
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg";

    const earthMaterial = new MeshPhongMaterial();
    const earthMesh = new Mesh(geometry, earthMaterial);
    scene.add(earthMesh);

    let disposed = false;
    textureLoader.load(
      earthTextureUrl,
      (texture) => {
        if (!disposed) {
          earthMaterial.map = texture;
          earthMaterial.needsUpdate = true;
        }
      },
      undefined,
      () => {
        // Texture load failed; keep a solid material so the globe still renders
      }
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 1.5;
    controls.maxDistance = 6;

    let animationFrameId = 0;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      earthMesh.rotation.y += 0.0015; // gentle auto-rotation
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();
      geometry.dispose();
      earthMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[360px] sm:h-[420px] md:h-[520px] rounded-xl border border-black/10 dark:border-white/15 overflow-hidden"
    />
  );
}


