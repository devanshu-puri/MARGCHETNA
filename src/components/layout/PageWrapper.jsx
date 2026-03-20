import React from 'react';

export default function PageWrapper({ children }) {
  return (
    <div style={{ padding: '24px', position: 'relative', zIndex: 1, minHeight: 'calc(100vh - 56px)' }}>
      {children}
    </div>
  );
}
