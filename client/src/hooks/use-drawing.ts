import { useRef, useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function useDrawing() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState("pencil");
  const [currentColor, setCurrentColor] = useState("#000000");
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Save drawing mutation
  const saveDrawingMutation = useMutation({
    mutationFn: async (data: { title?: string; imageData: string }) => {
      const response = await apiRequest("POST", "/api/drawings", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Drawing saved!",
        description: "Your artwork has been saved successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/drawings"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save drawing. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Set initial canvas properties
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = currentTool === "pencil" ? 2 : currentTool === "brush" ? 5 : 10;

    const startDrawing = (e: MouseEvent | TouchEvent) => {
      setIsDrawing(true);
      const point = getEventPoint(e, canvas);
      setLastPoint(point);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing || !lastPoint) return;

      const currentPoint = getEventPoint(e, canvas);
      
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(currentPoint.x, currentPoint.y);
      
      if (currentTool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = currentColor;
      }
      
      ctx.stroke();
      setLastPoint(currentPoint);
    };

    const stopDrawing = () => {
      setIsDrawing(false);
      setLastPoint(null);
    };

    const getEventPoint = (e: MouseEvent | TouchEvent, canvas: HTMLCanvasElement) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e instanceof MouseEvent ? e.clientX : e.touches[0].clientX;
      const clientY = e instanceof MouseEvent ? e.clientY : e.touches[0].clientY;
      
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    // Mouse events
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);

    // Touch events
    canvas.addEventListener("touchstart", startDrawing);
    canvas.addEventListener("touchmove", draw);
    canvas.addEventListener("touchend", stopDrawing);

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseout", stopDrawing);
      canvas.removeEventListener("touchstart", startDrawing);
      canvas.removeEventListener("touchmove", draw);
      canvas.removeEventListener("touchend", stopDrawing);
    };
  }, [isDrawing, currentTool, currentColor, lastPoint]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const imageData = canvas.toDataURL("image/png");
    const title = `Doodle ${new Date().toLocaleDateString()}`;
    
    saveDrawingMutation.mutate({ title, imageData });
  };

  return {
    canvasRef,
    currentTool,
    setCurrentTool,
    currentColor,
    setCurrentColor,
    clearCanvas,
    saveDrawing,
    isLoading: saveDrawingMutation.isPending
  };
}
