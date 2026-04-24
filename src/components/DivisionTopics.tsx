/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, Book } from 'lucide-react';
import { Division, Lesson } from '../types';
import { INITIAL_LESSONS } from '../constants';

const DIVISION_DESCRIPTIONS = {
  [Division.IDENTIFICATION]: "Identifica o programa para o sistema operacional.",
  [Division.ENVIRONMENT]: "Descreve o hardware onde o programa será executado.",
  [Division.DATA]: "Onde as variáveis e arquivos são definidos.",
  [Division.PROCEDURE]: "Contém o código executável e a lógica do negócio.",
  [Division.GENERAL]: "Conceitos fundamentais e história do COBOL."
};

interface DivisionTopicsProps {
  completedLessons: string[];
  onLessonClick: (lesson: Lesson) => void;
}

export default function DivisionTopics({ completedLessons, onLessonClick }: DivisionTopicsProps) {
  const [expandedDivision, setExpandedDivision] = useState<Division | null>(null);

  const divisions = Object.values(Division);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 space-y-4 px-4 pb-12">
      <h3 className="text-xl font-black text-white mb-6 flex items-center gap-3">
        <Book className="text-[#10b981]" />
        EXPLORADOR DE DIVISÕES
      </h3>
      
      {divisions.map((division) => {
        const lessonsInDiv = INITIAL_LESSONS.filter(l => l.division === division);
        const isExpanded = expandedDivision === division;
        const masteredCount = lessonsInDiv.filter(l => completedLessons.includes(l.id)).length;
        const totalCount = lessonsInDiv.length;

        if (totalCount === 0) return null;

        return (
          <div key={division} className="bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden shadow-lg transition-all">
            <button 
              onClick={() => setExpandedDivision(isExpanded ? null : division)}
              className="w-full p-5 flex items-center justify-between text-left hover:bg-[#334155] transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black text-[#10b981] tracking-widest">{division}</span>
                  {masteredCount === totalCount && (
                    <span className="bg-[#10b981] text-[#0f172a] text-[8px] font-black px-1.5 py-0.5 rounded">DOMINADO</span>
                  )}
                </div>
                <h4 className="text-white font-black text-lg tracking-tight">
                  {division === Division.IDENTIFICATION ? 'Identificando o Sistema' :
                   division === Division.ENVIRONMENT ? 'Ambiente e Máquina' :
                   division === Division.DATA ? 'Estruturas de Dados' :
                   division === Division.PROCEDURE ? 'Lógica e Execução' : 'Fundamentos'}
                </h4>
                <p className="text-[#94a3b8] text-xs font-medium mt-1">{DIVISION_DESCRIPTIONS[division]}</p>
              </div>
              {isExpanded ? <ChevronUp className="text-[#94a3b8]" /> : <ChevronDown className="text-[#94a3b8]" />}
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-5 space-y-2 border-t border-[#334155]"
                >
                  <div className="pt-4 grid gap-2">
                    {lessonsInDiv.map(lesson => {
                      const isCompleted = completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => onLessonClick(lesson)}
                          className={`flex items-center justify-between p-3 rounded-xl border border-transparent transition-all hover:scale-[1.02] active:scale-[0.98]
                            ${isCompleted ? 'bg-[#059669]/10 border-[#059669]/20 text-[#10b981]' : 'bg-[#0B0E14] border-[#334155] text-[#e2e8f0]'}
                          `}
                        >
                          <span className="text-xs font-bold">{lesson.title}</span>
                          <span className="text-[10px] font-black">{lesson.xpReward} XP</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
