
import React, { createContext, useContext } from 'react';
import { THEMES, LANGUAGES } from '../constants';

interface AppContextType {
  theme: string;
  setTheme: (theme: string) => void;
  language: string;
  setLanguage: (language: string) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType>({
  theme: THEMES[0],
  setTheme: () => {},
  language: LANGUAGES[1].code,
  setLanguage: () => {},
  t: (key) => key,
});

export const AppContextProvider = AppContext.Provider;

export const useAppContext = () => useContext(AppContext);
