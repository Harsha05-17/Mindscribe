import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { Brain, TrendingUp, Activity } from "lucide-react";

interface ThoughtGraphProps {
  data?: {
    emotions: { label: string; value: number }[];
    complexity: number[];
    focus: number[];
  };
}

const ThoughtGraph: React.FC<ThoughtGraphProps> = ({
  data = {
    emotions: [
      { label: "Calm", value: 70 },
      { label: "Focus", value: 85 },
      { label: "Creative", value: 60 },
      { label: "Analytical", value: 90 },
      { label: "Stress", value: 30 },
    ],
    complexity: [30, 45, 60, 75, 85, 70, 65],
    focus: [60, 65, 80, 90, 85, 75, 70],
  },
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draw the graph
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.1)";
    ctx.lineWidth = 1;

    // Vertical grid lines
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }

    // Horizontal grid lines
    for (let i = 0; i < canvas.height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw complexity line
    const drawLine = (
      data: number[],
      color: string,
      shadowColor: string,
      yOffset: number = 0,
    ) => {
      const step = canvas.width / (data.length - 1);
      const maxValue = 100;
      const heightRatio = (canvas.height - 40) / maxValue;

      ctx.beginPath();
      ctx.moveTo(0, canvas.height - data[0] * heightRatio - yOffset);

      for (let i = 1; i < data.length; i++) {
        ctx.lineTo(i * step, canvas.height - data[i] * heightRatio - yOffset);
      }

      // Line style
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.shadowColor = shadowColor;
      ctx.shadowBlur = 10;
      ctx.stroke();

      // Fill area under the line
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      ctx.fillStyle = `${color}20`; // 20% opacity
      ctx.fill();

      // Reset shadow
      ctx.shadowBlur = 0;
    };

    // Draw complexity line (purple)
    drawLine(data.complexity, "#9333ea", "rgba(147, 51, 234, 0.5)");

    // Draw focus line (cyan)
    drawLine(data.focus, "#06b6d4", "rgba(6, 182, 212, 0.5)", 10);

    // Draw emotion bars
    const drawEmotionBars = () => {
      const barWidth = canvas.width / (data.emotions.length * 2);
      const maxValue = 100;
      const heightRatio = canvas.height / 3 / maxValue;

      data.emotions.forEach((emotion, index) => {
        const x = index * barWidth * 2 + barWidth / 2;
        const height = emotion.value * heightRatio;
        const y = canvas.height - height - 10;

        // Gradient for bar
        const gradient = ctx.createLinearGradient(x, y, x, canvas.height);
        gradient.addColorStop(0, "rgba(147, 51, 234, 0.8)");
        gradient.addColorStop(1, "rgba(6, 182, 212, 0.4)");

        // Draw bar
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, height, [5, 5, 0, 0]);
        ctx.fill();

        // Draw label
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(emotion.label, x + barWidth / 2, canvas.height - 2);
      });
    };

    drawEmotionBars();
  }, [data]);

  return (
    <Card className="w-full bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-white flex items-center">
            <Brain className="w-5 h-5 text-purple-400 mr-2" />
            Thought Patterns
          </h3>
          <div className="flex space-x-4 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-purple-500 mr-1"></div>
              <span className="text-slate-300">Complexity</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-cyan-500 mr-1"></div>
              <span className="text-slate-300">Focus</span>
            </div>
          </div>
        </div>

        <div className="relative h-[200px] w-full">
          <canvas
            ref={canvasRef}
            className="w-full h-full"
            style={{ display: "block" }}
          />

          {/* Animated dots for graph points */}
          <div className="absolute inset-0 pointer-events-none">
            {data.complexity.map((value, index) => {
              const step = 100 / (data.complexity.length - 1);
              const x = `${index * step}%`;
              const y = `${100 - value}%`;
              return (
                <motion.div
                  key={`complexity-${index}`}
                  className="absolute w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_5px_rgba(147,51,234,0.8)]"
                  style={{ left: x, top: y }}
                  initial={{ scale: 0 }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              );
            })}

            {data.focus.map((value, index) => {
              const step = 100 / (data.focus.length - 1);
              const x = `${index * step}%`;
              const y = `${100 - value + 5}%`; // +5% offset
              return (
                <motion.div
                  key={`focus-${index}`}
                  className="absolute w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,0.8)]"
                  style={{ left: x, top: y }}
                  initial={{ scale: 0 }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2 + 0.1,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ThoughtGraph;
