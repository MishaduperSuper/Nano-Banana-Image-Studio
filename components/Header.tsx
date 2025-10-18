
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-4 px-8 text-center border-b border-slate-700">
      <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
        Nano Banana Image Studio
      </h1>
      <p className="text-slate-400 text-sm mt-1">Generate & Edit Images with AI</p>
    </header>
  );
};

export default Header;
