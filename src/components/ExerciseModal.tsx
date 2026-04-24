/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Loader2 } from 'lucide-react';
import { Lesson, Exercise } from '../types';

interface ExerciseModalProps {
  lesson: Lesson;
  onClose: () => void;
  onComplete: (xp: number) => void;
}

const MOCK_EXERCISES: Record<string, Exercise[]> = {
  "cobol-intro": [
    {
      id: "q1",
      type: "multiple-choice",
      question: "Qual década viu o nascimento do COBOL?",
      options: ["1940", "1950", "1960", "1970"],
      answer: "1950",
      explanation: "COBOL foi criado em 1959 por um comitê liderado por Grace Hopper."
    },
    {
      id: "q2",
      type: "multiple-choice",
      question: "Qual o comando correto para transferir o valor de 'IDADE-IN' para 'IDADE-OUT'?",
      options: ["MOVE IDADE-IN TO IDADE-OUT.", "SET IDADE-OUT FROM IDADE-IN.", "UPDATE IDADE-OUT WITH IDADE-IN.", "IDADE-OUT = IDADE-IN."],
      answer: "MOVE IDADE-IN TO IDADE-OUT.",
      explanation: "O verbo MOVE é fundamental para atribuição de dados em COBOL."
    },
    {
      id: "q3",
      type: "multiple-choice",
      question: "Como se define uma variável numérica de 2 dígitos em COBOL?",
      options: ["01 IDADE PIC 99.", "INT IDADE(2).", "VARIABLE IDADE AS NUMBER(2).", "01 IDADE NUMERIC(2)."],
      answer: "01 IDADE PIC 99.",
      explanation: "PIC 9(n) define dados numéricos. O ponto final é obrigatório."
    }
  ],
  "iden-div": [
    {
      id: "q_id_1",
      type: "multiple-choice",
      question: "Qual divisão é obrigatória para identificar o programa?",
      options: ["IDENTIFICATION DIVISION.", "ENVIRONMENT DIVISION.", "DATA DIVISION.", "PROCEDURE DIVISION."],
      answer: "IDENTIFICATION DIVISION.",
      explanation: "O parágrafo PROGRAM-ID. deve conter o nome do módulo seguido por ponto."
    }
  ],
  "proc-div-1": [
    {
      id: "q_proc_1",
      type: "multiple-choice",
      question: "Qual o comando correto para somar 1 ao CONTADOR?",
      options: ["ADD 1 TO CONTADOR.", "PLUS 1 IN CONTADOR.", "INCREMENT CONTADOR BY 1.", "SUM 1 TO CONTADOR."],
      answer: "ADD 1 TO CONTADOR.",
      explanation: "O verbo ADD permite operações aritméticas simples de forma legível."
    },
    {
      id: "q_proc_2",
      type: "multiple-choice",
      question: "Como calculamos uma média usando fórmulas complexas?",
      options: ["COMPUTE MEDIA = (N1 + N2) / 2.", "MATH MEDIA = (N1 + N2) / 2.", "CALC MEDIA = N1 + N2 / 2.", "EXECUTE MEDIA."],
      answer: "COMPUTE MEDIA = (N1 + N2) / 2.",
      explanation: "O COMPUTE é usado para fórmulas matemáticas complexas."
    }
  ],
  "arithmetic-verbs": [
    {
      id: "q_arith_1",
      type: "multiple-choice",
      question: "Qual o comando para multiplicar QUANTIDADE por PRECO e guardar em TOTAL?",
      options: ["MULTIPLY QUANTIDADE BY PRECO GIVING TOTAL.", "MULT QUANTIDADE * PRECO INTO TOTAL.", "TIMES QUANTIDADE BY PRECO = TOTAL.", "MULTIPLY QUANTIDADE * PRECO TO TOTAL."],
      answer: "MULTIPLY QUANTIDADE BY PRECO GIVING TOTAL.",
      explanation: "O GIVING é usado para armazenar o resultado em uma terceira variável."
    }
  ],
  "working-storage": [
    {
      id: "q_ws_1",
      type: "multiple-choice",
      question: "Como definimos um contador de nível 77 na WORKING-STORAGE?",
      options: ["77 WS-CONTADOR PIC 9(4) VALUE ZERO.", "01 WS-CONTADOR PIC 9(4) VALUE 0.", "VAR WS-CONTADOR INT(4).", "LEVEL 77 WS-CONTADOR PIC 9(4)."],
      answer: "77 WS-CONTADOR PIC 9(4) VALUE ZERO.",
      explanation: "Nível 77 é para variáveis independentes na WORKING-STORAGE."
    }
  ]
};

export default function ExerciseModal({ lesson, onClose, onComplete }: ExerciseModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [progress, setProgress] = useState(0);
  const [hearts, setHearts] = useState(5);
  
  const exercises = MOCK_EXERCISES[lesson.id] || MOCK_EXERCISES["cobol-intro"];
  const currentExercise = exercises[currentIndex];

  const handleOptionClick = (option: string) => {
    if (feedback) return;
    setSelectedOption(option);
  };

  const handleCheck = () => {
    if (!selectedOption) return;

    if (selectedOption === currentExercise.answer) {
      setFeedback('correct');
      const newProgress = ((currentIndex + 1) / exercises.length) * 100;
      setProgress(newProgress);
    } else {
      setFeedback('wrong');
      setHearts(h => Math.max(0, h - 1));
    }
  };

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setFeedback(null);
    } else {
      onComplete(lesson.xpReward);
    }
  };

  if(!currentExercise) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-[#0B0E14] text-[#e2e8f0] z-[100] flex flex-col"
    >
      {/* Header */}
      <div className="max-w-4xl mx-auto w-full p-4 flex items-center justify-between gap-8">
        <button onClick={onClose} className="text-[#94a3b8] hover:text-white transition-colors">
          <X size={28} />
        </button>
        <div className="flex-1 h-2.5 bg-[#1e293b] rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-[#10b981] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" 
          />
        </div>
        <div className="flex items-center gap-2 text-[#ef4444] font-black">
          <Heart fill="currentColor" size={20} />
          <span className="text-lg">{hearts}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 max-w-2xl mx-auto w-full flex flex-col justify-center p-6 pb-40">
        <div className="mb-4 uppercase tracking-[0.2em] text-[10px] font-black text-[#10b981]">Compilador Cobolingo v1.2</div>
        <h2 className="text-2xl font-black text-white mb-8 leading-tight">
          {currentExercise.question}
        </h2>

        {currentExercise.codeSnippet && (
          <div className="bg-black text-[#10b981] p-6 rounded-xl font-mono text-sm mb-8 overflow-x-auto border border-[#1e293b] shadow-2xl">
            <pre><code>{currentExercise.codeSnippet}</code></pre>
          </div>
        )}

        <div className="space-y-3">
          {currentExercise.options?.map((option) => (
            <button
              key={option}
              disabled={!!feedback}
              onClick={() => handleOptionClick(option)}
              className={`
                w-full p-4 rounded-xl border-2 text-left font-bold text-sm transition-all
                ${selectedOption === option 
                  ? 'border-[#10b981] bg-[#1e293b] text-white' 
                  : 'border-[#1e293b] bg-[#0f172a] text-[#94a3b8] hover:border-[#334155]'}
                ${feedback === 'correct' && option === currentExercise.answer ? 'border-[#10b981] bg-[#059669]/20 text-[#10b981]' : ''}
                ${feedback === 'wrong' && selectedOption === option ? 'border-[#ef4444] bg-[#ef4444]/10 text-[#ef4444]' : ''}
              `}
            >
              <div className="flex items-center gap-4">
                <span className={`w-6 h-6 rounded-md border flex items-center justify-center text-[10px] font-black
                  ${selectedOption === option ? 'border-[#10b981] text-[#10b981]' : 'border-[#334155] text-[#334155]'}
                `}>
                  {option.charAt(0)}
                </span>
                {option}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer / Feedback Bar */}
      <AnimatePresence>
        <motion.div 
          className={`fixed bottom-0 left-0 right-0 p-6 border-t border-[#1e293b] h-32 flex items-center transition-colors z-[110]
            ${feedback === 'correct' ? 'bg-[#059669]/20' : 
              feedback === 'wrong' ? 'bg-[#ef4444]/20' : 'bg-[#0f172a]'}
          `}
        >
          <div className="max-w-4xl mx-auto w-full flex items-center justify-between gap-4">
            <div className="flex-1">
              {feedback === 'correct' && (
                <div className="flex items-center gap-4 text-[#10b981]">
                  <div className="w-10 h-10 bg-[#10b981] text-[#0f172a] rounded-full flex items-center justify-center">
                    <CheckIcon />
                  </div>
                  <div>
                    <p className="text-lg font-black uppercase tracking-widest leading-none mb-1">CÓDIGO VÁLIDO</p>
                    <p className="text-[10px] font-bold opacity-80">{currentExercise.explanation}</p>
                  </div>
                </div>
              )}
              {feedback === 'wrong' && (
                <div className="flex items-center gap-4 text-[#ef4444]">
                  <div className="w-10 h-10 bg-[#ef4444] text-white rounded-full flex items-center justify-center">
                    <XIcon />
                  </div>
                  <div>
                    <p className="text-lg font-black uppercase tracking-widest leading-none mb-1">ERRO DE COMPILAÇÃO</p>
                    <p className="text-[10px] font-bold">SOLUÇÃO: {currentExercise.answer}</p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={feedback ? handleNext : handleCheck}
              disabled={!selectedOption}
              className={`
                px-8 py-3 rounded-lg font-black text-xs uppercase tracking-widest transition-all
                ${!selectedOption ? 'bg-[#1e293b] text-[#334155] cursor-not-allowed border border-[#334155]' : 
                  feedback === 'correct' ? 'bg-[#10b981] text-[#0f172a] shadow-[0_2px_0_0_#059669]' :
                  feedback === 'wrong' ? 'bg-[#ef4444] text-white shadow-[0_2px_0_0_#991b1b]' :
                  'bg-[#10b981] text-[#0f172a] shadow-[0_2px_0_0_#059669] hover:-translate-y-0.5 active:translate-y-0.5'}
              `}
            >
              {feedback ? 'PRÓXIMO' : 'VERIFICAR'}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
