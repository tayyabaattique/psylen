import { ArrowLeft, Play, Pause } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import BreathingCircle from "@/components/activities/breathing-circle";
import { useBreathing } from "@/hooks/use-breathing";

export default function Breathing() {
  const {
    isActive,
    currentPhase,
    cycleCount,
    totalCycles,
    progress,
    startSession,
    pauseSession,
    resetSession
  } = useBreathing();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" data-testid="breathing-page">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-medium text-charcoal">Breathing Exercise</h3>
            <Link href="/">
              <Button variant="ghost" className="text-charcoal hover:text-matcha" data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          
          {/* Breathing Circle */}
          <div className="relative mb-8" data-testid="breathing-circle-container">
            <BreathingCircle isActive={isActive} phase={currentPhase} />
          </div>
          
          {/* Instructions */}
          <div className="mb-8">
            <h4 className="text-lg font-medium text-charcoal mb-2">4-7-8 Breathing Technique</h4>
            <p className="text-charcoal/70 leading-relaxed">
              Inhale for 4 counts, hold for 7 counts, then exhale for 8 counts. 
              Focus on the rhythm and let your body relax with each breath.
            </p>
          </div>
          
          {/* Controls */}
          <div className="flex justify-center gap-4 mb-6">
            {!isActive ? (
              <Button
                onClick={startSession}
                className="bg-matcha text-white hover:bg-matcha/90"
                data-testid="button-start-breathing"
              >
                <Play className="mr-2 h-4 w-4" />
                Start Session
              </Button>
            ) : (
              <Button
                onClick={pauseSession}
                variant="secondary"
                className="bg-gray-200 text-charcoal hover:bg-gray-300"
                data-testid="button-pause-breathing"
              >
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </Button>
            )}
            
            {(isActive || cycleCount > 0) && (
              <Button
                onClick={resetSession}
                variant="outline"
                data-testid="button-reset-breathing"
              >
                Reset
              </Button>
            )}
          </div>
          
          {/* Progress */}
          <div>
            <div className="flex justify-between text-sm text-charcoal/60 mb-2">
              <span>Session Progress</span>
              <span data-testid="text-session-count">{cycleCount} / {totalCycles} cycles</span>
            </div>
            <Progress value={progress} className="w-full h-2" data-testid="progress-breathing" />
          </div>
        </div>
      </div>
    </section>
  );
}
