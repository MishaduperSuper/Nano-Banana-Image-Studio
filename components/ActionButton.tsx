
import React from 'react';
import Spinner from './Spinner';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  children: React.ReactNode;
}

const ActionButton: React.FC<ActionButtonProps> = ({ isLoading, children, ...props }) => {
  return (
    <button
      {...props}
      className={`w-full flex items-center justify-center px-6 py-3 font-semibold text-white rounded-lg shadow-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 ${
        isLoading || props.disabled
          ? 'bg-slate-600 cursor-not-allowed'
          : 'bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-600 hover:to-violet-700 focus:ring-cyan-500'
      }`}
      disabled={isLoading || props.disabled}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

export default ActionButton;
