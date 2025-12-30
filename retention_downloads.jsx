import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, Cell, LabelList } from 'recharts';

const data = [
  { game: "Blood Strike", installs: 15860561, retention: 9.8, classification: "New" },
  { game: "MONOPOLY GO!", installs: 3241581, retention: 5.6, classification: "New" },
  { game: "Squad Busters", installs: 12438937, retention: 9.7, classification: "New" },
  { game: "Last War", installs: 2133903, retention: 2.5, classification: "New" },
  { game: "Honkai: Star Rail", installs: 3070135, retention: 9.6, classification: "New" },
  { game: "Pokémon TCG", installs: 9591196, retention: 25.0, classification: "New" },
  { game: "Solo Leveling", installs: 3391391, retention: 2.9, classification: "New" },
  { game: "Last Z", installs: 2048774, retention: 2.3, classification: "New" },
  { game: "War Robots", installs: 2783083, retention: 2.6, classification: "Old" },
  { game: "EA FC Mobile", installs: 16959618, retention: 17.9, classification: "Old" },
  { game: "eFootball 2024", installs: 5855299, retention: 11.0, classification: "Old" },
  { game: "8 Ball Pool", installs: 30127352, retention: 18.6, classification: "Old" },
  { game: "Dream League", installs: 8836172, retention: 15.0, classification: "Old" },
  { game: "Brawl Stars", installs: 33076082, retention: 23.4, classification: "Old" },
  { game: "Wild Rift", installs: 2966272, retention: 10.3, classification: "Old" },
  { game: "Genshin Impact", installs: 5092017, retention: 8.9, classification: "Old" },
  { game: "Clash Royale", installs: 43656262, retention: 31.7, classification: "Old" },
  { game: "Royal Match", installs: 6452718, retention: 8.1, classification: "Old" },
  { game: "Marvel CoC", installs: 1063508, retention: 6.1, classification: "Old" },
  { game: "Gossip Harbor", installs: 2008336, retention: 6.5, classification: "Old" },
  { game: "Travel Town", installs: 1534334, retention: 9.1, classification: "Old" },
];

const formatInstalls = (value) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value;
};

const COLORS = {
  New: "#6366f1",
  Old: "#10b981"
};

export default function RetentionDownloadsChart() {
  const [view, setView] = useState('scatter');
  
  const sortedByInstalls = [...data].sort((a, b) => b.installs - a.installs);
  const sortedByRetention = [...data].sort((a, b) => b.retention - a.retention);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-xl">
          <p className="font-semibold text-white mb-1">{d.game}</p>
          <p className="text-indigo-300">Downloads: {formatInstalls(d.installs)}</p>
          <p className="text-emerald-300">R30: {d.retention}%</p>
          <p className="text-slate-400 text-sm">{d.classification} Game</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">Top 20 Grossing Games Analysis</h1>
        <p className="text-slate-400 mb-6">Downloads vs 30-Day Retention (R30) at peak revenue month</p>
        
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setView('scatter')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              view === 'scatter' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Scatter Plot
          </button>
          <button
            onClick={() => setView('downloads')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              view === 'downloads' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Downloads Ranking
          </button>
          <button
            onClick={() => setView('retention')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              view === 'retention' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Retention Ranking
          </button>
        </div>

        <div className="flex gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-indigo-500"></div>
            <span className="text-slate-300 text-sm">New Games (Class A)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
            <span className="text-slate-300 text-sm">Old Games with Growth (Class B)</span>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          {view === 'scatter' && (
            <ResponsiveContainer width="100%" height={500}>
              <ScatterChart margin={{ top: 20, right: 30, bottom: 60, left: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  dataKey="installs" 
                  name="Downloads" 
                  tickFormatter={formatInstalls}
                  stroke="#94a3b8"
                  label={{ value: 'Downloads (at peak revenue month)', position: 'bottom', offset: 40, fill: '#94a3b8' }}
                />
                <YAxis 
                  dataKey="retention" 
                  name="R30" 
                  unit="%" 
                  stroke="#94a3b8"
                  label={{ value: 'R30 Retention (%)', angle: -90, position: 'insideLeft', offset: -45, fill: '#94a3b8' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Scatter data={data} shape="circle">
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[entry.classification]} 
                      fillOpacity={0.8}
                      r={8}
                    />
                  ))}
                  <LabelList 
                    dataKey="game" 
                    position="top" 
                    offset={10}
                    fill="#cbd5e1"
                    fontSize={10}
                  />
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          )}

          {view === 'downloads' && (
            <ResponsiveContainer width="100%" height={600}>
              <BarChart 
                data={sortedByInstalls} 
                layout="vertical" 
                margin={{ top: 10, right: 30, bottom: 10, left: 100 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  type="number" 
                  tickFormatter={formatInstalls} 
                  stroke="#94a3b8"
                />
                <YAxis 
                  type="category" 
                  dataKey="game" 
                  stroke="#94a3b8"
                  width={95}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="installs" radius={[0, 4, 4, 0]}>
                  {sortedByInstalls.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.classification]} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}

          {view === 'retention' && (
            <ResponsiveContainer width="100%" height={600}>
              <BarChart 
                data={sortedByRetention} 
                layout="vertical" 
                margin={{ top: 10, right: 30, bottom: 10, left: 100 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis 
                  type="number" 
                  unit="%" 
                  stroke="#94a3b8"
                  domain={[0, 35]}
                />
                <YAxis 
                  type="category" 
                  dataKey="game" 
                  stroke="#94a3b8"
                  width={95}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="retention" radius={[0, 4, 4, 0]}>
                  {sortedByRetention.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.classification]} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h3 className="text-emerald-400 font-semibold mb-1">Top Retention</h3>
            <p className="text-2xl font-bold text-white">Clash Royale</p>
            <p className="text-slate-400">31.7% R30</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h3 className="text-indigo-400 font-semibold mb-1">Top Downloads</h3>
            <p className="text-2xl font-bold text-white">Clash Royale</p>
            <p className="text-slate-400">43.7M installs</p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <h3 className="text-amber-400 font-semibold mb-1">Best New Game</h3>
            <p className="text-2xl font-bold text-white">Pokémon TCG</p>
            <p className="text-slate-400">25% R30 · 9.6M installs</p>
          </div>
        </div>
      </div>
    </div>
  );
}
