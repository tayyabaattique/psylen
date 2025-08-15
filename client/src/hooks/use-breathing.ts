import { useState, useEffect, useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

type BreathingPhase = "inhale" | "hold" | "exhale";

export function useBreathing() {
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<BreathingPhase>("inhale");
  const [cycleCount, setCycleCount] = useState(0);
  const [phaseTimer, setPhaseTimer] = useState<NodeJS.Timeout | null>(null);
  const totalCycles = 5;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Save session mutation
  const saveSessionMutation = useMutation({
    mutationFn: async (data: { activityType: string; sessionData: any }) => {
      const response = await apiRequest("POST", "/api/activity-sessions", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-progress"] });
    },
  });

  const progress = (cycleCount / totalCycles) * 100;

  const startSession = useCallback(() => {
    setIsActive(true);
    setCycleCount(0);
    setCurrentPhase("inhale");
    runBreathingCycle();
  }, []);

  const pauseSession = useCallback(() => {
    setIsActive(false);
    if (phaseTimer) {
      clearTimeout(phaseTimer);
      setPhaseTimer(null);
    }
  }, [phaseTimer]);

  const resetSession = useCallback(() => {
    setIsActive(false);
    setCycleCount(0);
    setCurrentPhase("inhale");
    if (phaseTimer) {
      clearTimeout(phaseTimer);
      setPhaseTimer(null);
    }
  }, [phaseTimer]);

  const runBreathingCycle = useCallback(() => {
    if (!isActive) return;

    // Inhale phase (4 seconds)
    setCurrentPhase("inhale");
    const inhaleTimer = setTimeout(() => {
      if (!isActive) return;
      
      // Hold phase (7 seconds)
      setCurrentPhase("hold");
      const holdTimer = setTimeout(() => {
        if (!isActive) return;
        
        // Exhale phase (8 seconds)
        setCurrentPhase("exhale");
        const exhaleTimer = setTimeout(() => {
          if (!isActive) return;
          
          setCycleCount(prev => {
            const newCount = prev + 1;
            if (newCount >= totalCycles) {
              completeSession();
            } else {
              runBreathingCycle();
            }
            return newCount;
          });
        }, 8000);
        
        setPhaseTimer(exhaleTimer);
      }, 7000);
      
      setPhaseTimer(holdTimer);
    }, 4000);
    
    setPhaseTimer(inhaleTimer);
  }, [isActive]);

  const completeSession = useCallback(() => {
    setIsActive(false);
    setCurrentPhase("inhale");
    
    // Save session data
    saveSessionMutation.mutate({
      activityType: "breathing",
      sessionData: {
        cyclesCompleted: totalCycles,
        technique: "4-7-8",
        durationMinutes: Math.round((totalCycles * 19) / 60) // Approximate duration
      }
    });

    toast({
      title: "Session Complete!",
      description: "Great job! You've completed your breathing exercise.",
    });

    // Reset after a delay
    setTimeout(() => {
      setCycleCount(0);
    }, 3000);
  }, [saveSessionMutation, toast, totalCycles]);

  useEffect(() => {
    return () => {
      if (phaseTimer) {
        clearTimeout(phaseTimer);
      }
    };
  }, [phaseTimer]);

  return {
    isActive,
    currentPhase,
    cycleCount,
    totalCycles,
    progress,
    startSession,
    pauseSession,
    resetSession
  };
}
