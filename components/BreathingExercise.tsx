
import React, { useState, useEffect } from 'react';

const BreathingExercise: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [timer, setTimer] = useState(4);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            if (phase === 'Inhale') { setPhase('Hold'); return 4; }
            if (phase === 'Hold') { setPhase('Exhale'); return 4; }
            if (phase === 'Exhale') { setPhase('Inhale'); return 4; }
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, phase]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setPhase('Inhale');
      setTimer(4);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-500 to-sky-500 p-8 rounded-3xl text-white shadow-lg overflow-hidden relative">
      <div className="relative z-10 flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-2">Box Breathing</h2>
        <p className="text-indigo-100 mb-8 text-center text-sm">Reset your nervous system with a quick cycle.</p>

        <div className="relative flex items-center justify-center w-48 h-48 mb-8">
          <div className={`absolute w-32 h-32 bg-white/20 rounded-full ${isActive ? 'breathe-circle' : ''}`} />
          <div className="bg-white/10 backdrop-blur-md w-24 h-24 rounded-full flex items-center justify-center border border-white/30">
            <div className="text-center">
              <div className="text-xl font-bold">{timer}</div>
              <div className="text-xs uppercase tracking-widest">{phase}</div>
            </div>
          </div>
        </div>

        <button
          onClick={toggleExercise}
          className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold shadow-md hover:bg-indigo-50 transition-colors"
        >
          {isActive ? 'Stop Session' : 'Start Breathing'}
        </button>
      </div>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-900/20 rounded-full -ml-16 -mb-16 blur-2xl" />
    </div>
  );
};

export default BreathingExercise;
