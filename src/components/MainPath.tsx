/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, Check, Lock } from 'lucide-react';
import { INITIAL_LESSONS } from '../constants';
import { Lesson } from '../types';
import DivisionTopics from './DivisionTopics';

interface MainPathProps {
  completedLessons: string[];
  onLessonClick: (lesson: Lesson) => void;
}

export default function MainPath({ completedLessons, onLessonClick }: MainPathProps) {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 flex flex-col items-center gap-10 min-h-full scroll-smooth">
      <header className="w-full bg-[#10b981] text-[#0f172a] p-6 rounded-2xl mb-4 shadow-[0_4px_0_0_#059669] flex-none">
        <div className="text-[10px] opacity-80 font-black uppercase tracking-widest mb-1">Unidade Básica</div>
        <div className="text-2xl font-black">Escada do Conhecimento</div>
        <div className="text-sm opacity-90 font-bold">Domine a sintaxe do mainframe passo a passo.</div>
      </header>

      {INITIAL_LESSONS.map((lesson, index) => {
        // ... node construction ...
        const isCompleted = completedLessons.includes(lesson.id);
        const isUnlocked = index === 0 || completedLessons.includes(INITIAL_LESSONS[index - 1].id);
        
        const offsets = [0, 80, 160, 80, 0, -80, -160, -80];
        const offset = offsets[index % offsets.length];

        return (
          <div key={lesson.id} className="relative group" style={{ marginLeft: `${offset}px` }}>
            <motion.button
              whileHover={isUnlocked ? { scale: 1.1 } : {}}
              whileTap={isUnlocked ? { scale: 0.95 } : {}}
              onClick={() => isUnlocked && onLessonClick(lesson)}
              disabled={!isUnlocked}
              className={`
                w-20 h-20 rounded-full flex items-center justify-center relative
                transition-all duration-300 shadow-[0_4px_0_0_#0f172a] border-4
                ${isCompleted ? 'bg-[#10b981] border-[#059669] text-[#0f172a]' : 
                  isUnlocked ? 'bg-[#10b981] border-[#10b981] text-[#0f172a] outline-6 outline-[rgba(16,185,129,0.2)]' : 
                  'bg-[#1e293b] border-[#334155] text-[#94a3b8] cursor-not-allowed'}
              `}
            >
              <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-[#0f172a] text-[10px] font-black px-3 py-1 rounded-lg pointer-events-none whitespace-nowrap shadow-xl">
                {lesson.title}
              </div>
              
              {isCompleted ? <Check size={32} strokeWidth={4} /> : 
               isUnlocked ? <Star size={32} fill="currentColor" /> : 
               <Lock size={24} />}
            </motion.button>
            
            <div className="mt-3 text-center">
              <span className={`text-[10px] font-black uppercase tracking-widest ${isUnlocked ? 'text-[#e2e8f0]' : 'text-[#94a3b8]'}`}>
                {lesson.title.split(':')[0]}
              </span>
            </div>
            
            {index < INITIAL_LESSONS.length - 1 && (
              <div 
                className="absolute left-1/2 -bottom-12 w-1 h-12 bg-[#1e293b] -z-10"
                style={{ transform: `translateX(-50%) skewX(${(offsets[(index + 1) % offsets.length] - offset) / 2}deg)` }}
              />
            )}
          </div>
        );
      })}

      <DivisionTopics 
        completedLessons={completedLessons} 
        onLessonClick={onLessonClick} 
      />
    </div>
  );
}
