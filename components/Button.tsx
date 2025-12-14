import React from 'react';

interface ButtonProps {
  label: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'operator' | 'action' | 'accent' | 'ai';
  className?: string;
  doubleWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'default', className = '', doubleWidth = false }) => {
  const baseStyles = "h-16 rounded-2xl text-xl font-medium transition-all duration-150 active:scale-95 flex items-center justify-center select-none shadow-lg";
  
  const variants = {
    default: "bg-gray-800 text-white hover:bg-gray-700", // Numbers
    operator: "bg-gray-900 text-cyan-400 hover:bg-gray-800 text-2xl", // +, -, *, /
    action: "bg-gray-700 text-red-400 hover:bg-gray-600", // C, DEL
    accent: "bg-cyan-500 text-white hover:bg-cyan-400 shadow-cyan-500/20", // =
    ai: "bg-gradient-to-br from-indigo-500 to-purple-600 text-white hover:from-indigo-400 hover:to-purple-500 shadow-indigo-500/30 border border-white/10" // AI Mode
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${doubleWidth ? 'col-span-2 w-full' : 'w-full'} ${className}`}
    >
      {label}
    </button>
  );
};

export default Button;