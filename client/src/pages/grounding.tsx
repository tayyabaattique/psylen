import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import GroundingStep from "@/components/activities/grounding-step";
import { useGrounding } from "@/hooks/use-grounding";

export default function Grounding() {
  const {
    currentStep,
    steps,
    currentInputs,
    updateInput,
    nextStep,
    isComplete,
    canProceed
  } = useGrounding();

  const currentStepData = steps[currentStep - 1];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" data-testid="grounding-page">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-medium text-charcoal">5-4-3-2-1 Grounding</h3>
            <Link href="/">
              <Button variant="ghost" className="text-charcoal hover:text-matcha" data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          
          {!isComplete ? (
            <GroundingStep
              stepData={currentStepData}
              inputs={currentInputs}
              onInputChange={updateInput}
              onNext={nextStep}
              canProceed={canProceed}
              currentStep={currentStep}
              totalSteps={steps.length}
            />
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-gradient-to-br from-sage to-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">✓</span>
              </div>
              <h4 className="text-xl font-medium text-charcoal mb-4">Exercise Complete!</h4>
              <p className="text-charcoal/70 mb-6">
                Great job! You've successfully completed the 5-4-3-2-1 grounding exercise. 
                How do you feel now?
              </p>
              <Link href="/">
                <Button className="bg-sage text-white hover:bg-sage/90" data-testid="button-finish-grounding">
                  Finish
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
