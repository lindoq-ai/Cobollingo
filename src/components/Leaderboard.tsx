/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trophy, Shield, Zap } from 'lucide-react';

const MOCK_LEADERBOARD = [
  { rank: 1, name: "Grace_Hopper", xp: 12500, division: "Pioneira" },
  { rank: 2, name: "Mainframe_Master", xp: 8400, division: "Especialista" },
  { rank: 3, name: "CobolCoder", xp: 7200, division: "Sênior" },
  { rank: 4, name: "LegacyHunter", xp: 6800, division: "Sênior" },
  { rank: 5, name: "JCL_Wizard", xp: 5900, division: "Pleno" },
  { rank: 6, name: "BatchKing", xp: 4200, division: "Pleno" },
  { rank: 7, name: "DataDivision_Expert", xp: 3100, division: "Júnior" },
];

export default function Leaderboard() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="bg-gradient-to-br from-[#10b981] to-[#059669] rounded-3xl p-8 mb-12 flex items-center justify-between shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-black text-[#0f172a] mb-2">LIGA MAINFRAME</h2>
          <p className="text-[#0f172a]/80 font-bold">Top 10 desenvolvedores avançam para a próxima divisão.</p>
        </div>
        <Trophy className="text-[#0f172a]/20 absolute -right-4 -bottom-4 w-48 h-48" />
      </div>

      <div className="space-y-3">
        {MOCK_LEADERBOARD.map((user, i) => (
          <div 
            key={user.name} 
            className={`flex items-center gap-6 p-5 rounded-2xl border transition-all ${
              i === 0 ? 'bg-[#1e293b] border-[#10b981] shadow-lg scale-105' : 'bg-[#1e293b] border-[#334155]'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-lg ${
              i === 0 ? 'bg-[#f59e0b] text-[#0f172a]' : 
              i === 1 ? 'bg-gray-300 text-[#0f172a]' :
              i === 2 ? 'bg-[#b45309] text-[#0f172a]' : 'text-[#94a3b8]'
            }`}>
              {user.rank}
            </div>
            
            <div className="w-12 h-12 rounded-full bg-[#1e293b] border-2 border-[#334155] flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-[#334155] animate-pulse" />
            </div>

            <div className="flex-1">
              <h4 className="font-black text-white text-lg">{user.name}</h4>
              <p className="text-[10px] font-black text-[#10b981] uppercase tracking-widest">{user.division}</p>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1 text-[#f59e0b] font-black">
                <Zap size={16} fill="currentColor" />
                <span>{user.xp}</span>
              </div>
              <p className="text-[10px] font-black text-[#94a3b8] uppercase tracking-widest">XP TOTAL</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
