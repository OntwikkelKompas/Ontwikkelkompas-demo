import React, { useState } from 'react';
import School from './School';
import Aanbieder from './Aanbieder';

const OL = "#6B7C45";
const BD = "#ddd9ce";
const GF = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');`;

export default function App() {
  const [tab, setTab] = useState('school');
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <style>{GF}</style>

      {/* Demo switcher */}
      <div style={{
        display: 'flex', gap: 8, marginBottom: 16,
        background: '#fff', border: `1px solid ${BD}`,
        borderRadius: 12, padding: 6
      }}>
        {[
          { key: 'school', label: '🏫 Schoolkant — OntwikkelKompas invullen' },
          { key: 'aanbieder', label: '🤝 Aanbiederskant — KLIK & zelfscan' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            flex: 1, padding: '9px 16px', borderRadius: 8, border: 'none',
            background: tab === t.key ? OL : 'transparent',
            color: tab === t.key ? '#fff' : '#7a786f',
            fontFamily: 'inherit', fontSize: 14, fontWeight: 600, cursor: 'pointer',
            transition: 'all .15s'
          }}>{t.label}</button>
        ))}
      </div>

      {tab === 'school' && <School />}
      {tab === 'aanbieder' && <Aanbieder />}
    </div>
  );
}
