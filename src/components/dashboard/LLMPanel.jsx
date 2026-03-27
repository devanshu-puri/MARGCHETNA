import React from 'react';
import GlassCard from '../shared/GlassCard';
import PlaceholderSlot from '../shared/PlaceholderSlot';

export default function LLMPanel() {
  return (
    <GlassCard accentColour="var(--purple)" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ margin: 0 }}>AI Explanation</h3>
        <span className="font-mono" style={{ fontSize: '12px', padding: '3px 8px', background: 'rgba(139,92,246,0.15)', color: 'var(--bg3)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '4px' }}>
          Claude Haiku
        </span>
      </div>

      <div style={{ 
        borderLeft: '2px solid var(--purple)', paddingLeft: '14px', 
        fontSize: '15px', color: 'var(--text1)', fontStyle: 'italic', lineHeight: 1.65,
        marginBottom: '16px'
      }}>
        "Recommended: Route B via Sarjapur Road. Although 4 minutes longer, it avoids 2 connectivity dead zones and 4 fewer predicted pedestrian conflict zones near Silk Board flyover."
      </div>
      
      <button style={{
        width: '100%', padding: '10px',
        background: 'rgba(139,92,246,0.12)',
        border: '1px solid rgba(139,92,246,0.4)',
        color: 'var(--bg3)',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: 600,
        fontFamily: 'var(--font-ui)',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
        onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.25)'; }}
        onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(139,92,246,0.12)'; }}
      >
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
