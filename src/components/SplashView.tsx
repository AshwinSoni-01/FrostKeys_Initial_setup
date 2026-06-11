/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import KeyboardSvg from './KeyboardSvg';

interface SplashViewProps {
  onStart: () => void;
  key?: string;
}

export default function SplashView({ onStart }: SplashViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      className="flex-1 flex flex-col h-full bg-[#fdf8fd]"
    >
      {/* Scrollable container for robust fits without overflow */}
      <div className="flex-1 flex flex-col justify-between px-6 pt-6 pb-2 select-none overflow-hidden h-full">
        
        {/* Header Text Section */}
        <header className="mt-4 shrink-0 transition-all">
          <h1 className="font-sans text-[#1c1b1f] tracking-tight leading-[1.1] text-[48px] font-light">
            Welcome to
            <br />
            <span className="text-[#533764] font-medium">FrostKeys</span>
          </h1>
        </header>

        {/* Center Logo Display */}
        <section className="flex-1 flex items-center justify-center relative w-full my-4">
          <div className="w-full max-w-[220px] aspect-square flex items-center justify-center relative">
            {/* Ambient decorative glow bubble */}
            <div className="absolute inset-0 bg-[#e0d2ff]/30 blur-2xl rounded-full scale-110"></div>
            
            {/* The primary stylized keyboard */}
            <div className="relative w-full h-full">
              <KeyboardSvg />
            </div>
          </div>
        </section>

        {/* Action Button Footer */}
        <footer className="shrink-0 mb-4 w-full">
          <button
            onClick={onStart}
            id="start-btn"
            className="w-full bg-[#533764] text-white rounded-full py-4 px-6 flex justify-between items-center shadow-md hover:shadow-lg active:scale-[0.98] transition-all group gap-4 outline-none focus-visible:ring-4 focus-visible:ring-[#e0d2ff]"
          >
            <span className="font-semibold text-[18px] tracking-wide font-sans leading-none pl-2">
              Let's get you started
            </span>
            <div className="w-8 h-8 rounded-full bg-white text-[#533764] flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
              <span className="material-symbols-outlined text-[18px] font-bold leading-none select-none">
                arrow_forward
              </span>
            </div>
          </button>
        </footer>
      </div>
    </motion.div>
  );
}
