import React from "react";
import { useDesignStore } from "../useDesignStore";
import { catalog } from "../catalog/furniture-catalog";
import { Box } from "lucide-react";
import { type RoomType } from "../ai-layout/types";

const ROOM_TYPES: { value: RoomType; label: string; icon: string }[] = [
  { value: "bedroom",  label: "Bedroom",    icon: "🛏️" },
  { value: "living",   label: "Living",     icon: "🛋️" },
  { value: "kitchen",  label: "Kitchen",    icon: "🍳" },
  { value: "study",    label: "Study",      icon: "📚" },
  { value: "kids",     label: "Kids",       icon: "🧸" },
  { value: "store",    label: "Store",      icon: "📦" },
  { value: "office",   label: "Office",     icon: "🏢" },
  { value: "dining",   label: "Dining",     icon: "🍽️" },
  { value: "utility",  label: "Utility",    icon: "🧺" },
];

const CATALOG_GROUPS = [
  { id: 'wallSystems', label: 'Wall Systems' },
  { id: 'floorFurniture', label: 'Floor Furniture' },
  { id: 'featurePanels', label: 'Feature Panels' },
  { id: 'storageSystems', label: 'Storage' },
  { id: 'partitions', label: 'Partitions' },
  { id: 'ceilingSystems', label: 'Ceiling' },
  { id: 'lightingElements', label: 'Lighting' },
  { id: 'decorElements', label: 'Decor' },
];

export const SidebarCatalog: React.FC = () => {
  const store = useDesignStore();

  return (
    <aside className={`sidebar ${store.sidebarOpen ? "open" : "closed"}`}>
      <div className="sidebar-content">
        {store.plannerStep === "room" && (
          <div className="panel fade-in">
            <h3 className="panel-title">1. Room Setup (Inches)</h3>
            <label className="field-label">Space Type</label>
            <div className="room-type-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
              {ROOM_TYPES.map((rt) => (
                <button 
                  key={rt.value} 
                  className={`btn-ghost ${store.roomType === rt.value ? "active" : ""}`} 
                  onClick={() => store.setRoomType(rt.value)} 
                  style={{ textAlign: 'center', padding: 12, borderColor: store.roomType === rt.value ? 'var(--accent)' : 'var(--border-primary)' }}
                >
                  <div style={{ fontSize: 20 }}>{rt.icon}</div>
                  <div style={{ fontSize: 10, fontWeight: 700, marginTop: 4 }}>{rt.label}</div>
                </button>
              ))}
            </div>
            <label className="field-label">Outer Dimensions</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
              <div className="dim-field"><span className="dim-label">W</span><input type="number" value={store.room.width} onChange={(e) => store.setRoom({ width: +e.target.value })} /></div>
              <div className="dim-field"><span className="dim-label">L</span><input type="number" value={store.room.length} onChange={(e) => store.setRoom({ length: +e.target.value })} /></div>
              <div className="dim-field"><span className="dim-label">H</span><input type="number" value={store.room.height} onChange={(e) => store.setRoom({ height: +e.target.value })} /></div>
            </div>
            <button className="btn-primary" style={{ marginTop: 12 }} onClick={() => store.setPlannerStep("walls")}>Save & Continue</button>
          </div>
        )}

        {store.plannerStep === "walls" && (
          <div className="panel fade-in">
            <h3 className="panel-title">2. Wall-Based Planning</h3>
            <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Smart snap-to-wall engine is active.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
              <button className="btn-ghost" onClick={() => store.addFurniture("tv_wall_panel")}>+ TV Wall Panel Set</button>
              <button className="btn-ghost" onClick={() => store.addFurniture("wardrobe_sliding")}>+ Sliding Wardrobe Wall</button>
              <button className="btn-ghost" onClick={() => store.addFurniture("bookshelf_wall")}>+ Floating Bookshelf Set</button>
            </div>
            <button className="btn-primary" onClick={() => store.setPlannerStep("furniture")}>Add Furniture items</button>
          </div>
        )}

        {store.plannerStep === "furniture" && (
          <div className="panel fade-in">
            <h3 className="panel-title">3. Advanced Furniture placement</h3>
            <button className="btn-primary" onClick={store.autoLayout} disabled={store.generating} style={{ width: '100%', marginBottom: 12 }}>
              {store.generating ? "🧠 Calculating Optimized Layout..." : "🧠 Generate AI Layout"}
            </button>
            <div className="catalog-accordion" style={{ maxHeight: 500, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {CATALOG_GROUPS.map((group) => {
                const items = (catalog as any)[group.id]
                  .filter((f: any) => f.roomCompatibility.includes(store.roomType));

                if (items.length === 0) return null;

                return (
                  <div key={group.id} className="catalog-section">
                    <div className="section-header" style={{ fontSize: 9, fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1 }}>{group.label}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {items.map((f: any) => (
                        <button key={f.id} className="btn-ghost" onClick={() => store.addFurniture(f.id)} style={{ padding: '8px 10px', fontSize: 11 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>{f.name}</span>
                            <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{f.defaultSize.width}"×{f.defaultSize.depth}"</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="btn-primary" onClick={() => store.setPlannerStep("styling")}>Proceed to Styling</button>
          </div>
        )}

        {store.plannerStep === "styling" && (
          <div className="panel fade-in">
            <h3 className="panel-title">4. Material & Style engine</h3>
            <label className="field-label">Visual Theme</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {["modern", "luxury", "minimal", "japandi"].map(t => (
                <button key={t} className={`btn-ghost ${store.theme === t ? "active" : ""}`} onClick={() => store.setTheme(t as any)}>{t.toUpperCase()}</button>
              ))}
            </div>
            <div className="action-row" style={{ marginTop: 24 }}>
              <button className="btn-primary" style={{ width: '100%' }} onClick={() => store.setPlannerStep("export")}>Finalize Planning</button>
            </div>
          </div>
        )}

        {store.plannerStep === "export" && (
          <div className="panel fade-in">
            <h3 className="panel-title">5. Export Planning Report</h3>
            <div style={{ padding: 20, textAlign: 'center', background: 'var(--bg-tertiary)', borderRadius: 8 }}>
              <Box size={32} style={{ color: 'var(--accent)', marginBottom: 12 }} />
              <p style={{ fontSize: 12 }}>Planning specification is ready for export.</p>
            </div>
            <button className="btn-primary" style={{ marginTop: 12 }} onClick={() => alert("PDF Report Generated!")}>Download PDF SPEC</button>
          </div>
        )}
      </div>
    </aside>
  );
};
