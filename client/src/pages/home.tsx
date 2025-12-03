import { useState, useEffect } from 'react';
import { BIOLOGICAL_MAP, calculateREDScore, Capsule, getBiologicalState } from '@/lib/ddn-logic';
import { CircadianTracker } from '@/components/CircadianTracker';
import { ProactiveCard } from '@/components/ProactiveCard';
import { RedScore } from '@/components/RedScore';
import { CapsuleList } from '@/components/CapsuleList';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function Home() {
  const { toast } = useToast();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [capsuleName, setCapsuleName] = useState('');
  
  // Initial mock data
  const [capsules, setCapsules] = useState<Capsule[]>([
    { id: '1', name: "Código inicial", state: "Maestría", timestamp: Date.now() - 3600000 },
    { id: '2', name: "Responder a 10 emails", state: "Conflicto", timestamp: Date.now() - 1800000 },
    { id: '3', name: "Limpiar escritorio", state: "Flujo", timestamp: Date.now() - 600000 },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentHour = currentTime.getHours();
  const biologicalState = getBiologicalState(currentHour);
  const { score } = calculateREDScore(capsules);
  
  const handleAddCapsule = (state: 'Maestría' | 'Flujo' | 'Conflicto') => {
    if (!capsuleName.trim()) {
      toast({
        title: "Nombre requerido",
        description: "Por favor ingresa un nombre para la cápsula.",
        variant: "destructive",
      });
      return;
    }

    const newCapsule: Capsule = {
      id: crypto.randomUUID(),
      name: capsuleName,
      state,
      timestamp: Date.now(),
    };

    setCapsules(prev => [...prev, newCapsule]);
    setCapsuleName('');
    
    toast({
      title: "Cápsula Registrada",
      description: `Has registrado una actividad de ${state}.`,
      className: state === 'Maestría' ? "border-l-4 border-l-indigo-500" : 
                 state === 'Flujo' ? "border-l-4 border-l-amber-500" : 
                 "border-l-4 border-l-red-500"
    });
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 font-sans">
      <div className="max-w-5xl mx-auto p-4 sm:p-8 space-y-8">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">DDN</h1>
            <p className="text-gray-500 font-medium">Diseño de Dopamina Negentrópica</p>
          </div>
          <div className="flex items-center gap-2 text-gray-400 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <Clock className="w-4 h-4" />
            <span className="font-mono text-lg font-semibold text-gray-700">
              {currentTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </span>
          </div>
        </header>

        {/* Circadian Tracker */}
        <section>
          <CircadianTracker />
        </section>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Column: Score & Suggestion */}
          <div className="md:col-span-7 lg:col-span-8 space-y-6">
            {/* Proactive Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ProactiveCard 
                currentHour={currentHour} 
                currentState={biologicalState} 
                redScore={score}
                lastCapsule={capsules[capsules.length - 1]}
              />
            </motion.div>

            {/* RED Score (Mobile only usually, but here kept prominent) */}
            <div className="md:hidden">
               <RedScore score={score} />
            </div>

            {/* Input Area */}
            <Card className="border-none shadow-md overflow-hidden">
              <CardHeader className="bg-gray-900 text-white pb-8">
                <CardTitle className="text-lg font-medium flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Registrar Nueva Cápsula
                </CardTitle>
              </CardHeader>
              <CardContent className="-mt-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 space-y-4">
                  <Input 
                    placeholder="¿Qué acabas de completar?" 
                    value={capsuleName}
                    onChange={(e) => setCapsuleName(e.target.value)}
                    className="text-lg py-6 border-gray-200 focus-visible:ring-indigo-500"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <Button 
                      onClick={() => handleAddCapsule('Maestría')}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white h-12 transition-transform active:scale-95"
                    >
                      Maestría
                    </Button>
                    <Button 
                      onClick={() => handleAddCapsule('Flujo')}
                      className="bg-amber-500 hover:bg-amber-600 text-white h-12 transition-transform active:scale-95"
                    >
                      Flujo
                    </Button>
                    <Button 
                      onClick={() => handleAddCapsule('Conflicto')}
                      className="bg-red-500 hover:bg-red-600 text-white h-12 transition-transform active:scale-95"
                    >
                      Conflicto
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Stats & History */}
          <div className="md:col-span-5 lg:col-span-4 space-y-6">
            <div className="hidden md:block h-48">
              <RedScore score={score} />
            </div>
            
            <Card className="border-gray-200 shadow-sm h-full">
              <CardHeader>
                <CardTitle className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Historial Reciente</CardTitle>
              </CardHeader>
              <CardContent>
                <CapsuleList capsules={capsules} />
              </CardContent>
            </Card>
          </div>
          
        </div>
      </div>
    </div>
  );
}
