import React from "react";
import { useDesignStore } from "../useDesignStore";
import { Eye, EyeOff, Sunrise, Box, Palette } from "lucide-react";
import { type CameraMode } from "../ai-layout/types";

const CAMERA_VIEWS: { value: CameraMode; label: string; icon: any }[] = [
  { value: "top",         label: "Top",   icon: <Box size={14}/> },
  { value: "front",       label: "Front", icon: <Palette size={14}/> },
  { value: "left",        label: "Left",  icon: <Eye size={14}/> },
  { value: "right",       label: "Right", icon: <Eye size={14}/> },
  { value: "perspective", label: "3D",    icon: <Box size={14}/> },
];

export const CameraToolbar: React.FC = () => {
  const store = useDesignStore();

  return (
    <div className={`camera-toolbar-container ${!store.showToolbar ? 'minimized' : ''}`}>
      {store.showToolbar && (
        <div className="camera-toolbar fade-in">
          {CAMERA_VIEWS.map((cv) => (
            <button 
              key={cv.value} 
              className={`toolbar-btn ${store.cameraMode === cv.value ? "active" : ""}`} 
              onClick={() => {
                store.setCameraMode(cv.value);
                store.setVisionMode("design");
                store.setLightingMode("day");
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                {cv.icon}
                <span style={{ fontSize: 8 }}>{cv.label}</span>
              </div>
            </button>
          ))}
          
          {store.cameraMode === 'perspective' && (
            <>
              <button 
                className={`toolbar-btn ${store.autoRotate ? "active" : ""}`} 
                onClick={store.toggleAutoRotate}
                title="Cinematic 360"
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <Sunrise size={14}/>
                  <span style={{ fontSize: 8 }}>360°</span>
                </div>
              </button>

              <button 
                className="toolbar-btn"
                onClick={() => {
                  if (store.selectedId) {
                    store.triggerFocus(store.selectedId);
                  }
                }}
                title="Focus Selection"
                disabled={!store.selectedId}
                style={{ opacity: store.selectedId ? 1 : 0.5 }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <Eye size={14}/>
                  <span style={{ fontSize: 8 }}>LOCATE</span>
                </div>
              </button>
            </>
          )}
        </div>
      )}
      <button className="toolbar-toggle" onClick={store.toggleToolbar}>
        {store.showToolbar ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
};
