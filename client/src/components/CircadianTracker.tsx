import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BIOLOGICAL_MAP, BiologicalState } from '@/lib/ddn-logic';

export function CircadianTracker() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const totalSeconds = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
      setProgress((totalSeconds / 86400) * 100);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Generate gradient segments based on the map
  // We can simplify this by creating a linear-gradient string
  const generateGradient = () => {
    // This is a simplified approximation for the visual bar to match the map
    // Map: 0-10 (M), 10-14 (F), 14-19 (C), 19-22 (F), 22-24 (M)
    // Percentages:
    // 0h = 0%
    // 10h = 41.6%
    // 14h = 58.3%
    // 19h = 79.1%
    // 22h = 91.6%
    // 24h = 100%
    
    return `linear-gradient(to right, 
      #4f46e5 0%, #4f46e5 41.6%, 
      #f59e0b 41.6%, #f59e0b 58.3%, 
      #ef4444 58.3%, #ef4444 79.1%, 
      #f59e0b 79.1%, #f59e0b 91.6%, 
      #4f46e5 91.6%, #4f46e5 100%
    )`;
  };

  return (
    <div className="w-full py-6">
      <div className="flex justify-between text-xs text-gray-400 mb-2 font-medium">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>
      
      <div 
        className="h-3 w-full rounded-full relative overflow-hidden shadow-inner"
        style={{ background: generateGradient() }}
      >
        <motion.div 
          className="absolute top-0 bottom-0 w-0.5 bg-white border-x-[3px] border-gray-900 rounded-full z-10 shadow-lg"
          style={{ left: `${progress}%` }}
          layoutId="timeMarker"
        />
      </div>
      
      <div className="mt-2 flex justify-center items-center gap-4 text-xs font-medium text-gray-500">
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-600"></div>Maestría</div>
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500"></div>Flujo</div>
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div>Conflicto</div>
      </div>
    </div>
  );
}
