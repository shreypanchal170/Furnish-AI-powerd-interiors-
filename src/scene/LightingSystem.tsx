import { Environment } from "@react-three/drei";
import { type LightingMode, type Room } from "../ai-layout/types";

export function LightingSystem({ mode, room }: { mode: LightingMode; room: Room }) {
  const { width: w, length: l, height: h } = room;

  switch (mode) {
    case "night":
      return (
        <group>
          <ambientLight intensity={0.1} />
          <pointLight position={[w * 0.2, h - 5, l * 0.2]} intensity={500} color="#ffaa44" castShadow />
          <pointLight position={[w * 0.8, h - 5, l * 0.8]} intensity={400} color="#ffcc88" castShadow />
          <Environment preset="night" />
        </group>
      );
    case "studio":
      return (
        <group>
          <ambientLight intensity={0.5} />
          <directionalLight position={[w, h * 2, l]} intensity={1.5} castShadow />
          <Environment preset="studio" />
        </group>
      );
    default: // day
      return (
        <group>
          <ambientLight intensity={0.6} />
          <directionalLight position={[w * 1.5, h * 2.5, l * 1.2]} intensity={1.2} castShadow />
          <Environment preset="apartment" />
        </group>
      );
  }
}
