import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface RedScoreProps {
  score: number;
}

export function RedScore({ score }: RedScoreProps) {
  const isPositive = score > 0;
  const isNeutral = score === 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex flex-col items-center justify-center text-center h-full relative overflow-hidden">
      {/* Background Decor */}
      <div className={cn("absolute top-0 left-0 w-full h-1", isPositive ? "bg-emerald-500" : isNeutral ? "bg-amber-500" : "bg-red-500")} />
      
      <div className="mb-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">RED Score</span>
      </div>
      
      <div className={cn("text-6xl font-black tracking-tighter mb-2", 
        isPositive ? "text-emerald-600" : isNeutral ? "text-amber-500" : "text-red-600"
      )}>
        {score > 0 ? `+${score}` : score}
      </div>
      
      <div className={cn("flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full", 
        isPositive ? "bg-emerald-100 text-emerald-800" : isNeutral ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"
      )}>
        {isPositive ? <TrendingUp className="w-4 h-4" /> : isNeutral ? <Activity className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        {isPositive ? "Negentropía" : isNeutral ? "Equilibrio" : "Entropía"}
      </div>
      
      <p className="mt-4 text-xs text-gray-500 max-w-[200px]">
        {isPositive 
          ? "Estás construyendo energía y evolución." 
          : isNeutral 
            ? "Tu energía es estable." 
            : "Estás en déficit. Prioriza el Descanso."}
      </p>
    </div>
  );
}
