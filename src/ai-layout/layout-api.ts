import { generateLayout } from "./layout-engine";
import type { LayoutRequest, LayoutEngineResult } from "./layout-engine";

export type { LayoutRequest, LayoutEngineResult };

export function requestAutoLayout(config: LayoutRequest): LayoutEngineResult {
  return generateLayout(config);
}
