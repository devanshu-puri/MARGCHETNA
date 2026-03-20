import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';

function PlaceholderPage({ title, subtitle }) {
  return (
    <PageWrapper>
      <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h1 className="text-neon" style={{ fontSize: '48px', marginBottom: '16px' }}>{title}</h1>
        <div style={{ fontSize: '18px', color: 'var(--text1)' }}>{subtitle}</div>
        <div className="font-mono" style={{ marginTop: '24px', color: 'var(--blue)', padding: '8px 16px', border: '1px dashed var(--blue)', borderRadius: '4px' }}>
          Phase II Development Module
        </div>
      </div>
    </PageWrapper>
  );
}

export function ModelsPage() { return <PlaceholderPage title="AI Models Engine" subtitle="Deep Dive: Social Transformer & CANI LSTM Architecture" />; }
export function ArchitecturePage() { return <PlaceholderPage title="System Architecture" subtitle="Edge-to-Cloud Distributed Data Pipeline" />; }
export function HarmanPage() { return <PlaceholderPage title="Harman Ignite Integration" subtitle="Ready Connect · Ready Aware · Ready Edge" />; }
export function InnovationPage() { return <PlaceholderPage title="Innovation Potential" subtitle="Monetization, V2X Smart Cities & B2B APIs" />; }
