import React from 'react';
import ThemeItem from './ThemeItem';
import { FaDesktop, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from 'next-themes';
interface Iprops {
  close: () => void;
}

const ThemeDropdown: React.FC<Iprops> = ({ close }) => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="absolute right-0 mt-2 w-40 rounded-xl border border-border bg-surface shadow-lg overflow-hidden z-50">
      <ThemeItem
        icon={<FaSun />}
        label="light"
        active={theme === 'light'}
        onClick={() => {
          setTheme('light');
          close();
        }}
      />
      <ThemeItem
        icon={<FaMoon />}
        label="dark"
        active={theme === 'dark'}
        onClick={() => {
          setTheme('dark');
          close();
        }}
      />
      <ThemeItem
        icon={<FaDesktop />}
        label="system"
        active={theme === 'system'}
        onClick={() => {
          setTheme('system');
          close();
        }}
      />
    </div>
  );
};

export default ThemeDropdown;
