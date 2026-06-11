/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface PhoneFrameProps {
  time?: string;
  children: React.ReactNode;
  backgroundColor?: string;
}

export default function PhoneFrame({
  time = '9:41',
  children,
  backgroundColor = 'bg-[#fdf8fd]',
}: PhoneFrameProps) {
  return (
    <div className="flex justify-center items-center h-full w-full py-4 min-h-screen bg-neutral-100 select-none">
      {/* Absolute center container simulating an actual organic smartphone screen */}
      <div
        className={`relative w-full max-w-[375px] h-[780px] rounded-[48px] border-[10px] border-[#313034] shadow-2xl ${backgroundColor} flex flex-col overflow-hidden transition-all duration-300`}
        style={{ contentVisibility: 'auto' }}
      >
        {/* System Status Bar */}
        <div className="h-11 w-full flex justify-between items-center px-6 shrink-0 text-[#1c1b1f] z-50 select-none">
          <span className="font-sans font-semibold text-[14px] leading-none tracking-tight">
            {time}
          </span>
          <div className="flex items-center gap-1.5 opacity-90">
            {/* Cellular Signal Strength Icon */}
            <span
              className="material-symbols-outlined text-[18px] select-none"
              style={{ fontVariationSettings: '"FILL" 1, "wght" 400' }}
            >
              signal_cellular_4_bar
            </span>
            {/* Wi-Fi Icon */}
            <span
              className="material-symbols-outlined text-[18px] select-none"
              style={{ fontVariationSettings: '"FILL" 1, "wght" 400' }}
            >
              wifi
            </span>
            {/* Battery Full Icon */}
            <span
              className="material-symbols-outlined text-[18px] select-none"
              style={{ fontVariationSettings: '"FILL" 1, "wght" 400' }}
            >
              battery_full
            </span>
          </div>
        </div>

        {/* Dynamic Screen Content Wrapper */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {children}
        </div>

        {/* Native Android System Navigation Gesture Bar Spacer */}
        <div className="h-6 w-full flex justify-center items-center pb-2 shrink-0 z-50 select-none">
          <div className="w-[108px] h-[5px] bg-[#494551]/30 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
