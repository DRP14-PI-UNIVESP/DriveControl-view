import { useState, useCallback, useEffect } from 'react';
import { AccessibilityContext, type FontSize } from './accessibility.context';

const FONT_SIZE_KEY = 'drivecontrol-font-size';

const fontSizeMap: Record<FontSize, string> = {
  small: '14px',
  medium: '16px',
  large: '18px',
};

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem(FONT_SIZE_KEY);
    return (saved as FontSize) || 'medium';
  });

  useEffect(() => {
    document.documentElement.style.fontSize = fontSizeMap[fontSize];
    localStorage.setItem(FONT_SIZE_KEY, fontSize);
  }, [fontSize]);

  const increaseFontSize = useCallback(() => {
    setFontSize((prev) => {
      if (prev === 'small') return 'medium';
      if (prev === 'medium') return 'large';
      return prev;
    });
  }, []);

  const decreaseFontSize = useCallback(() => {
    setFontSize((prev) => {
      if (prev === 'large') return 'medium';
      if (prev === 'medium') return 'small';
      return prev;
    });
  }, []);

  return (
    <AccessibilityContext.Provider value={{ fontSize, increaseFontSize, decreaseFontSize }}>
      {children}
    </AccessibilityContext.Provider>
  );
}
