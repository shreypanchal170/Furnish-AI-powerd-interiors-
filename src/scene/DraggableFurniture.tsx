import { useRef, useState, useCallback, useEffect } from "react";
import { useThree, type ThreeEvent } from "@react-three/fiber";
import { Text, TransformControls } from "@react-three/drei";
import * as THREE from "three";
import { useDesignStore, type PlacedFurniture } from "../useDesignStore";
import { FURNITURE_CATALOG } from "../catalog/furniture-catalog";
import { ModularTVUnit } from "./furniture/ModularTVUnit";
import { ParametricWardrobe } from "./furniture/ParametricWardrobe";
import { FeatureWallModel } from "./furniture/FeatureWallModel";
import { ParametricBox } from "./furniture/ParametricBox";

export function DraggableFurniture({ placement }: { placement: PlacedFurniture }) {
  const itemConfig = FURNITURE_CATALOG.find((f) => f.id === placement.typeId);
  const selectedId = useDesignStore((s) => s.selectedId);
  const setSelectedId = useDesignStore((s) => s.setSelectedId);
  const moveFurniture = useDesignStore((s) => s.moveFurniture);
  const rotateFurniture = useDesignStore((s) => s.rotateFurniture);
  const selectionHelpersVisible = useDesignStore((s) => s.selectionHelpersVisible);

  const isSelected = selectedId === placement.id;
  if (!placement.visible) return null;

  const { width: w, depth: d, height: h } = placement;
  const [isDragging, setIsDragging] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const { raycaster } = useThree();
  const floorPlane = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
  const dragOffset = useRef(new THREE.Vector3());
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const handlePointerDown = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (placement.locked || !selectionHelpersVisible) return;
    e.stopPropagation();
    
    // Auto-focus and grid snap when first selected
    if (!isSelected) {
      useDesignStore.getState().centerItem(placement.id);
      useDesignStore.getState().triggerFocus(placement.id);
    }
    
    setSelectedId(placement.id);
    setIsDragging(true);

    const intersect = new THREE.Vector3();
    raycaster.ray.intersectPlane(floorPlane.current, intersect);
    
    const storeItem = useDesignStore.getState().placements.find(p => p.id === placement.id);
    const ax = storeItem ? storeItem.position[0] : placement.position[0];
    const az = storeItem ? storeItem.position[2] : placement.position[2];

    dragOffset.current.set(ax - intersect.x, 0, az - intersect.z);
    (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
  }, [placement.id, placement.position, placement.locked, setSelectedId, raycaster, isSelected, selectionHelpersVisible]);

  const handlePointerMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (!isDragging || placement.locked || !selectionHelpersVisible) return;
    e.stopPropagation();

    const intersect = new THREE.Vector3();
    raycaster.ray.intersectPlane(floorPlane.current, intersect);
    const newPos: [number, number, number] = [intersect.x + dragOffset.current.x, 0, intersect.z + dragOffset.current.z];
    moveFurniture(placement.id, newPos);
  }, [isDragging, placement.id, placement.locked, moveFurniture, raycaster, selectionHelpersVisible]);

  const handlePointerUp = useCallback((e: ThreeEvent<PointerEvent>) => {
    setIsDragging(false);
    (e.target as HTMLElement)?.releasePointerCapture?.(e.pointerId);
  }, []);

  const handleDoubleClick = useCallback((e: ThreeEvent<PointerEvent>) => {
    if (!selectionHelpersVisible) return;
    e.stopPropagation();
    setSelectedId(placement.id);
    useDesignStore.getState().triggerFocus(placement.id);
  }, [placement.id, setSelectedId, selectionHelpersVisible]);

  const isTV = placement.typeId.includes("tv_");
  const isWardrobe = placement.typeId.includes("wardrobe");
  const isStorage = itemConfig?.category === "storage" || itemConfig?.category === "kitchen" || placement.typeId.includes("wardrobe") || placement.typeId.includes("study");

  const showActiveState = isSelected && selectionHelpersVisible;

  return (
    <>
      <group
        ref={groupRef}
        name={placement.id}
        position={placement.position}
        rotation={[0, placement.rotation, 0]}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        {isTV ? (
          <ModularTVUnit 
            w={w} h={h} d={d} 
            pColor={placement.primaryColor} 
            sColor={placement.secondaryColor}
            hasLED={placement.hasLED} 
            ledColor={placement.ledColor} 
            tvSize={placement.tvSize}
            hasSideShelves={placement.hasSideShelves}
            hasVerticalSlats={placement.hasVerticalSlats}
            slatPosition={placement.slatPosition}
            consoleDrawers={placement.consoleDrawers}
            hasSpotLights={placement.hasSpotLights}
            isSelected={showActiveState}
          />
        ) : isWardrobe ? (
          <ParametricWardrobe
            w={w} h={h} d={d}
            pColor={placement.primaryColor}
            sColor={placement.secondaryColor}
            doorStyle={placement.doorStyle}
            hasLoft={placement.hasLoft}
            loftHeight={placement.loftHeight}
            hasMirror={placement.hasMirror}
            sensorLight={placement.sensorLight}
            isSelected={showActiveState}
          />
        ) : placement.typeId.includes("feature_wall") ? (
          <FeatureWallModel 
            w={w} h={h} d={d} 
            pColor={placement.primaryColor} 
            fluteW={placement.fluteWidth} 
            fluteG={placement.fluteGap} 
            hasLED={placement.hasLED} 
            ledColor={placement.ledColor} 
            isSelected={showActiveState}
          />
        ) : (
          <ParametricBox 
            w={w} h={h} d={d} 
            pColor={placement.primaryColor} 
            sColor={placement.secondaryColor} 
            isSplit={placement.isSplitMaterial} 
            position={[0, h/2, 0]} 
            hasHandles={isStorage}
            castShadow 
            isSelected={showActiveState}
          />
        )}
        
        {selectionHelpersVisible && (
          <Text position={[0, h + 5, 0]} fontSize={3} color={isSelected ? "#818cf8" : "#7a7e8e"} anchorX="center">
            {itemConfig?.name || "Item"}
          </Text>
        )}
      </group>
      
      {showActiveState && !placement.locked && isReady && groupRef.current && (
        <TransformControls 
          object={groupRef.current}
          mode="rotate" 
          showX={false}
          showZ={false}
          onMouseUp={() => {
            if (groupRef.current) {
              rotateFurniture(placement.id, groupRef.current.rotation.y);
            }
          }}
        />
      )}
    </>
  );
}
