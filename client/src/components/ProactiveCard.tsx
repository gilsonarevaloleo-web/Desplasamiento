import { BiologicalState, Capsule } from '@/lib/ddn-logic';
import { cn } from '@/lib/utils';
import { Brain, Zap, AlertTriangle, BatteryCharging } from 'lucide-react';

interface ProactiveCardProps {
  currentHour: number;
  currentState: BiologicalState;
  redScore: number;
  lastCapsule?: Capsule;
}

export function ProactiveCard({ currentState, redScore, lastCapsule }: ProactiveCardProps) {
  const isEntropy = redScore <= 0;
  
  // Determine display state and style
  let displayState = currentState;
  let bgColor = 'bg-white';
  let borderColor = 'border-gray-200';
  let icon = <Brain className="w-8 h-8 text-indigo-600" />;
  let title = "Maestría";
  let description = "";

  if (isEntropy) {
    displayState = 'Conflicto'; // Or Recovery
    bgColor = 'bg-red-50';
    borderColor = 'border-red-200';
    icon = <AlertTriangle className="w-8 h-8 text-red-600" />;
    title = "ENTROPÍA DETECTADA";
    description = `Tu energía está en déficit (RED Score: ${redScore}). PAUSA Inmediatamente. Realiza una tarea de Flujo ligero o Descanso Activo.`;
  } else {
    if (currentState === 'Maestría') {
      bgColor = 'bg-indigo-50';
      borderColor = 'border-indigo-200';
      icon = <Brain className="w-8 h-8 text-indigo-600" />;
      title = "Pico de Negentropía";
      description = lastCapsule?.state === 'Maestría' 
        ? `Tu energía es máxima. Duplica el esfuerzo en: ${lastCapsule.name}`
        : "Tu biología te regala la Maestría ahora. Define tu Micropaso más difícil y hazlo.";
    } else if (currentState === 'Conflicto') {
      bgColor = 'bg-red-50';
      borderColor = 'border-red-200';
      icon = <Zap className="w-8 h-8 text-red-600" />;
      title = "Mínimo Drenaje";
      description = "Este es el momento ideal para el Conflicto. Liquida tareas pendientes o administrativas.";
    } else {
      bgColor = 'bg-amber-50';
      borderColor = 'border-amber-200';
      icon = <BatteryCharging className="w-8 h-8 text-amber-600" />;
      title = "Zona de Transición";
      description = "Recarga y Organiza. Es el momento perfecto para el Flujo. Haz ejercicio ligero o planifica.";
    }
  }

  return (
    <div className={cn("rounded-xl p-6 border shadow-sm transition-all duration-300", bgColor, borderColor)}>
      <div className="flex items-start gap-4">
        <div className="p-3 bg-white rounded-lg shadow-sm shrink-0">
          {icon}
        </div>
        <div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wider opacity-70 mb-1">Estado Biológico Óptimo</span>
            <h3 className="text-xl font-bold text-gray-900 leading-none mb-2">{title}</h3>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
