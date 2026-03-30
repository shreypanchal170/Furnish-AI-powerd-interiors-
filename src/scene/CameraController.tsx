import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useDesignStore } from "../useDesignStore";
import { focusOnObject, getPerspectiveViewPos, getTopViewPos, getSideViewPos, getPersonViewPos } from "../engine/camera-engine";

export function CameraController({ cameraMode, room, selectedId }: any) {
  const { camera, controls, scene } = useThree();
  const focusTrigger = useDesignStore((s) => s.cameraFocusTrigger);
  const triggerFocus = useDesignStore((s) => s.triggerFocus);

  // Focus specific item bounding box
  useEffect(() => {
    if (!controls || !focusTrigger) return;
    
    const frameId = requestAnimationFrame(() => {
      const targetObj = scene.getObjectByName(focusTrigger);
      if (targetObj) {
        useDesignStore.getState().setCameraMode("perspective");
        
        const { center, position } = focusOnObject(targetObj);
        
        // Disable autoRotate temp so tweening works
        if (useDesignStore.getState().autoRotate) {
          useDesignStore.getState().toggleAutoRotate();
        }

        // Apply Focus
        camera.position.lerp(position, 1);
        (controls as any).target.lerp(center, 1);
        (controls as any).update();
      }
      triggerFocus(null); // clear trigger
    });
    
    return () => cancelAnimationFrame(frameId);
  }, [focusTrigger, controls, camera, scene, triggerFocus]);

  // Standard camera modes
  useEffect(() => {
    if (!controls || focusTrigger) return;
    
    const { width: w, length: l, height: h } = room;
    let target = new THREE.Vector3();
    let position = new THREE.Vector3();

    switch (cameraMode) {
      case "perspective": {
        const p = getPerspectiveViewPos(w, l, h);
        target = p.center;
        position = p.position;
        break;
      }
      case "top": {
        const p = getTopViewPos(w, l, h);
        target = p.center;
        position = p.position;
        break;
      }
      case "front":
      case "back":
      case "left":
      case "right": {
        const p = getSideViewPos(cameraMode, w, l, h);
        target = p.center;
        position = p.position;
        break;
      }
      case "person": {
        const p = getPersonViewPos(w, l);
        target = p.center;
        position = p.position;
        break;
      }
    }
    
    camera.position.lerp(position, 0.1);
    (controls as any).target.lerp(target, 0.1);
    (controls as any).update();
  }, [cameraMode, room, selectedId, camera, controls, focusTrigger]);

  return null;
}
