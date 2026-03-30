import { Canvas } from "@react-three/fiber";
import { 
  OrbitControls, 
  ContactShadows 
} from "@react-three/drei";
import * as THREE from "three";
import { useDesignStore } from "./useDesignStore";

// Scene Components
import { LightingSystem } from "./scene/LightingSystem";
import { CameraController } from "./scene/CameraController";
import { DraggableFurniture } from "./scene/DraggableFurniture";

import * as exportEngine from "./engine/export-engine";

export default function Scene3D() {
  const room = useDesignStore((s) => s.room);
  const placements = useDesignStore((s) => s.placements);
  const setSelectedId = useDesignStore((s) => s.setSelectedId);
  const lightingMode = useDesignStore((s) => s.lightingMode);
  const uiTheme = useDesignStore((s) => s.uiTheme);

  const visionMode = useDesignStore((s) => s.visionMode);
  const cameraMode = useDesignStore((s) => s.cameraMode);
  const selectedId = useDesignStore((s) => s.selectedId);
  const autoRotate = useDesignStore((s) => s.autoRotate);
  const showGrid = useDesignStore((s) => s.showGrid);
  const isMobileMode = useDesignStore((s) => s.isMobileMode);

  const bgColor = uiTheme === "dark" ? "#0d0d14" : "#f5f5f7";

  return (
    <Canvas
      shadows
      dpr={visionMode === "4k" ? [1, 2] : 1}
      camera={{ fov: cameraMode !== "perspective" ? 25 : 40 }}
      gl={{ 
        antialias: true, 
        toneMapping: THREE.ACESFilmicToneMapping,
        preserveDrawingBuffer: true,
      }}
      onPointerMissed={() => setSelectedId(null)}
      onCreated={({ gl }) => {
        exportEngine.setRenderer(gl);
        if (visionMode === "4k") {
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }
      }}
    >
      <color attach="background" args={[bgColor]} />
      
      <LightingSystem mode={lightingMode} room={room} />

      <group>
        {/* Floor */}
        <mesh 
          rotation={[-Math.PI / 2, 0, 0]} 
          position={[room.width / 2, 0, room.length / 2]} 
          receiveShadow
        >
          <planeGeometry args={[room.width, room.length]} />
          <meshStandardMaterial color={uiTheme === "dark" ? "#1e1e28" : "#e8e0d5"} />
        </mesh>
        
        {/* Grid */}
        {showGrid && cameraMode !== "person" && !isMobileMode && (
          <gridHelper 
            args={[Math.max(room.width, room.length) * 2, 40, uiTheme === "dark" ? "#2a2a35" : "#ccc", uiTheme === "dark" ? "#1a1a22" : "#eee"]} 
            position={[room.width / 2, 0.1, room.length / 2]} 
          />
        )}
      </group>

      <CameraController cameraMode={cameraMode} room={room} selectedId={selectedId} />
      {placements.map((p) => <DraggableFurniture key={p.id} placement={p} />)}

      <ContactShadows position={[room.width / 2, 0.05, room.length / 2]} opacity={0.4} scale={20} blur={2.5} far={10} />
      
      <OrbitControls 
        makeDefault 
        enableDamping 
        autoRotate={autoRotate && cameraMode === 'perspective'} 
        autoRotateSpeed={2}
        enableRotate={true}
        enablePan={true}
        enableZoom={true}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={0}
      />
    </Canvas>
  );
}
