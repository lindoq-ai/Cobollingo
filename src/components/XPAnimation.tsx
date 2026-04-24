/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Zap } from 'lucide-react';

interface XPAnimationProps {
  amount: number;
  onComplete: () => void;
}

export default function XPAnimation({ amount, onComplete }: XPAnimationProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.5 }}
        animate={{ opacity: 1, y: -50, scale: 1.2 }}
        exit={{ opacity: 0, scale: 1.5 }}
        onAnimationComplete={onComplete}
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[200] flex items-center gap-3 bg-[#f59e0b] text-[#0f172a] px-8 py-4 rounded-full font-black text-3xl shadow-[0_0_50px_rgba(245,158,11,0.5)] border-4 border-white"
        transition={{ duration: 0.8, ease: "backOut" }}
      >
        <Zap fill="currentColor" size={40} />
        <span>+{amount} XP</span>
      </motion.div>
    </AnimatePresence>
  );
}
