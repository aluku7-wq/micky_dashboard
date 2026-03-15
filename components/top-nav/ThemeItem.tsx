import React from 'react';

interface Iprops {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const ThemeItem: React.FC<Iprops> = ({ icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-3 text-left transition ${active ? 'bg-surface text-action-active font-sem' : 'hover:bg-surface-hover text-foreground'}`}
    >
      <span className="text-lg">{icon}</span>
      {label}
    </button>
  );
};

export default ThemeItem;
