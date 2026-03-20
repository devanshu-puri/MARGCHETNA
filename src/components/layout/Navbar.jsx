import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import StatusDot from '../shared/StatusDot';
import { mqttIsConnected } from '../../services/mqtt';
import { useVehicles } from '../../hooks/useVehicles';

export default function Navbar() {
  const navigate = useNavigate();
  // We use useVehicles to get SUMO connection status
  const { isConnected: backendConnected } = useVehicles();
  const isMqttConnected = mqttIsConnected();

  const navLinks = [
    { name: 'Overview', path: '/' },
    { name: 'Live Dashboard', path: '/dashboard' },
    { name: 'AI Models', path: '/models' },
    { name: 'Architecture', path: '/architecture' },
    { name: 'Harman', path: '/harman' },
    { name: 'Innovation', path: '/innovation' },
  ];

  return (
    <nav style={{
      height: '56px',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: 'rgba(6,8,15,0.92)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(0,212,255,0.10)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px'
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{ position: 'relative', width: '32px', height: '32px', borderRadius: '6px', border: '1.5px solid var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: '-4px', border: '1px solid var(--blue)', borderRadius: '10px', opacity: 0.3, animation: 'pulse-ring 2.5s infinite' }} />
          <span className="font-mono text-neon" style={{ fontSize: '12px', fontWeight: 700 }}>SN</span>
        </div>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, fontFamily: 'var(--font-ui)' }}>Synapse Nexus AI</div>
          <div className="font-mono" style={{ fontSize: '9px', color: 'var(--blue)' }}>Bengaluru · Track 01 · Harman Automotive</div>
        </div>
      </div>

      {/* Centre */}
      <div style={{ display: 'flex', gap: '32px' }}>
        {navLinks.map(link => (
          <NavLink
            key={link.path}
            to={link.path}
            style={({ isActive }) => ({
              fontSize: '13px',
              color: isActive ? 'var(--blue)' : 'var(--text1)',
              borderBottom: isActive ? '2px solid var(--blue)' : '2px solid transparent',
              paddingBottom: '18px',
              paddingTop: '18px',
              transition: 'all 0.2s'
            })}
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            background: 'linear-gradient(135deg, var(--blue), var(--purple))',
            color: '#000',
            fontFamily: 'var(--font-ui)',
            fontSize: '11px',
            fontWeight: 700,
            padding: '6px 16px',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 0 16px rgba(0,212,255,0.3)',
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.04) translateY(-1px)';
            e.currentTarget.style.filter = 'brightness(1.15)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.filter = 'none';
          }}
        >
          Launch Demo →
        </button>
        <div style={{ display: 'flex', gap: '12px' }}>
          <StatusDot colour="var(--green)" label="Backend" animated={backendConnected} />
          <StatusDot colour="var(--blue)" label="MQTT" animated={isMqttConnected} />
          <StatusDot colour="var(--teal)" label="SUMO" animated={backendConnected} />
        </div>
      </div>
    </nav>
  );
}
