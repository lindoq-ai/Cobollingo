/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, increment } from 'firebase/firestore';
import { auth, db, signInWithGoogle } from './lib/firebase';
import { UserProfile, Lesson } from './types';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MainPath from './components/MainPath';
import ExerciseModal from './components/ExerciseModal';
import XPAnimation from './components/XPAnimation';
import Leaderboard from './components/Leaderboard';
import { AnimatePresence, motion } from 'motion/react';
import { Shield, Zap, Heart, Trophy, LogIn } from 'lucide-react';

import { getCobolTip } from './services/geminiService';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [tip, setTip] = useState<string>("Carregando dica do dia...");
  const [xpAward, setXpAward] = useState<number | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        await fetchOrCreateProfile(u);
        const dayTip = await getCobolTip();
        setTip(dayTip);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchOrCreateProfile = async (u: User) => {
    const profileRef = doc(db, 'users', u.uid);
    const profileSnap = await getDoc(profileRef);

    if (profileSnap.exists()) {
      setProfile(profileSnap.data() as UserProfile);
    } else {
      const newProfile: UserProfile = {
        uid: u.uid,
        displayName: u.displayName,
        photoURL: u.photoURL,
        xp: 0,
        level: 1,
        streak: 0,
        hearts: 5,
        lastActive: new Date().toISOString(),
        completedLessons: [],
      };
      await setDoc(profileRef, newProfile);
      setProfile(newProfile);
    }
  };

  const handleLessonComplete = async (xpReward: number) => {
    if (!user || !currentLesson) return;

    const profileRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(profileRef, {
        xp: increment(xpReward),
        completedLessons: arrayUnion(currentLesson.id),
      });

      // Update local state and show animation
      setProfile(prev => prev ? ({
        ...prev,
        xp: prev.xp + xpReward,
        completedLessons: [...prev.completedLessons, currentLesson.id]
      }) : null);

      setXpAward(xpReward);
      setCurrentLesson(null);
    } catch (error) {
      console.error("Error updating progress:", error);
    }
  };

  if (loading) {
// ... loading view ...
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0B0E14] p-4 text-[#e2e8f0]">
        <div className="w-24 h-24 bg-[#10b981] rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
          <span className="text-[#0f172a] text-5xl font-black italic">C</span>
        </div>
        <h1 className="text-4xl font-black text-white mb-2 tracking-tight">COBOLingo</h1>
        <p className="text-[#94a3b8] mb-8 max-w-sm text-center font-medium">
          A maneira profissional, eficaz e modernizada de dominar o COBOL.
        </p>
        <button
          onClick={signInWithGoogle}
          className="flex items-center gap-3 bg-[#10b981] text-[#0f172a] px-8 py-4 rounded-xl font-black text-lg hover:bg-[#059669] transition-all shadow-[0_4px_0_0_#059669] active:shadow-none active:translate-y-1"
        >
          <LogIn size={24} />
          <span>INICIAR SISTEMA</span>
        </button>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#0B0E14] text-[#e2e8f0] selection:bg-[#10b981] selection:text-[#0f172a]">
        <Sidebar />
        
        <main className="ml-20 lg:ml-60 min-h-screen relative flex flex-col lg:flex-row shadow-2xl">
          {/* Top Header (Mobile Friendly) */}
          <div className="flex-none bg-[#0f172a] border-b border-[#1e293b] flex items-center justify-between p-4 lg:hidden">
             <Link to="/" className="text-xl font-black text-[#10b981]">COBOLingo</Link>
             <div className="flex gap-4">
                <Stat icon={Zap} value={profile?.xp || 0} color="text-[#f59e0b]" />
                <Stat icon={Heart} value={profile?.hearts || 0} color="text-[#ef4444]" />
             </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={
                <MainPath 
                  completedLessons={profile?.completedLessons || []} 
                  onLessonClick={setCurrentLesson} 
                />
              } />
              
              <Route path="/profile" element={
                <div className="p-8 max-w-2xl mx-auto">
                  <div className="flex items-center gap-6 mb-12 border-b border-[#1e293b] pb-8">
                    <img 
                      src={profile?.photoURL || ''} 
                      alt={profile?.displayName || ''} 
                      className="w-24 h-24 rounded-full border-4 border-[#1e293b]"
                    />
                    <div>
                      <h2 className="text-3xl font-black text-white tracking-tight">{profile?.displayName}</h2>
                      <p className="text-[#94a3b8] font-bold">Iniciou em Abril de 2026</p>
                    </div>
                  </div>
                  
                  <div className="bg-[#1e293b] border border-[#334155] p-8 rounded-3xl mb-8 shadow-xl">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="text-[10px] font-black text-[#10b981] uppercase tracking-widest">Nível Atual</span>
                    <h3 className="text-4xl font-black text-white">Nível {Math.floor((profile?.xp || 0) / 100) + 1}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-[#94a3b8] uppercase tracking-widest">Próximo Nível</span>
                    <p className="text-lg font-black text-[#e2e8f0]">{(Math.floor((profile?.xp || 0) / 100) + 1) * 100} XP</p>
                  </div>
                </div>
                <div className="h-4 bg-[#0B0E14] rounded-full overflow-hidden border border-[#334155]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(profile?.xp || 0) % 100}%` }}
                    className="h-full bg-[#10b981] shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                  />
                </div>
                <p className="mt-3 text-xs font-bold text-[#94a3b8] text-center">Faltam {100 - ((profile?.xp || 0) % 100)} XP para o próximo nível</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                    <ProfileStat icon={Zap} label="Total de XP" value={profile?.xp || 0} color="text-[#f59e0b]" />
                    <ProfileStat icon={Trophy} label="Ranking" value="#42" color="text-[#10b981]" />
                    <ProfileStat icon={Shield} label="Divisão" value="Mainframe" color="text-indigo-400" />
                    <ProfileStat icon={Heart} label="Vidas" value={profile?.hearts || 0} color="text-[#ef4444]" />
                  </div>
                </div>
              } />

              <Route path="/leaderboard" element={<Leaderboard />} />

              <Route path="*" element={
                <div className="h-full flex items-center justify-center p-8 text-center bg-[#0B0E14]">
                  <div className="max-w-md">
                    <div className="text-6xl mb-4">🚧</div>
                    <h2 className="text-2xl font-black mb-2">OPERADOR NÃO ENCONTRADO</h2>
                    <p className="text-[#94a3b8] font-bold">Esta divisão ainda está sendo compilada. Volte em breve!</p>
                  </div>
                </div>
              } />
            </Routes>
          </div>

          {/* Right Sidebar Desktop */}
        <aside className="hidden xl:block w-80 p-8 pt-12 space-y-8 bg-[#0f172a] border-l border-[#1e293b]">
           <div className="flex justify-between items-center bg-[#1e293b] p-4 rounded-xl border border-[#334155] shadow-lg">
             <Stat icon={Zap} value={profile?.xp || 0} color="text-[#f59e0b]" />
             <Stat icon={Heart} value={profile?.hearts || 0} color="text-[#ef4444]" />
             <Stat icon={Shield} value={profile?.level || 1} color="text-[#10b981]" />
           </div>

           <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 shadow-xl">
             <h3 className="font-black text-xl mb-6 text-white tracking-tight tracking-[-1px]">RANKING</h3>
             <div className="space-y-4">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex items-center gap-4">
                   <div className="w-8 h-8 rounded-full bg-[#334155] flex items-center justify-center font-black text-xs text-[#94a3b8]">{i}</div>
                   <div className="flex-1">
                     <p className="text-sm font-black text-[#e2e8f0]">User_{Math.floor(Math.random() * 1000)}</p>
                     <p className="text-[10px] text-[#94a3b8] font-black">{1200 - (i * 150)} XP</p>
                   </div>
                 </div>
               ))}
             </div>
             <button className="w-full mt-6 py-3 font-black text-[#10b981] uppercase tracking-widest text-[10px] hover:bg-[#334155] rounded-xl transition-colors border border-[#334155]">VER RANKING COMPLETO</button>
           </div>

           <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-6 shadow-xl relative overflow-hidden group">
             <div className="relative z-10">
               <h3 className="font-black text-xl mb-2 italic text-white tracking-tight">DICA DO LEGACY</h3>
               <p className="text-[#94a3b8] text-xs font-bold mb-4 italic leading-relaxed">"{tip}"</p>
               <button 
                 onClick={async () => {
                   setTip("Processando...");
                   const newTip = await getCobolTip();
                   setTip(newTip);
                 }}
                 className="bg-[#10b981] text-[#0f172a] w-full py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-[0_4px_0_0_#059669] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
               >
                 PRÓXIMA DICA
               </button>
             </div>
             <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#10b981] opacity-5 rounded-full blur-3xl pointer-events-none" />
           </div>
        </aside>
      </main>

      <AnimatePresence>
        {currentLesson && (
          <ExerciseModal 
            lesson={currentLesson} 
            onClose={() => setCurrentLesson(null)} 
            onComplete={handleLessonComplete}
          />
        )}
        {xpAward && (
          <XPAnimation amount={xpAward} onComplete={() => setXpAward(null)} />
        )}
      </AnimatePresence>
    </div>
    </HashRouter>
  );
}

function Stat({ icon: Icon, value, color }: { icon: any, value: number | string, color: string }) {
  return (
    <div className={`flex items-center gap-2 font-black ${color}`}>
      <Icon size={20} fill={color.includes('rose') || color.includes('yellow') ? 'currentColor' : 'none'} />
      <span>{value}</span>
    </div>
  );
}

function ProfileStat({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) {
  return (
    <div className="bg-[#1e293b] border border-[#334155] p-5 rounded-2xl shadow-lg">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl bg-[#0f172a] ${color}`}>
          <Icon size={24} />
        </div>
        <div>
          <p className="text-2xl font-black text-white">{value}</p>
          <p className="text-[10px] font-black text-[#94a3b8] uppercase tracking-widest">{label}</p>
        </div>
      </div>
    </div>
  );
}
