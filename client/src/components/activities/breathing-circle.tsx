interface BreathingCircleProps {
  isActive: boolean;
  phase: "inhale" | "hold" | "exhale";
}

export default function BreathingCircle({ isActive, phase }: BreathingCircleProps) {
  const getPhaseText = () => {
    switch (phase) {
      case "inhale":
        return "Breathe In";
      case "hold":
        return "Hold";
      case "exhale":
        return "Breathe Out";
      default:
        return "Breathe In";
    }
  };

  return (
    <div className="relative">
      <div className={`w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-matcha/20 to-powder-blue/20 border-4 border-matcha/30 flex items-center justify-center ${
        isActive ? "animate-breathe" : ""
      }`}>
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-matcha to-sage flex items-center justify-center">
          <span className="text-white font-medium" data-testid="text-breathing-phase">
            {getPhaseText()}
          </span>
        </div>
      </div>
    </div>
  );
}
