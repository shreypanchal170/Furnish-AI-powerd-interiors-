import * as THREE from "three";

export function focusOnObject(
  targetObj: THREE.Object3D,
  zoomFactor: number = 2.5
) {
  const box = new THREE.Box3().setFromObject(targetObj);
  const center = new THREE.Vector3();
  box.getCenter(center);
  
  const size = new THREE.Vector3();
  box.getSize(size);
  
  const maxDim = Math.max(size.x, size.y, size.z);
  const distance = maxDim * zoomFactor;

  // Calculate new position
  const newPos = new THREE.Vector3(
    center.x + distance, 
    center.y + (distance * 0.5), 
    center.z + distance
  );

  // Apply with lerp in the caller or directly here? 
  // Let's make this engine return the targets for the caller to lerp.
  return { center, position: newPos };
}

export function getPerspectiveViewPos(width: number, length: number, height: number) {
  const dist = Math.max(width, length) * 1.5;
  const center = new THREE.Vector3(width / 2, 0, length / 2);
  const position = new THREE.Vector3(width + dist, height * 1.5, length + dist);
  return { center, position };
}

export function getTopViewPos(width: number, length: number, height: number) {
  const center = new THREE.Vector3(width / 2, 0, length / 2);
  const position = new THREE.Vector3(width / 2, height * 4, length / 2);
  return { center, position };
}

export function getSideViewPos(view: 'front' | 'back' | 'left' | 'right', width: number, length: number, height: number) {
  const center = new THREE.Vector3(width / 2, height / 2, length / 2);
  let position = new THREE.Vector3();

  switch (view) {
    case 'front':
      position.set(width / 2, height / 2, length + 200);
      break;
    case 'back':
      position.set(width / 2, height / 2, -200);
      break;
    case 'left':
      position.set(-200, height / 2, length / 2);
      break;
    case 'right':
      position.set(width + 200, height / 2, length / 2);
      break;
  }

  return { center, position };
}

export function getPersonViewPos(width: number, length: number) {
  const center = new THREE.Vector3(width / 2, 60, length / 2);
  const position = new THREE.Vector3(width / 2, 66, length / 2 + 100);
  return { center, position };
}
