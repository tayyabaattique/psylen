import { forwardRef } from "react";

interface DrawingCanvasProps {
  tool: string;
  color: string;
  className?: string;
  style?: React.CSSProperties;
}

const DrawingCanvas = forwardRef<HTMLCanvasElement, DrawingCanvasProps>(
  ({ tool, color, className, style, ...props }, ref) => {
    return (
      <canvas
        ref={ref}
        className={`cursor-crosshair ${className}`}
        style={style}
        {...props}
      />
    );
  }
);

DrawingCanvas.displayName = "DrawingCanvas";

export default DrawingCanvas;
