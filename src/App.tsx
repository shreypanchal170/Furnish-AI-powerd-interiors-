import { useEffect } from "react";
import Scene3D from "./Scene3D";
import { useDesignStore } from "./useDesignStore";
import { 
  Sun, Moon, Monitor, Sunrise, Sunset, 
  Box, ChevronRight 
} from "lucide-react";
import "./App.css";

// UI Components
import { SidebarCatalog } from "./ui/SidebarCatalog";
import { InspectorPanel } from "./ui/InspectorPanel";
import { CameraToolbar } from "./ui/CameraToolbar";
import { MasterToolbar } from "./ui/MasterToolbar";

// Types
import { type PlannerStep, type LightingMode, type VisionMode } from "./ai-layout/types";

/* ═══ Constants for Header ═══ */
const LIGHT_MODES: { value: LightingMode; label: string; icon: any }[] = [
  { value: "day",    label: "Day",    icon: <Sunrise size={14} /> },
  { value: "night",  label: "Night",  icon: <Sunset size={14} /> },
  { value: "studio", label: "Studio", icon: <Monitor size={14} /> },
  { value: "4k",     label: "4K Vision", icon: <Box size={14} /> },
];

const VISION_MODES: { value: VisionMode; label: string }[] = [
  { value: "draft",  label: "Draft" },
  { value: "design", label: "Design" },
  { value: "4k",     label: "4K Render" },
];

const STEPS: { id: PlannerStep; label: string }[] = [
  { id: "room", label: "Room" },
  { id: "walls", label: "Walls" },
  { id: "furniture", label: "Furniture" },
  { id: "styling", label: "Styling" },
  { id: "export", label: "Export" },
];

export default function App() {
  const store = useDesignStore();

  // Sync UI Theme to DOM
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", store.uiTheme);
  }, [store.uiTheme]);

  return (
    <div className={`app-shell ${store.isMobileMode ? "mobile-layout" : ""}`}>
      <header className="header">
        <div className="header-left">
          <button className="sidebar-toggle" onClick={store.toggleSidebar}>
            {store.sidebarOpen ? <ChevronRight style={{transform:'rotate(180deg)'}} size={16}/> : <ChevronRight size={16}/>}
          </button>
          <div className="brand">
            <Box size={18} />
            <span className="brand-name">FurnishAI PRO</span>
          </div>
        </div>

        <div className="header-center">
          <nav className="workflow-nav">
            {STEPS.map((s, idx) => (
              <div key={s.id} className={`step-item ${store.plannerStep === s.id ? "active" : ""}`} onClick={() => store.setPlannerStep(s.id)}>
                <div className="step-num">{idx + 1}</div>
                <div className="step-label">{s.label}</div>
              </div>
            ))}
          </nav>
        </div>

        <div className="header-right">
          <div className="theme-switch" style={{marginRight: 12}}>
            {VISION_MODES.map((v) => (
              <button key={v.value} className={`theme-opt ${store.visionMode === v.value ? "active" : ""}`} onClick={() => store.setVisionMode(v.value)} style={{fontSize: 10, padding: '4px 8px'}}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="theme-switch">
            {LIGHT_MODES.map((m) => (
              <button key={m.value} className={`theme-opt ${store.lightingMode === m.value ? "active" : ""}`} onClick={() => store.setLightingMode(m.value)} title={m.label}>
                {m.icon}
              </button>
            ))}
          </div>
          <div className="theme-switch" style={{marginLeft: 12}}>
            <button className={`theme-opt ${store.uiTheme === "light" ? "active" : ""}`} onClick={() => store.setUiTheme("light")}>
              <Sun size={14} />
            </button>
            <button className={`theme-opt ${store.uiTheme === "dark" ? "active" : ""}`} onClick={() => store.setUiTheme("dark")}>
              <Moon size={14} />
            </button>
          </div>
        </div>
      </header>

      <div className="main-area">
        <SidebarCatalog />

        <main className="viewport">
          <Scene3D />
          <CameraToolbar />
          <MasterToolbar />
          <InspectorPanel />
        </main>
      </div>
    </div>
  );
}
