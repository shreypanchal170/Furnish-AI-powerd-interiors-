import { create } from "zustand";
import { generateLayout } from "./ai-layout/layout-engine";
import type { LayoutEngineResult } from "./ai-layout/layout-engine";
import { FURNITURE_CATALOG, getFurnitureForRoom } from "./catalog/furniture-catalog";
import type { Room, RoomType, ThemeName, PlannerStep, LightingMode, VisionMode, CameraMode } from "./ai-layout/types";
import { calculateSnapping } from "./engine/snapping-engine";

/* ═══ State Types ═══ */

export interface PlacedFurniture {
  id: string;
  typeId: string;
  width: number;  // inches
  height: number;
  depth: number;
  position: [number, number, number];
  rotation: number;
  locked: boolean;
  visible: boolean;
  primaryColor: string;
  secondaryColor: string;
  isSplitMaterial: boolean;
  /* Feature Wall & TV Parametrics */
  fluteWidth?: number;
  fluteGap?: number;
  hasLED?: boolean;
  ledColor?: string;
  tvSize?: number;
  hasSideShelves?: boolean;
  hasVerticalSlats?: boolean;
  slatPosition?: "left" | "right" | "both";
  consoleDrawers?: number;
  hasSpotLights?: boolean;
  /* Wardrobe Specific */
  doorStyle?: "hinged" | "sliding";
  hasLoft?: boolean;
  loftHeight?: number;
  hasMirror?: boolean;
  sensorLight?: boolean;
}

interface HistorySnapshot {
  placements: PlacedFurniture[];
}

interface DesignState {
  /* workflow */
  plannerStep: PlannerStep;
  setPlannerStep: (step: PlannerStep) => void;

  /* room */
  room: Room;
  roomType: RoomType;
  theme: ThemeName;
  setRoom: (r: Partial<Room>) => void;
  setRoomType: (t: RoomType) => void;
  setTheme: (t: ThemeName) => void;

  /* placements */
  placements: PlacedFurniture[];
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  moveFurniture: (id: string, pos: [number, number, number]) => void;
  rotateFurniture: (id: string, angle: number) => void;
  updateFurnitureParam: (id: string, params: Partial<PlacedFurniture>) => void;
  removeFurniture: (id: string) => void;
  addFurniture: (typeId: string) => void;
  duplicateFurniture: (id: string) => void;
  toggleLock: (id: string) => void;
  toggleVisibility: (id: string) => void;

  /* AI layout */
  layoutResult: LayoutEngineResult | null;
  generating: boolean;
  autoLayout: () => void;
  clearLayout: () => void;

  /* placement util */
  centerItem: (id: string) => void;

  /* focus & rendering */
  cameraFocusTrigger: string | null;
  triggerFocus: (id: string | null) => void;
  visionMode: VisionMode;
  setVisionMode: (mode: VisionMode) => void;
  cameraMode: CameraMode;
  setCameraMode: (mode: CameraMode) => void;

  /* undo/redo */
  history: HistorySnapshot[];
  historyIndex: number;
  undo: () => void;
  redo: () => void;

  /* UI */
  uiTheme: "light" | "dark";
  lightingMode: LightingMode;
  showDimensions: boolean;
  showGrid: boolean;
  snapEnabled: boolean;
  sidebarOpen: boolean;
  measurementUnit: "inches";
  setUiTheme: (theme: "light" | "dark") => void;
  setLightingMode: (mode: LightingMode) => void;
  toggleDimensions: () => void;
  toggleGrid: () => void;
  toggleSnap: () => void;
  toggleSidebar: () => void;
  showToolbar: boolean;
  toggleToolbar: () => void;
  autoRotate: boolean;
  toggleAutoRotate: () => void;
  isMobileMode: boolean;
  setIsMobileMode: (isMobile: boolean) => void;
  importProject: (data: string) => void;
  activeTool: string | null;
  setActiveTool: (tool: string | null) => void;
  selectionHelpersVisible: boolean;
  toggleSelectionHelpers: () => void;
  toggleSelectedVisibility: () => void;
}

/* ═══ Store ═══ */
export const useDesignStore = create<DesignState>((set, get) => ({
  /* ── Workflow ── */
  plannerStep: "room",
  setPlannerStep: (plannerStep) => set({ plannerStep }),

  /* ── Room ── */
  room: { width: 144, length: 180, height: 108 }, 
  roomType: "bedroom",
  theme: "modern",
  setRoom: (r) => set((s) => ({ room: { ...s.room, ...r } })),
  setRoomType: (t) => set({ roomType: t }),
  setTheme: (t) => set({ theme: t }),

  /* ── Placements ── */
  placements: [],
  selectedId: null,
  setSelectedId: (id) => set({ selectedId: id, sidebarOpen: id ? false : true }),

  moveFurniture: (id, pos) => {
    set((s) => {
      const item = s.placements.find(p => p.id === id);
      if (!item || item.locked) return s;

      const { position: finalPos, rotation: finalRot } = calculateSnapping(
        pos, 
        item, 
        s.room, 
        s.snapEnabled
      );

      return {
        placements: s.placements.map((p) => {
          if (p.id === id) {
            return { 
              ...p, 
              position: finalPos, 
              ...(finalRot !== undefined ? { rotation: finalRot } : {}) 
            };
          }
          return p;
        }),
      };
    });
  },

  rotateFurniture: (id, angle) =>
    set((s) => ({
      placements: s.placements.map((p) => (p.id === id && !p.locked ? { ...p, rotation: angle } : p)),
    })),

  updateFurnitureParam: (id, params) =>
    set((s) => {
      const np = s.placements.map((p) => (p.id === id && !p.locked ? { ...p, ...params } : p));
      const newHistory = [...s.history.slice(0, s.historyIndex + 1), { placements: np }];
      return { placements: np, history: newHistory, historyIndex: newHistory.length - 1 };
    }),

  removeFurniture: (id) =>
    set((s) => {
      const np = s.placements.filter((p) => p.id !== id);
      const newHistory = [...s.history.slice(0, s.historyIndex + 1), { placements: np }];
      return {
        placements: np,
        selectedId: s.selectedId === id ? null : s.selectedId,
        sidebarOpen: s.selectedId === id ? true : s.sidebarOpen,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    }),

  addFurniture: (typeId) =>
    set((s) => {
      const spec = FURNITURE_CATALOG.find((f) => f.id === typeId);
      if (!spec) return s;

      const newPos: [number, number, number] = [s.room.width / 2, 0, s.room.length / 2];
      const newItem: PlacedFurniture = {
        id: `${typeId}_${Date.now()}`,
        typeId,
        width: spec.defaultSize.width,
        height: spec.defaultSize.height,
        depth: spec.defaultSize.depth,
        position: newPos,
        rotation: 0,
        locked: false,
        visible: true,
        primaryColor: "#323232",
        secondaryColor: "#ffffff",
        isSplitMaterial: false,
        // Feature wall
        fluteWidth: 1.5,
        fluteGap: 0.75,
        hasLED: spec.lightingOptions.backlight || false,
        ledColor: "#ffffff",
        // TV specific
        tvSize: spec.id.includes("tv") ? 55 : undefined,
        hasSideShelves: false,
        hasVerticalSlats: spec.id.includes("fluted") || spec.id.includes("tv") ? true : false,
        slatPosition: "both",
        consoleDrawers: spec.id.includes("tv") ? 3 : 0,
        hasSpotLights: spec.lightingOptions.spotLight || false,
        // Wardrobe specific
        doorStyle: spec.id.includes("sliding") ? "sliding" : "hinged",
        hasLoft: spec.id.includes("wardrobe"),
        loftHeight: 18,
        hasMirror: false,
        sensorLight: spec.lightingOptions.sensorLight || false,
      };

      const newPlacements = [...s.placements, newItem];
      const newHistory = [...s.history.slice(0, s.historyIndex + 1), { placements: newPlacements }];

      return {
        placements: newPlacements,
        history: newHistory,
        historyIndex: newHistory.length - 1,
        selectedId: newItem.id,
      };
    }),

  duplicateFurniture: (id) =>
    set((s) => {
      const original = s.placements.find((p) => p.id === id);
      if (!original) return s;

      const newItem: PlacedFurniture = {
        ...original,
        id: `${original.typeId}_copy_${Date.now()}`,
        position: [original.position[0] + 12, original.position[1], original.position[2] + 12], 
        locked: false,
      };

      const newPlacements = [...s.placements, newItem];
      const newHistory = [...s.history.slice(0, s.historyIndex + 1), { placements: newPlacements }];

      return {
        placements: newPlacements,
        history: newHistory,
        historyIndex: newHistory.length - 1,
        selectedId: newItem.id,
      };
    }),

  toggleLock: (id) =>
    set((s) => ({
      placements: s.placements.map((p) => (p.id === id ? { ...p, locked: !p.locked } : p)),
    })),

  toggleVisibility: (id) =>
    set((s) => ({
      placements: s.placements.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p)),
    })),

  /* ── AI Layout ── */
  layoutResult: null,
  generating: false,

  autoLayout: () => {
    set({ generating: true });
    setTimeout(() => {
      const s = get();
      const result = generateLayout({
        room: s.room,
        furniture: getFurnitureForRoom(s.roomType).map(spec => ({
          id: spec.id,
          type: spec.id,
          label: spec.name,
          category: spec.category,
          width: spec.defaultSize.width,
          depth: spec.defaultSize.depth,
          height: spec.defaultSize.height,
          priority: spec.placementPriority,
          color: "#323232"
        })),
        theme: s.theme,
        roomType: s.roomType,
      });

      const newPlacements: PlacedFurniture[] = result.suggestions.map((p, i) => {
        const spec = FURNITURE_CATALOG.find((f) => f.id === p.id);
        return {
          id: `${p.id}_${i}_${Date.now()}`,
          typeId: p.id,
          width: spec?.defaultSize.width || 24,
          height: spec?.defaultSize.height || 36,
          depth: spec?.defaultSize.depth || 24,
          position: p.position as [number, number, number],
          rotation: p.rotation,
          locked: false,
          visible: true,
          primaryColor: result.materials.primary,
          secondaryColor: result.materials.secondary,
          isSplitMaterial: false,
          fluteWidth: 1.5,
          fluteGap: 0.75,
          hasLED: spec?.lightingOptions.backlight || false,
          ledColor: "#ffffff",
          tvSize: spec?.category === "wall-feature" || spec?.id.includes("tv") ? 55 : undefined,
          hasSideShelves: false,
          hasVerticalSlats: spec?.id.includes("fluted") || false,
          slatPosition: "both",
          consoleDrawers: spec?.id.includes("tv") || spec?.id.includes("console") ? 3 : 0,
          hasSpotLights: spec?.lightingOptions.spotLight || false,
        };
      });

      const newHistory = [...s.history.slice(0, s.historyIndex + 1), { placements: newPlacements }];

      set({
        placements: newPlacements,
        layoutResult: result,
        generating: false,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      });
    }, 500);
  },

  clearLayout: () => {
    const s = get();
    const newHistory = [...s.history.slice(0, s.historyIndex + 1), { placements: [] }];
    set({
      placements: [],
      layoutResult: null,
      selectedId: null,
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  /* ── Undo / Redo ── */
  history: [{ placements: [] }],
  historyIndex: 0,

  undo: () => {
    const s = get();
    if (s.historyIndex > 0) {
      const idx = s.historyIndex - 1;
      set({ placements: s.history[idx].placements, historyIndex: idx, selectedId: null });
    }
  },

  redo: () => {
    const s = get();
    if (s.historyIndex < s.history.length - 1) {
      const idx = s.historyIndex + 1;
      set({ placements: s.history[idx].placements, historyIndex: idx, selectedId: null });
    }
  },

  /* ── Placement Utils ── */
  centerItem: (id) => set((s) => {
    return {
      placements: s.placements.map(p => {
        if (p.id === id) {
          return {
            ...p,
            position: [
              Math.round(p.position[0] / 5) * 5,
              p.position[1],
              Math.round(p.position[2] / 5) * 5
            ]
          };
        }
        return p;
      })
    };
  }),

  /* ── Vision & UI ── */
  cameraFocusTrigger: null,
  triggerFocus: (id) => set({ cameraFocusTrigger: id }),
  visionMode: "design",
  cameraMode: "perspective",
  uiTheme: "dark",
  lightingMode: "day",
  showDimensions: true,
  showGrid: true,
  snapEnabled: true,
  sidebarOpen: true,
  measurementUnit: "inches",
  setVisionMode: (visionMode) => set({ visionMode }),
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setUiTheme: (uiTheme: "light" | "dark") => set({ uiTheme }),
  setLightingMode: (lightingMode: LightingMode) => set({ lightingMode }),
  toggleDimensions: () => set((s) => ({ showDimensions: !s.showDimensions })),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleSnap: () => set((s) => ({ snapEnabled: !s.snapEnabled })),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  showToolbar: true,
  toggleToolbar: () => set((s) => ({ showToolbar: !s.showToolbar })),
  autoRotate: false,
  toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate })),
  isMobileMode: false,
  setIsMobileMode: (isMobileMode) => set({ isMobileMode }),
  importProject: (jsonStr: string) => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.placements && data.room) {
        set({ 
          placements: data.placements, 
          room: data.room,
          history: [{ placements: data.placements }],
          historyIndex: 0
        });
      }
    } catch (e) {
      console.error("Failed to import project", e);
    }
  },
  activeTool: null,
  setActiveTool: (activeTool) => set({ activeTool }),
  selectionHelpersVisible: true,
  toggleSelectionHelpers: () => set((s) => ({ selectionHelpersVisible: !s.selectionHelpersVisible })),
  toggleSelectedVisibility: () => set((s) => {
    if (!s.selectedId) return s;
    return {
      placements: s.placements.map((p) => (p.id === s.selectedId ? { ...p, visible: !p.visible } : p)),
    };
  }),
}));

