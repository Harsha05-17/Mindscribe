import React from "react";
import { motion } from "framer-motion";

interface NeonLoadingIndicatorProps {
  size?: "sm" | "md" | "lg";
  color?: string;
}

const NeonLoadingIndicator: React.FC<NeonLoadingIndicatorProps> = ({
  size = "md",
  color = "#9333ea", // Purple-600
}) => {
  const sizeMap = {
    sm: {
      container: "w-6 h-6",
      dot: "w-1 h-1",
      shadow: "w-1.5 h-1.5",
    },
    md: {
      container: "w-8 h-8",
      dot: "w-1.5 h-1.5",
      shadow: "w-2 h-2",
    },
    lg: {
      container: "w-12 h-12",
      dot: "w-2 h-2",
      shadow: "w-3 h-3",
    },
  };

  const dotVariants = {
    animate: (i: number) => ({
      y: [0, -10, 0],
      transition: {
        y: {
          repeat: Infinity,
          duration: 1,
          delay: i * 0.2,
          ease: "easeInOut",
        },
      },
    }),
  };

  return (
    <div
      className={`relative flex items-center justify-center ${sizeMap[size].container}`}
    >
      {/* Glow effect container */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`shadow-${i}`}
            custom={i}
            variants={dotVariants}
            animate="animate"
            className={`absolute rounded-full ${sizeMap[size].shadow} mx-1`}
            style={{
              backgroundColor: "transparent",
              boxShadow: `0 0 15px 2px ${color}`,
              left: `calc(50% - ${parseInt(sizeMap[size].shadow.split("w-")[1]) / 2}rem + ${(i - 1) * 1.5}rem)`,
            }}
          />
        ))}
      </div>

      {/* Actual dots */}
      <div className="flex space-x-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            custom={i}
            variants={dotVariants}
            animate="animate"
            className={`rounded-full ${sizeMap[size].dot}`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
};

export default NeonLoadingIndicator;
