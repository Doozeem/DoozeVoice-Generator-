import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 600); // Wait for slide up animation
          }, 200);
          return 100;
        }
        // Randomize speed for realistic effect
        const diff = Math.random() * 15;
        return Math.min(prev + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020617] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isExiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] bg-brand/10 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[100px]"></div>
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Container */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-brand/20 blur-xl rounded-full scale-150 animate-pulse"></div>
          <div className="bg-white p-4 rounded-2xl shadow-[0_0_30px_rgba(217,119,6,0.3)] relative">
            <svg width="64" height="64" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-bounce-slow">
              <path d="M136.5 146C136.5 119.49 157.99 98 184.5 98H184.5C211.01 98 232.5 119.49 232.5 146V366C232.5 392.51 211.01 414 184.5 414H184.5C157.99 414 136.5 392.51 136.5 366V146Z" fill="#D97706"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M303 114H351C412.856 114 463 164.144 463 226C463 287.856 412.856 338 351 338H303V258H351C368.673 258 383 243.673 383 226C383 208.327 368.673 194 351 194H303V114Z" fill="#D97706"/>
            </svg>
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Dooze<span className="text-brand">Voice</span>
        </h1>
        
        <p className="text-slate-400 text-sm font-medium tracking-widest uppercase opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
          AI Content Generator
        </p>

        {/* Progress Bar */}
        <div className="w-64 h-1 bg-slate-800 rounded-full mt-10 overflow-hidden relative">
          <div 
            className="h-full bg-gradient-to-r from-brand to-orange-600 rounded-full transition-all duration-300 ease-out shadow-[0_0_10px_rgba(217,119,6,0.5)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Percentage Text */}
        <p className="mt-3 text-xs text-slate-500 font-mono">
          {Math.round(progress)}%
        </p>
      </div>

      {/* Footer Text */}
      <div className="absolute bottom-10 text-slate-600 text-xs font-medium">
        Powered by Gemini 2.5
      </div>
    </div>
  );
};

export default LoadingScreen;