import { createContext } from 'react';

export type FontSize = 'small' | 'medium' | 'large';

export interface IAccessibilityContext {
  fontSize: FontSize;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
}

export const AccessibilityContext = createContext<IAccessibilityContext>({
  fontSize: 'medium',
  increaseFontSize: () => {},
  decreaseFontSize: () => {},
});
