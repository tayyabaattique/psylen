import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface GroundingStepData {
  number: number;
  prompt: string;
  inputs: number;
}

interface GroundingStepProps {
  stepData: GroundingStepData;
  inputs: string[];
  onInputChange: (index: number, value: string) => void;
  onNext: () => void;
  canProceed: boolean;
  currentStep: number;
  totalSteps: number;
}

export default function GroundingStep({
  stepData,
  inputs,
  onInputChange,
  onNext,
  canProceed,
  currentStep,
  totalSteps
}: GroundingStepProps) {
  return (
    <>
      {/* Current Step */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-sage to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-white text-2xl font-semibold" data-testid="text-grounding-number">
            {stepData.number}
          </span>
        </div>
        <h4 className="text-xl font-medium text-charcoal" data-testid="text-grounding-prompt">
          {stepData.prompt}
        </h4>
      </div>
      
      {/* Input Area */}
      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: stepData.inputs }, (_, index) => (
            <Input
              key={index}
              type="text"
              placeholder={`Thing ${index + 1}...`}
              className={`p-3 border-2 border-gray-200 rounded-lg focus:border-sage focus:outline-none ${
                stepData.inputs === 1 ? "md:col-span-2" : ""
              }`}
              value={inputs[index] || ""}
              onChange={(e) => onInputChange(index, e.target.value)}
              data-testid={`input-grounding-${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Progress Steps */}
      <div className="flex justify-center mb-6">
        <div className="flex space-x-2">
          {Array.from({ length: totalSteps }, (_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index < currentStep ? "bg-sage" : "bg-gray-300"
              }`}
              data-testid={`progress-dot-${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Action Button */}
      <div className="text-center">
        <Button
          onClick={onNext}
          disabled={!canProceed}
          className="bg-sage text-white hover:bg-sage/90 disabled:opacity-50"
          data-testid="button-grounding-next"
        >
          {currentStep === totalSteps ? "Complete" : "Next Step"}
        </Button>
      </div>
    </>
  );
}
