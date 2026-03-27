import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { mqttIsConnected } from '../../services/mqtt';
import { useVehicles } from '../../hooks/useVehicles';

export default function Navbar() {
  const navigate = useNavigate();
  const { isConnected: backendConnected } = useVehicles();
  const isMqttConnected = mqttIsConnected();

  const navLinks = [
    { name: 'About', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Models', path: '/models' },
    { name: 'Timeline', path: '/timeline' },
    { name: 'Committee', path: '/harman' },
  ];

  return (
    <div style={{ position: 'fixed', top: '24px', width: '100%', display: 'flex', justifyContent: 'center', zIndex: 1000, pointerEvents: 'none' }}>
      <nav style={{
        background: 'rgba(30, 27, 75, 0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(221, 214, 254, 0.15)',
        borderRadius: '100px',
        padding: '8px 8px 8px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '48px',
        pointerEvents: 'auto',
        boxShadow: '0 8px 32px rgba(10, 10, 20, 0.5)',
      }}>
        
        {/* Left: Logo */}
        <div 
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <div style={{ width: '26px', height: '26px', borderRadius: '6px', border: '2px solid var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(139,92,246,0.15)' }}>
            <span className="font-mono" style={{ color: 'var(--bg3)', fontSize: '11px', fontWeight: 800 }}>SN</span>
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.04em', color: 'var(--text0)' }}>
            SYNAPSE <span style={{ opacity: 0.5, fontWeight: 400 }}>AI</span>
          </div>
        </div>

        {/* Centre: Links */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => ({
                fontSize: '15px',
                fontWeight: 500,
                color: isActive ? 'var(--bg3)' : 'var(--text1)',
                background: isActive ? 'rgba(139,92,246,0.2)' : 'transparent',
                border: isActive ? '1px solid rgba(221,214,254,0.2)' : '1px solid transparent',
                padding: '8px 18px',
                borderRadius: '100px',
                transition: 'all 0.2s ease',
              })}
              onMouseOver={(e) => { e.currentTarget.style.color = 'var(--bg3)'; }}
              onMouseOut={(e) => {
                const active = e.currentTarget.style.background.includes('0.2');
                e.currentTarget.style.color = active ? 'var(--bg3)' : 'var(--text1)';
              }}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right: Demo Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Status dots */}
          <div style={{ display: 'flex', gap: '6px', opacity: 0.75 }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: backendConnected ? 'var(--green)' : 'var(--red)' }} title="Backend" />
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: isMqttConnected ? 'var(--bg2)' : 'var(--red)' }} title="MQTT" />
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'linear-gradient(135deg, var(--bg2) 0%, #6D28D9 100%)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-ui)',
              fontSize: '14px',
              fontWeight: 700,
              padding: '10px 24px',
              borderRadius: '100px',
              border: '1px solid rgba(221,214,254,0.2)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s',
              boxShadow: '0 4px 16px rgba(139,92,246,0.3)',
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(139,92,246,0.5)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(139,92,246,0.3)'; }}
          >
            LIVE DEMO
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--bg3)', animation: 'blink 2s infinite' }} />
          </button>
        </div>
      </nav>
    </div>
  );
}
