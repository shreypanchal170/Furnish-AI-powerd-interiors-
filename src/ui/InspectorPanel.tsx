import React, { useState, useEffect, useRef } from "react";
import { useDesignStore } from "../useDesignStore";
import { FURNITURE_CATALOG } from "../catalog/furniture-catalog";
import { 
  RotateCcw, RotateCw, Copy, Eye, EyeOff, 
  Lock, Unlock, Trash2, Box, Palette, Sun, GripHorizontal 
} from "lucide-react";

export const InspectorPanel: React.FC = () => {
  const store = useDesignStore();
  const selectedItem = store.placements.find((p) => p.id === store.selectedId);
  const isPresentationMode = store.cameraMode === "person" || store.isMobileMode || !store.selectionHelpersVisible || (selectedItem && !selectedItem.visible);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartOffset = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only allow dragging from the specific header area
    setIsDragging(true);
    dragStartOffset.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y
    };
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setPos({
        x: e.clientX - dragStartOffset.current.x,
        y: e.clientY - dragStartOffset.current.y
      });
    };
    const handleUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [isDragging]);

  if (!selectedItem || isPresentationMode) return null;

  const spec = FURNITURE_CATALOG.find(f => f.id === selectedItem.typeId);

  return (
    <div 
      className="detail-editor fade-in" 
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
    >
      <div 
        className="editor-header drag-handle" 
        onMouseDown={handleMouseDown} 
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <GripHorizontal size={14} color="var(--text-muted)" />
          <h4 className="editor-title">{selectedItem.typeId.toUpperCase()}</h4>
        </div>
        <div style={{ display: 'flex', gap: 4 }} onMouseDown={e => e.stopPropagation()}>
          <button className="rotate-btn" onClick={() => store.duplicateFurniture(selectedItem.id)}><Copy size={12}/></button>
          <button className="rotate-btn" style={{ color: 'red' }} onClick={() => store.removeFurniture(selectedItem.id)}><Trash2 size={12}/></button>
        </div>
      </div>

      <div className="param-group">
        <div className="param-label"><span>Width (IN)</span><span className="param-val">{selectedItem.width}"</span></div>
        <input 
          type="range" 
          min={spec?.minSize.width || 12} 
          max={spec?.maxSize.width || 120} 
          value={selectedItem.width} 
          onChange={(e) => store.updateFurnitureParam(selectedItem.id, { width: +e.target.value })} 
        />
      </div>

      {selectedItem.typeId.includes("tv_") && (
        <div className="panel-advanced fade-in" style={{ background: 'rgba(99, 102, 241, 0.1)', padding: 12, borderRadius: 8, marginTop: 12, marginBottom: 12, border: '1px solid var(--border-primary)' }}>
          <h5 style={{ fontSize: 10, margin: '0 0 8px 0', color: 'var(--accent)', fontWeight: 800 }}>MODULAR TV UNIT</h5>
          
          <div className="param-group">
            <div className="param-label"><span>TV Size (IN)</span><span className="param-val">{selectedItem.tvSize || 55}"</span></div>
            <input type="range" min={32} max={85} step={1} value={selectedItem.tvSize || 55} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { tvSize: +e.target.value })} />
          </div>

          <div className="param-group">
            <div className="param-label"><span>Console Drawers</span><span className="param-val">{selectedItem.consoleDrawers !== undefined ? selectedItem.consoleDrawers : 3}</span></div>
            <input type="range" min={0} max={6} step={1} value={selectedItem.consoleDrawers !== undefined ? selectedItem.consoleDrawers : 3} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { consoleDrawers: +e.target.value })} />
          </div>

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Sun size={12}/> Spotlights</div>
              <input type="checkbox" checked={selectedItem.hasSpotLights || false} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasSpotLights: e.target.checked })} />
            </div>
          </div>

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Box size={12}/> Side Shelves</div>
              <input type="checkbox" checked={selectedItem.hasSideShelves || false} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasSideShelves: e.target.checked })} />
            </div>
          </div>

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Palette size={12}/> Fluted Slat Panel</div>
              <input type="checkbox" checked={selectedItem.hasVerticalSlats || false} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasVerticalSlats: e.target.checked })} />
            </div>
          </div>
          
          {selectedItem.hasVerticalSlats && (
            <div className="param-group fade-in" style={{ paddingLeft: 10, borderLeft: '2px solid var(--accent)' }}>
              <div className="param-label" style={{ fontSize: 9 }}>Slat Position</div>
              <select style={{ width: '100%', fontSize: 10, padding: 4, background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-primary)' }} value={selectedItem.slatPosition || 'both'} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { slatPosition: e.target.value as any })}>
                <option value="left">Left Only</option>
                <option value="right">Right Only</option>
                <option value="both">Both Sides</option>
              </select>
            </div>
          )}

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Sun size={12}/> LED Underglow</div>
              <input type="checkbox" checked={selectedItem.hasLED || false} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasLED: e.target.checked })} />
            </div>
            {selectedItem.hasLED && (
              <input type="color" value={selectedItem.ledColor || "#fff2cc"} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { ledColor: e.target.value })} style={{ width: '100%', height: 20, border: 'none', marginTop: 4 }} className="fade-in" />
            )}
          </div>
        </div>
      )}

      {selectedItem.typeId.includes("feature_wall") && !selectedItem.typeId.includes("tv_") && (
        <div className="panel-advanced fade-in" style={{ background: 'rgba(99, 102, 241, 0.1)', padding: 12, borderRadius: 8, marginTop: 12, marginBottom: 12, border: '1px border-primary' }}>
          <h5 style={{ fontSize: 10, margin: '0 0 8px 0', color: 'var(--accent)', fontWeight: 800 }}>WALL PANEL PARAMETRICS</h5>
          
          <div className="param-group">
            <div className="param-label"><span>Flute Width</span><span className="param-val">{selectedItem.fluteWidth}"</span></div>
            <input type="range" min={0.5} max={6} step={0.25} value={selectedItem.fluteWidth} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { fluteWidth: +e.target.value })} />
          </div>

          <div className="param-group">
            <div className="param-label"><span>Flute Gap</span><span className="param-val">{selectedItem.fluteGap}"</span></div>
            <input type="range" min={0.1} max={3} step={0.1} value={selectedItem.fluteGap} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { fluteGap: +e.target.value })} />
          </div>

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Sun size={12}/> LED Backlight</div>
              <input type="checkbox" checked={selectedItem.hasLED} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasLED: e.target.checked })} />
            </div>
            {selectedItem.hasLED && (
              <input type="color" value={selectedItem.ledColor || "#fff2cc"} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { ledColor: e.target.value })} style={{ width: '100%', height: 20, border: 'none', marginTop: 4 }} className="fade-in" />
            )}
          </div>
        </div>
      )}
      {selectedItem.typeId.includes("wardrobe") && (
        <div className="panel-advanced fade-in" style={{ background: 'rgba(99, 102, 241, 0.1)', padding: 12, borderRadius: 8, marginTop: 12, marginBottom: 12, border: '1px solid var(--border-primary)' }}>
          <h5 style={{ fontSize: 10, margin: '0 0 8px 0', color: 'var(--accent)', fontWeight: 800 }}>MODULAR WARDROBE</h5>
          
          <div className="param-group">
            <div className="param-label"><span>Door Style</span></div>
            <select 
              style={{ width: '100%', fontSize: 10, padding: 4, background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-primary)' }} 
              value={selectedItem.doorStyle || 'hinged'} 
              onChange={(e) => store.updateFurnitureParam(selectedItem.id, { doorStyle: e.target.value as any })}
            >
              <option value="hinged">Hinged Shutters</option>
              <option value="sliding">Sliding Shutters</option>
            </select>
          </div>

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Box size={12}/> Include Loft</div>
              <input type="checkbox" checked={selectedItem.hasLoft} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasLoft: e.target.checked })} />
            </div>
          </div>

          {selectedItem.hasLoft && (
            <div className="param-group fade-in">
              <div className="param-label"><span>Loft Height (IN)</span><span className="param-val">{selectedItem.loftHeight}"</span></div>
              <input type="range" min={12} max={36} step={1} value={selectedItem.loftHeight} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { loftHeight: +e.target.value })} />
            </div>
          )}

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Palette size={12}/> Mirror Panel</div>
              <input type="checkbox" checked={selectedItem.hasMirror} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { hasMirror: e.target.checked })} />
            </div>
          </div>

          <div className="param-group">
            <div className="param-label" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Sun size={12}/> Sensor Lights</div>
              <input type="checkbox" checked={selectedItem.sensorLight} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { sensorLight: e.target.checked })} />
            </div>
          </div>
        </div>
      )}

      <div className="param-group">
        <div className="param-label"><span>Orientation</span></div>
        <div className="rotate-btn-group">
          <button className="rotate-btn" onClick={() => store.rotateFurniture(selectedItem.id, selectedItem.rotation - Math.PI/2)}><RotateCcw size={12} /></button>
          <button className="rotate-btn" onClick={() => store.rotateFurniture(selectedItem.id, selectedItem.rotation + Math.PI/2)}><RotateCw size={12} /></button>
          <button className="rotate-btn" style={{ flex: 2 }} onClick={() => store.updateFurnitureParam(selectedItem.id, { rotation: 0 })}>Reset 0°</button>
        </div>
      </div>

      <div className="param-group">
        <div className="param-label" style={{ alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Palette size={12}/> Split Laminate</div>
          <input type="checkbox" checked={selectedItem.isSplitMaterial} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { isSplitMaterial: e.target.checked })} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input type="color" value={selectedItem.primaryColor} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { primaryColor: e.target.value })} style={{ flex: 1, height: 24, border: 'none' }} />
          {selectedItem.isSplitMaterial && (
            <input type="color" value={selectedItem.secondaryColor} onChange={(e) => store.updateFurnitureParam(selectedItem.id, { secondaryColor: e.target.value })} style={{ flex: 1, height: 24, border: 'none' }} className="fade-in" />
          )}
        </div>
      </div>

      <div className="param-group">
        <div className="rotate-btn-group">
           <button className="rotate-btn" onClick={() => store.toggleVisibility(selectedItem.id)}>
             {selectedItem.visible ? <Eye size={12} /> : <EyeOff size={12} />} {selectedItem.visible ? "Visible" : "Hidden"}
           </button>
           <button className="rotate-btn" onClick={() => store.toggleLock(selectedItem.id)}>
             {selectedItem.locked ? <Lock size={12} /> : <Unlock size={12} />} {selectedItem.locked ? "Locked" : "Editable"}
           </button>
        </div>
      </div>
    </div>
  );
};
