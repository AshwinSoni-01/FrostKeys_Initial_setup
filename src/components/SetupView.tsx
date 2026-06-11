/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SetupState } from '../types';

interface SetupViewProps {
  state: SetupState;
  onChange: (updater: Partial<SetupState>) => void;
  onBack: () => void;
  key?: string;
}

export default function SetupView({ state, onChange, onBack }: SetupViewProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const displayToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleEnableClick = () => {
    // Toggle state to checked
    onChange({ frostkeysEnabled: true });
    // Navigate back per the navigation spec push_back requirement
    onBack();
  };

  const handleSwitchClick = () => {
    onChange({ frostkeysSwitched: !state.frostkeysSwitched });
    if (!state.frostkeysSwitched) {
      displayToast('Frostkeys set as active keyboard method');
    } else {
      displayToast('Deactivated active input method');
    }
  };

  const handleToggleEssential = () => {
    onChange({ essentialExpanded: !state.essentialExpanded });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ type: 'spring', damping: 25, stiffness: 120 }}
      className="flex-1 flex flex-col h-full bg-[#fff7f9]"
    >
      {/* Scrollable inner area to prevent overflow when essential is expanded */}
      <div className="flex-1 overflow-y-auto px-6 pt-4 pb-32 scrollbar-none relative">
        
        {/* Header Section */}
        <header className="relative mt-4 mb-6 px-1">
          <h1 className="text-[34px] leading-tight tracking-tight text-[#1f1a1d] font-semibold font-sans">
            Let's get you started
          </h1>
        </header>

        {/* Setup Cards List Block */}
        <section className="flex flex-col gap-[2px] bg-[#fbf1f5] rounded-[28px] overflow-hidden shadow-sm">
          
          {/* Step 1: Enable Frostkeys */}
          <div
            onClick={handleEnableClick}
            className="bg-[#f5ebef] p-5 flex items-center justify-between cursor-pointer hover:bg-[#efe6ea] active:scale-[0.99] transition-all duration-200 select-none"
          >
            <div className="pr-4 pointer-events-none">
              {/* Using a structural div with exact text to match the XPath: //div[contains(text(), 'Enable Frostkeys')]/ancestor::div[1] */}
              <div className="font-semibold text-[17px] leading-snug text-[#1f1a1d] mb-1">
                Enable Frostkeys
              </div>
              <p className="text-[13px] leading-relaxed text-[#4b444d]">
                Check "Frostkeys" in your language &amp; input settings.
              </p>
            </div>
            <span
              className={`material-symbols-outlined text-[24px] select-none shrink-0 ${
                state.frostkeysEnabled ? 'text-[#533764]' : 'text-[#7d747e]'
              }`}
            >
              {state.frostkeysEnabled ? 'check_box' : 'check_box_outline_blank'}
            </span>
          </div>

          {/* Step 2: Switch to Frostkeys */}
          <div
            onClick={handleSwitchClick}
            className="bg-[#f5ebef] p-5 flex items-center justify-between cursor-pointer hover:bg-[#efe6ea] active:scale-[0.99] transition-all duration-200 select-none"
          >
            <div className="pr-4 pointer-events-none">
              <div className="font-semibold text-[17px] leading-snug text-[#1f1a1d] mb-1 font-sans">
                Switch to Frostkeys
              </div>
              <p className="text-[13px] leading-relaxed text-[#4b444d]">
                Select "Frostkeys" as your active text-input method.
              </p>
            </div>
            <span
              className={`material-symbols-outlined text-[24px] select-none shrink-0 ${
                state.frostkeysSwitched ? 'text-[#533764]' : 'text-[#7d747e]'
              }`}
            >
              {state.frostkeysSwitched ? 'check_box' : 'check_box_outline_blank'}
            </span>
          </div>

          {/* Step 3: Essential Settings (Expandable) */}
          <div className="bg-[#f5ebef] flex flex-col transition-all duration-300">
            <button
              onClick={handleToggleEssential}
              id="essential-settings-btn"
              className="w-full p-5 flex items-center justify-between text-left hover:bg-[#efe6ea] active:bg-[#e9e0e4] focus:outline-none transition-all duration-200 select-none"
            >
              <div className="pr-4 pointer-events-none">
                <div className="font-semibold text-[17px] leading-snug text-[#1f1a1d] mb-1 font-sans">
                  Essential settings
                </div>
                <p className="text-[13px] leading-relaxed text-[#4b444d]">
                  Configure these essential settings to unlock full potential of Frostkeys.
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#e9e0e4] flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[#4b444d] text-[24px] select-none transition-transform duration-300"
                  style={{
                    transform: state.essentialExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  keyboard_arrow_down
                </span>
              </div>
            </button>

            {/* Nested Sub-actions (Only visible when essentialExpanded is true) */}
            <AnimatePresence initial={false}>
              {state.essentialExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-1 flex flex-col gap-1.5 select-none">
                    
                    {/* Item 1: Setup Gesture Typing */}
                    <div
                      onClick={() => displayToast('Gesture Typing configured successfully!')}
                      className="flex items-center gap-4 py-3 border-b border-[#cbc4d2]/30 cursor-pointer hover:bg-[#efe6ea]/50 rounded-lg px-2 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#deb9f0] text-[#2a0f3a] font-semibold flex items-center justify-center text-[14px] shrink-0 font-sans">
                        1
                      </div>
                      <div className="flex-1 pointer-events-none">
                        <h4 className="font-semibold text-[15px] text-[#1f1a1d] group-hover:text-[#533764] transition-colors font-sans">
                          Setup Gesture Typing
                        </h4>
                        <p className="text-[12px] text-[#4b444d] leading-normal font-sans">
                          Import the gesture library for your CPU architecture.
                        </p>
                      </div>
                      <span className="material-symbols-outlined text-[18px] text-[#7d747e] group-hover:translate-x-0.5 transition-transform">
                        chevron_right
                      </span>
                    </div>

                    {/* Item 2: Setup AI Tools */}
                    <div
                      onClick={() => displayToast('AI Tools credentials successfully linked!')}
                      className="flex items-center gap-4 py-3 border-b border-[#cbc4d2]/30 cursor-pointer hover:bg-[#efe6ea]/50 rounded-lg px-2 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#deb9f0] text-[#2a0f3a] font-semibold flex items-center justify-center text-[14px] shrink-0 font-sans">
                        2
                      </div>
                      <div className="flex-1 pointer-events-none">
                        <h4 className="font-semibold text-[15px] text-[#1f1a1d] group-hover:text-[#533764] transition-colors font-sans">
                          Setup AI Tools
                        </h4>
                        <p className="text-[12px] text-[#4b444d] leading-normal font-sans">
                          Get personal API keys for smart tools &amp; GIF searches.
                        </p>
                      </div>
                      <span className="material-symbols-outlined text-[18px] text-[#7d747e] group-hover:translate-x-0.5 transition-transform">
                        chevron_right
                      </span>
                    </div>

                    {/* Item 3: Add Offline Dictionaries */}
                    <div
                      onClick={() => displayToast('Dictionaries queued for local download.')}
                      className="flex items-center gap-4 py-3 cursor-pointer hover:bg-[#efe6ea]/50 rounded-lg px-2 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#deb9f0] text-[#2a0f3a] font-semibold flex items-center justify-center text-[14px] shrink-0 font-sans">
                        3
                      </div>
                      <div className="flex-1 pointer-events-none">
                        <h4 className="font-semibold text-[15px] text-[#1f1a1d] group-hover:text-[#533764] transition-colors font-sans">
                          Add Offline Dictionaries
                        </h4>
                        <p className="text-[12px] text-[#4b444d] leading-normal font-sans">
                          Download word and emoji suggestion dictionaries.
                        </p>
                      </div>
                      <span className="material-symbols-outlined text-[18px] text-[#7d747e] group-hover:translate-x-0.5 transition-transform">
                        chevron_right
                      </span>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </section>
      </div>

      {/* Floating Action Button fixed at the bottom with a white-to-transparent fade */}
      <div className="absolute bottom-4 left-0 w-full px-6 py-4 bg-gradient-to-t from-[#fff7f9] via-[#fff7f9]/90 to-transparent z-20 select-none shrink-0 pointer-events-none">
        <button
          onClick={() => {
            const hasBoth = state.frostkeysEnabled && state.frostkeysSwitched;
            displayToast(
              hasBoth
                ? 'Frostkeys is fully configured & ready to type!'
                : 'Please make sure to both Enable and Switch to Frostkeys!'
            );
          }}
          className="w-full bg-[#533764] text-white rounded-full py-4 px-8 flex justify-between items-center shadow-lg hover:shadow-xl hover:bg-[#533764]/95 active:scale-[0.98] transition-all group gap-6 pointer-events-auto outline-none focus-visible:ring-4 focus-visible:ring-[#deb9f0]"
        >
          <span className="font-semibold text-[18px] font-sans pr-2">
            Configure Keyboard
          </span>
          <div className="w-8 h-8 rounded-full bg-[#deb9f0] text-[#2a0f3a] flex items-center justify-center group-hover:translate-x-1 transition-transform shrink-0">
            <span className="material-symbols-outlined text-[18px] font-bold select-none leading-none">
              arrow_forward
            </span>
          </div>
        </button>
      </div>

      {/* Animated satisfaction toast feedback notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="absolute bottom-28 left-6 right-6 bg-[#313034] text-white text-sm px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 z-50 pointer-events-none"
          >
            <span className="material-symbols-outlined text-[#deb9f0] text-[20px] shrink-0">
              info
            </span>
            <span className="font-medium font-sans text-left leading-normal">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
