import { useState, useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface GroundingStep {
  number: number;
  prompt: string;
  inputs: number;
}

export function useGrounding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [currentInputs, setCurrentInputs] = useState<string[]>([]);
  const [allResponses, setAllResponses] = useState<Record<number, string[]>>({});
  const [isComplete, setIsComplete] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const steps: GroundingStep[] = [
    { number: 5, prompt: "Name 5 things you can see around you", inputs: 5 },
    { number: 4, prompt: "Name 4 things you can touch or feel", inputs: 4 },
    { number: 3, prompt: "Name 3 things you can hear right now", inputs: 3 },
    { number: 2, prompt: "Name 2 things you can smell", inputs: 2 },
    { number: 1, prompt: "Name 1 thing you can taste", inputs: 1 }
  ];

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

  const updateInput = useCallback((index: number, value: string) => {
    setCurrentInputs(prev => {
      const newInputs = [...prev];
      newInputs[index] = value;
      return newInputs;
    });
  }, []);

  const canProceed = useCallback(() => {
    const currentStepData = steps[currentStep - 1];
    const filledInputs = currentInputs.filter(input => input.trim() !== "").length;
    return filledInputs >= currentStepData.inputs;
  }, [currentStep, currentInputs, steps]);

  const nextStep = useCallback(() => {
    if (!canProceed()) return;

    // Save current step responses
    setAllResponses(prev => ({
      ...prev,
      [currentStep]: [...currentInputs]
    }));

    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
      setCurrentInputs([]);
    } else {
      // Complete the exercise
      setIsComplete(true);
      
      // Save session data
      const sessionData = {
        technique: "5-4-3-2-1",
        responses: {
          ...allResponses,
          [currentStep]: [...currentInputs]
        },
        completedAt: new Date().toISOString()
      };

      saveSessionMutation.mutate({
        activityType: "grounding",
        sessionData
      });

      toast({
        title: "Exercise Complete!",
        description: "You've successfully completed the 5-4-3-2-1 grounding exercise.",
      });
    }
  }, [currentStep, currentInputs, canProceed, steps.length, allResponses, saveSessionMutation, toast]);

  return {
    currentStep,
    steps,
    currentInputs,
    updateInput,
    nextStep,
    isComplete,
    canProceed: canProceed()
  };
}
