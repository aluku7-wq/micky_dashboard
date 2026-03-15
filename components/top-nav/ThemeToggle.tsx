'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import { FaDesktop, FaMoon, FaSun } from 'react-icons/fa';
import ThemeDropdown from './ThemeDropdown';
const ThemeToggle = () => {
  const { theme, resolvedTheme } = useTheme();
  const [open, setopen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setopen(false);
      }
    };

    document.addEventListener('mousedown', handler);

    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (typeof window === 'undefined') return null;

  const currenstTheme = theme === 'system' ? resolvedTheme : theme;
  const ActiveIcon = theme === 'system' ? FaDesktop : currenstTheme === 'light' ? FaSun : FaMoon;

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setopen((prev) => !prev)}>
        <ActiveIcon />
      </button>

      {open && <ThemeDropdown close={() => setopen(false)} />}
    </div>
  );
};

export default ThemeToggle;
