import React from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';

export default function LLMPanel() {
  return (
    <GlassCard accentColour="var(--purple)" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h3 style={{ margin: 0 }}>AI Explanation</h3>
        <span className="font-mono" style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(123,97,255,0.1)', color: 'var(--purple)', borderRadius: '4px' }}>Claude Haiku</span>
      </div>

      <div style={{ 
        borderLeft: '2px solid var(--purple)', paddingLeft: '12px', 
        fontSize: '12px', color: 'var(--text0)', fontStyle: 'italic', lineHeight: 1.6,
        marginBottom: '12px'
      }}>
        "Recommended: Route B via Sarjapur Road. Although 4 minutes longer, it avoids 2 connectivity dead zones and 4 fewer predicted pedestrian conflict zones near Silk Board flyover."
      </div>
      
      <button style={{ width: '100%', padding: '6px', background: 'transparent', border: '1px solid var(--purple)', color: 'var(--purple)', borderRadius: '4px', fontSize: '10px', cursor: 'pointer' }}>
        Regenerate Explanation
      </button>

      <PlaceholderSlot 
        label="INTEGRATE: api.explainRoute()" 
        codeHint="POST /api/route-explain" 
        colour="var(--purple)" 
      />
    </GlassCard>
  );
}
