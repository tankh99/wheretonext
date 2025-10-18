import * as THREE from "three";

export interface AvatarMesh {
  group: THREE.Group;
  body: THREE.Mesh;
  animationTime: number;
}

export function createAvatar(
  parent: THREE.Object3D,
  position: THREE.Vector3,
  color: string = "#4A90E2",
  scale: number = 0.03
): AvatarMesh {
  const group = new THREE.Group();
  group.scale.set(scale, scale, scale);

  // Body - capsule with futuristic glow
  const bodyGeometry = new THREE.CapsuleGeometry(0.3, 0.6, 8, 16);
  const bodyMaterial = new THREE.MeshStandardMaterial({ 
    color,
    emissive: color,
    emissiveIntensity: 0.4,
    metalness: 0.6,
    roughness: 0.3
  });
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  body.position.y = 1.15;
  body.castShadow = true;
  group.add(body);

  // Head with glow
  const headGeometry = new THREE.SphereGeometry(0.35, 16, 16);
  const headMaterial = new THREE.MeshStandardMaterial({ 
    color,
    emissive: color,
    emissiveIntensity: 0.4,
    metalness: 0.6,
    roughness: 0.3
  });
  const head = new THREE.Mesh(headGeometry, headMaterial);
  head.position.set(0, 0.35, 0);
  head.castShadow = true;
  group.add(head);

  // Eyes with futuristic glow
  const eyeGeometry = new THREE.SphereGeometry(0.08, 8, 8);
  const eyeMaterial = new THREE.MeshStandardMaterial({ 
    color: "#86c0d5",
    emissive: "#86c0d5",
    emissiveIntensity: 1.0
  });
  
  const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
  leftEye.position.set(-0.15, 0.25, 0.3);
  group.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
  rightEye.position.set(0.15, 0.25, 0.3);
  group.add(rightEye);

  // Simple smile
  const smileGeometry = new THREE.TorusGeometry(0.12, 0.03, 8, 16, Math.PI);
  const smileMaterial = new THREE.MeshStandardMaterial({ 
    color: "#86c0d5",
    emissive: "#86c0d5",
    emissiveIntensity: 0.8
  });
  const smile = new THREE.Mesh(smileGeometry, smileMaterial);
  smile.position.set(0, 1.0, 0.32);
  smile.rotation.set(0, 0, Math.PI);
  group.add(smile);

  // Position and orient the avatar
  updateAvatarPosition(group, position);

  parent.add(group);

  return {
    group,
    body,
    animationTime: 0,
  };
}

export function updateAvatarPosition(group: THREE.Group, position: THREE.Vector3) {
  const hoverOffset = position.clone().normalize().multiplyScalar(0.01);
  const hoverPosition = position.clone().add(hoverOffset);
  group.position.copy(hoverPosition);

  // Orient the avatar to stand upright on the globe surface
  const tempObject = new THREE.Object3D();
  tempObject.position.copy(position);
  tempObject.lookAt(new THREE.Vector3(0, 0, 0));
  tempObject.rotateX(Math.PI / 2);
  
  group.quaternion.copy(tempObject.quaternion);
}

export function animateAvatar(avatarMesh: AvatarMesh, isMoving: boolean) {
  if (isMoving) {
    avatarMesh.animationTime += 0.1;
    const bobAmount = Math.sin(avatarMesh.animationTime) * 0.05;
    avatarMesh.body.position.y = 0.5 + bobAmount;
  } else {
    avatarMesh.body.position.y = 0.5;
    avatarMesh.animationTime = 0;
  }
}

export function disposeAvatar(parent: THREE.Object3D, avatarMesh: AvatarMesh) {
  parent.remove(avatarMesh.group);
  
  avatarMesh.group.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      if (Array.isArray(object.material)) {
        object.material.forEach((m) => m.dispose());
      } else {
        object.material.dispose();
      }
    }
  });
}

