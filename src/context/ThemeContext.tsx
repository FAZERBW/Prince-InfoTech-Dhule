import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'crystal' | 'sunset' | 'sapphire' | 'graphite';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('sapphire');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('crystal', 'sunset', 'sapphire', 'graphite', 'midnight', 'cyber');
    root.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
