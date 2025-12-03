import { Capsule } from '@/lib/ddn-logic';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CapsuleListProps {
  capsules: Capsule[];
}

export function CapsuleList({ capsules }: CapsuleListProps) {
  // Sort by timestamp descending
  const sortedCapsules = [...capsules].sort((a, b) => b.timestamp - a.timestamp);

  if (sortedCapsules.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400 text-sm italic bg-gray-50 rounded-lg border border-dashed border-gray-200">
        Aún no hay cápsulas registradas.
      </div>
    );
  }

  return (
    <ScrollArea className="h-[300px] pr-4">
      <div className="space-y-3">
        {sortedCapsules.map((capsule) => {
          const colorClass = 
            capsule.state === 'Maestría' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
            capsule.state === 'Flujo' ? 'bg-amber-50 text-amber-700 border-amber-100' :
            'bg-red-50 text-red-700 border-red-100';

          return (
            <div key={capsule.id} className={`flex justify-between items-center p-3 rounded-lg border ${colorClass} transition-all hover:shadow-sm`}>
              <span className="font-medium text-sm truncate max-w-[70%]">{capsule.name}</span>
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">{capsule.state}</span>
                <span className="text-[10px] opacity-60">{format(capsule.timestamp, 'HH:mm', { locale: es })}</span>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
