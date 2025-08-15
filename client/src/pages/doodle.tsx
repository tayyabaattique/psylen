import { ArrowLeft, Palette, Paintbrush, Eraser, Save, RotateCcw } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import DrawingCanvas from "@/components/activities/drawing-canvas";
import { useDrawing } from "@/hooks/use-drawing";

export default function Doodle() {
  const {
    canvasRef,
    currentTool,
    setCurrentTool,
    currentColor,
    setCurrentColor,
    clearCanvas,
    saveDrawing,
    isLoading
  } = useDrawing();

  const tools = [
    { id: "pencil", label: "Pencil", icon: Palette },
    { id: "brush", label: "Brush", icon: Paintbrush },
    { id: "eraser", label: "Eraser", icon: Eraser },
  ];

  const colors = [
    "#000000", // Black
    "#9CAF88", // Matcha
    "#C8B5DB", // Lavender  
    "#B8D4E3", // Powder Blue
    "#F7DC6F", // Yellow
    "#F1948A", // Light Red
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" data-testid="doodle-page">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-medium text-charcoal">Digital Doodle</h3>
            <Link href="/">
              <Button variant="ghost" className="text-charcoal hover:text-matcha" data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          
          {/* Drawing Tools */}
          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
            {tools.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <Button
                  key={tool.id}
                  variant={currentTool === tool.id ? "default" : "secondary"}
                  className={`${
                    currentTool === tool.id
                      ? "bg-matcha text-white"
                      : "bg-gray-200 text-charcoal hover:bg-gray-300"
                  }`}
                  onClick={() => setCurrentTool(tool.id)}
                  data-testid={`button-tool-${tool.id}`}
                >
                  <IconComponent className="mr-2 h-4 w-4" />
                  {tool.label}
                </Button>
              );
            })}
            
            {/* Color Palette */}
            <div className="flex gap-2 ml-4">
              {colors.map((color) => (
                <button
                  key={color}
                  className={`w-8 h-8 rounded-full cursor-pointer border-2 ${
                    currentColor === color ? "border-gray-600" : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setCurrentColor(color)}
                  data-testid={`button-color-${color}`}
                />
              ))}
            </div>
          </div>
          
          {/* Canvas Area */}
          <DrawingCanvas
            ref={canvasRef}
            tool={currentTool}
            color={currentColor}
            className="border-2 border-dashed border-gray-300 rounded-xl bg-white w-full"
            style={{ height: "400px" }}
            data-testid="canvas-drawing"
          />
          
          {/* Action Buttons */}
          <div className="flex justify-between mt-6">
            <Button
              variant="secondary"
              onClick={clearCanvas}
              className="bg-gray-200 text-charcoal hover:bg-gray-300"
              data-testid="button-clear"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Clear
            </Button>
            <Button
              onClick={saveDrawing}
              disabled={isLoading}
              className="bg-matcha text-white hover:bg-matcha/90"
              data-testid="button-save"
            >
              <Save className="mr-2 h-4 w-4" />
              {isLoading ? "Saving..." : "Save Doodle"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
