import { useRef, useState } from "react";
import { 
  Camera, FileText, Video, Save, 
  User, Smartphone, Upload, Magnet, Home, Eye, EyeOff
} from "lucide-react";
import { useDesignStore } from "../useDesignStore";
import { downloadImage, downloadPDF, exportProject, getRenderer } from "../engine/export-engine";
import { CanvasRecorder } from "../engine/video-engine";

export const MasterToolbar: React.FC = () => {
  const store = useDesignStore();
  const [recording, setRecording] = useState(false);
  const recorderRef = useRef<CanvasRecorder | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = () => {
    store.setActiveTool("snapshot");
    downloadImage();
    setTimeout(() => store.setActiveTool(null), 1000);
  };
  
  const handlePDF = () => {
    store.setActiveTool("pdf");
    downloadPDF(undefined, `${store.roomType} Design`);
    setTimeout(() => store.setActiveTool(null), 1000);
  };
  
  const handleExportJSON = () => {
    store.setActiveTool("save");
    exportProject(store);
    setTimeout(() => store.setActiveTool(null), 1000);
  };

  const handleToggleRecording = () => {
    const gl = getRenderer();
    if (!gl) return;

    if (!recording) {
      store.setActiveTool("record");
      recorderRef.current = new CanvasRecorder(gl.domElement);
      recorderRef.current.start();
      setRecording(true);
    } else {
      recorderRef.current?.stop();
      setRecording(false);
      store.setActiveTool(null);
    }
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      store.setActiveTool("load");
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          store.importProject(event.target.result as string);
          setTimeout(() => store.setActiveTool(null), 800);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleResetView = () => {
    store.setActiveTool("reset");
    store.setCameraMode("perspective");
    store.triggerFocus(null);
    setTimeout(() => store.setActiveTool(null), 500);
  };

  const handleTogglePerson = () => {
    const nextMode = store.cameraMode === "person" ? "perspective" : "person";
    store.setCameraMode(nextMode);
    store.setActiveTool(nextMode === "person" ? "person" : null);
  };

  const handleToggleMobile = () => {
    const nextState = !store.isMobileMode;
    store.setIsMobileMode(nextState);
    store.setActiveTool(nextState ? "mobile" : null);
  };

  const handleToggleSnap = () => {
    store.toggleSnap();
  };

  const handleToggleSelectionVisibility = () => {
    if (store.selectedId) {
      store.toggleSelectedVisibility();
    } else {
      store.toggleSelectionHelpers();
    }
  };

  const isSelectionHidden = store.selectedId 
    ? store.placements.find(p => p.id === store.selectedId)?.visible === false 
    : !store.selectionHelpersVisible;

  return (
    <div className="export-toolbar-container">
      <div className="export-toolbar fade-in">
        <button 
          className={`toolbar-btn ${store.activeTool === "snapshot" ? "active" : ""}`} 
          onClick={handleCapture} 
          title="Snapshot (PNG)"
        >
           <Camera size={16} />
           <span>Snapshot</span>
        </button>

        <button 
          className={`toolbar-btn ${store.activeTool === "pdf" ? "active" : ""}`} 
          onClick={handlePDF} 
          title="Presentation (PDF)"
        >
           <FileText size={16} />
           <span>PDF Spec</span>
        </button>

        <button 
          className={`toolbar-btn ${store.activeTool === "record" ? "active recording" : ""}`} 
          onClick={handleToggleRecording} 
          title={recording ? "Stop Recording" : "Record Walkthrough"}
        >
           <Video size={16} color={recording ? "red" : "currentColor"} />
           <span>{recording ? "Stop" : "Record"}</span>
        </button>

        <div className="toolbar-divider" />

        <button 
          className={`toolbar-btn ${store.activeTool === "save" ? "active" : ""}`} 
          onClick={handleExportJSON} 
          title="Save Project (JSON)"
        >
           <Save size={16} />
           <span>Save</span>
        </button>

        <button 
          className={`toolbar-btn ${store.activeTool === "load" ? "active" : ""}`} 
          onClick={() => fileInputRef.current?.click()} 
          title="Load Project"
        >
           <Upload size={16} />
           <span>Load</span>
           <input 
             type="file" 
             ref={fileInputRef} 
             style={{ display: 'none' }} 
             accept=".json" 
             onChange={handleImportJSON} 
           />
        </button>

        <div className="toolbar-divider" />

        <button 
          className={`toolbar-btn ${store.cameraMode === "person" ? "active" : ""}`} 
          onClick={handleTogglePerson}
          title="Toggle Person View (Walkthrough)"
        >
           <User size={16} />
           <span>Person</span>
        </button>

        <button 
          className={`toolbar-btn ${store.isMobileMode ? "active" : ""}`} 
          onClick={handleToggleMobile}
          title="Toggle Mobile Mode"
        >
           <Smartphone size={16} />
           <span>Mobile</span>
        </button>

        <div className="toolbar-divider" />

        <button 
          className={`toolbar-btn ${store.snapEnabled ? "active" : ""}`} 
          onClick={handleToggleSnap}
          title="Toggle Wall Snapping"
        >
           <Magnet size={16} />
           <span>{store.snapEnabled ? "Snap ON" : "Snap OFF"}</span>
        </button>

        <button 
          className={`toolbar-btn ${!isSelectionHidden ? "active" : ""}`} 
          onClick={handleToggleSelectionVisibility}
          title={store.selectedId ? "Toggle Selected Item Visibility" : "Toggle Selection Overlays (Eye)"}
        >
           {!isSelectionHidden ? <Eye size={16} /> : <EyeOff size={16} />}
           <span>{!isSelectionHidden ? "Visible" : "Hidden"}</span>
        </button>

        <button 
          className={`toolbar-btn ${store.activeTool === "reset" ? "active" : ""}`} 
          onClick={handleResetView}
          title="Reset Camera View"
        >
           <Home size={16} />
           <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
