/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Screen {
  Splash = 'SPLASH',
  Setup = 'SETUP'
}

export interface SetupState {
  frostkeysEnabled: boolean;
  frostkeysSwitched: boolean;
  essentialExpanded: boolean;
}
