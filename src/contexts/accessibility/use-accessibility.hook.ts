import { useContext } from 'react';
import { AccessibilityContext } from './accessibility.context';

export function useAccessibility() {
  return useContext(AccessibilityContext);
}
