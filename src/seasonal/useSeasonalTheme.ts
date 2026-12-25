import { useContext } from 'react';
import { SeasonalContext, type SeasonalContextValue } from './context';

export function useSeasonalTheme(): SeasonalContextValue {
  const ctx = useContext(SeasonalContext);
  if (!ctx) {
    throw new Error('useSeasonalTheme must be used within SeasonalProvider');
  }
  return ctx;
}
