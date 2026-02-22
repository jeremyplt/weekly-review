'use client';

import { useState } from 'react';

interface ReviewData {
  wins: string[]; lessons: string[]; nextWeekGoals: string[];
  energyLevel: number; productivityLevel: number; happinessLevel: number;
  topPriority: string; blockers: string; gratitude: string;
  metrics: { label: string; value: string; change: string }[];
}

const EMPTY: ReviewData = {
  wins: ['', '', ''], lessons: ['', ''], nextWeekGoals: ['', '', ''],
  energyLevel: 3, productivityLevel: 3, happinessLevel: 3,
  topPriority: '', blockers: '', gratitude: '',
  metrics: [
    { label: 'Revenue', value: '', change: '' },
    { label: 'Users', value: '', change: '' },
    { label: 'Content Published', value: '', change: '' },
  ],
};

function Section({ title, emoji, children }: { title: string; emoji: string; children: React.ReactNode }) {
  return (
    <div style={{ background: '#111', borderRadius: 12, padding: 16, border: '1px solid #222', marginBottom: 12 }}>
      <h3 style={{ fontSize: 14, margin: '0 0 12px 0' }}>{emoji} {title}</h3>
      {children}
    </div>
  );
}

function LevelSelector({ value, onChange, labels }: { value: number; onChange: (v: number) => void; labels: string[] }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1,2,3,4,5].map(n => (
        <button key={n} onClick={() => onChange(n)}
          style={{ flex: 1, padding: '6px 0', borderRadius: 6, border: `1px solid ${value === n ? '#3b82f6' : '#333'}`, background: value === n ? '#3b82f620' : 'transparent', color: value === n ? '#3b82f6' : '#888', cursor: 'pointer', fontSize: 11 }}>
          {labels[n-1]}
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState<ReviewData>(EMPTY);
  const [weekDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + 1);
    return d.toISOString().split('T')[0];
  });

  const updateList = (field: 'wins' | 'lessons' | 'nextWeekGoals', idx: number, value: string) => {
    const list = [...data[field]];
    list[idx] = value;
    setData({ ...data, [field]: list });
  };

  const updateMetric = (idx: number, field: string, value: string) => {
    const metrics = [...data.metrics];
    metrics[idx] = { ...metrics[idx], [field]: value };
    setData({ ...data, metrics });
  };

  const exportMarkdown = () => {
    let md = `# Weekly Review - Week of ${weekDate}\n\n`;
    md += `## 🏆 Wins\n${data.wins.filter(Boolean).map(w => `- ${w}`).join('\n')}\n\n`;
    md += `## 📚 Lessons Learned\n${data.lessons.filter(Boolean).map(l => `- ${l}`).join('\n')}\n\n`;
    md += `## 🎯 Next Week Goals\n${data.nextWeekGoals.filter(Boolean).map(g => `- ${g}`).join('\n')}\n\n`;
    md += `## 📊 Metrics\n${data.metrics.filter(m => m.value).map(m => `- ${m.label}: ${m.value} (${m.change})`).join('\n')}\n\n`;
    md += `## Energy: ${data.energyLevel}/5 | Productivity: ${data.productivityLevel}/5 | Happiness: ${data.happinessLevel}/5\n\n`;
    if (data.topPriority) md += `## 🔥 Top Priority: ${data.topPriority}\n\n`;
    if (data.blockers) md += `## 🚧 Blockers: ${data.blockers}\n\n`;
    if (data.gratitude) md += `## 🙏 Gratitude: ${data.gratitude}\n`;
    navigator.clipboard.writeText(md);
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>📋 Weekly Review</h1>
          <p style={{ color: '#888', margin: '4px 0 0' }}>Week of {weekDate}</p>
        </div>
        <button onClick={exportMarkdown} style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #333', background: '#1a1a2e', color: '#3b82f6', cursor: 'pointer', fontSize: 13 }}>
          📋 Copy Markdown
        </button>
      </div>

      <Section title="Wins This Week" emoji="🏆">
        {data.wins.map((w, i) => (
          <input key={i} value={w} onChange={e => updateList('wins', i, e.target.value)} placeholder={`Win ${i+1}...`}
            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginBottom: 4 }} />
        ))}
        <button onClick={() => setData({ ...data, wins: [...data.wins, ''] })} style={{ fontSize: 11, color: '#666', background: 'none', border: 'none', cursor: 'pointer' }}>+ Add win</button>
      </Section>

      <Section title="Lessons Learned" emoji="📚">
        {data.lessons.map((l, i) => (
          <input key={i} value={l} onChange={e => updateList('lessons', i, e.target.value)} placeholder={`Lesson ${i+1}...`}
            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginBottom: 4 }} />
        ))}
      </Section>

      <Section title="Key Metrics" emoji="📊">
        {data.metrics.map((m, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
            <input value={m.label} onChange={e => updateMetric(i, 'label', e.target.value)} style={{ width: 120, padding: 6, borderRadius: 4, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 12 }} />
            <input value={m.value} onChange={e => updateMetric(i, 'value', e.target.value)} placeholder="Value" style={{ flex: 1, padding: 6, borderRadius: 4, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 12 }} />
            <input value={m.change} onChange={e => updateMetric(i, 'change', e.target.value)} placeholder="+/- change" style={{ width: 100, padding: 6, borderRadius: 4, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 12 }} />
          </div>
        ))}
      </Section>

      <Section title="Energy & Wellness" emoji="⚡">
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Energy Level</div>
          <LevelSelector value={data.energyLevel} onChange={v => setData({...data, energyLevel: v})} labels={['Drained', 'Low', 'OK', 'Good', 'Peak']} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Productivity</div>
          <LevelSelector value={data.productivityLevel} onChange={v => setData({...data, productivityLevel: v})} labels={['Stuck', 'Slow', 'Normal', 'Productive', 'Flow']} />
        </div>
        <div>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Happiness</div>
          <LevelSelector value={data.happinessLevel} onChange={v => setData({...data, happinessLevel: v})} labels={['Low', 'Meh', 'OK', 'Happy', 'Thriving']} />
        </div>
      </Section>

      <Section title="Next Week" emoji="🎯">
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>🔥 #1 Priority</div>
          <input value={data.topPriority} onChange={e => setData({...data, topPriority: e.target.value})} placeholder="The ONE thing..."
            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box' }} />
        </div>
        <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Goals</div>
        {data.nextWeekGoals.map((g, i) => (
          <input key={i} value={g} onChange={e => updateList('nextWeekGoals', i, e.target.value)} placeholder={`Goal ${i+1}...`}
            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', marginBottom: 4 }} />
        ))}
      </Section>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Section title="Blockers" emoji="🚧">
          <textarea value={data.blockers} onChange={e => setData({...data, blockers: e.target.value})} rows={2} placeholder="What's blocking you?"
            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', resize: 'vertical' }} />
        </Section>
        <Section title="Gratitude" emoji="🙏">
          <textarea value={data.gratitude} onChange={e => setData({...data, gratitude: e.target.value})} rows={2} placeholder="What are you grateful for?"
            style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #333', background: '#0a0a0a', color: '#f1f1f1', fontSize: 13, boxSizing: 'border-box', resize: 'vertical' }} />
        </Section>
      </div>
    </div>
  );
}
