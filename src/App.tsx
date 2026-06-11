/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import PhoneFrame from './components/PhoneFrame';
import SplashView from './components/SplashView';
import SetupView from './components/SetupView';
import { Screen, SetupState } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Splash);
  const [setupState, setSetupState] = useState<SetupState>({
    frostkeysEnabled: false,
    frostkeysSwitched: false,
    essentialExpanded: false,
  });

  const handleUpdateState = (updater: Partial<SetupState>) => {
    setSetupState((prev) => ({ ...prev, ...updater }));
  };

  const handleStart = () => {
    setCurrentScreen(Screen.Setup);
  };

  const handleBack = () => {
    setCurrentScreen(Screen.Splash);
  };

  // Determine current frame attributes based on screen layout
  const isSplash = currentScreen === Screen.Splash;
  const time = isSplash ? '9:41' : '12:30';
  const bgColor = isSplash ? 'bg-[#fdf8fd]' : 'bg-[#fff7f9]';

  return (
    <div className="w-full min-h-screen bg-neutral-100 flex items-center justify-center font-sans antialiased">
      <PhoneFrame time={time} backgroundColor={bgColor}>
        <AnimatePresence mode="wait">
          {isSplash ? (
            <SplashView key="splash" onStart={handleStart} />
          ) : (
            <SetupView
              key="setup"
              state={setupState}
              onChange={handleUpdateState}
              onBack={handleBack}
            />
          )}
        </AnimatePresence>
      </PhoneFrame>
    </div>
  );
}
