import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { AlertTriangle } from "lucide-react";

interface FallbackProcessorProps {
  onRetry: () => void;
}

const FallbackProcessor: React.FC<FallbackProcessorProps> = ({ onRetry }) => {
  return (
    <Card className="w-full max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
      <div className="p-6">
        <div className="flex items-center justify-center flex-col text-center py-8">
          <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">
            Neural Processing Unavailable
          </h3>
          <p className="text-slate-400 mb-6 max-w-md">
            The neural processing module couldn't be initialized. This could be
            due to browser compatibility issues or network connectivity
            problems.
          </p>
          <Button
            variant="default"
            className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
            onClick={onRetry}
          >
            Retry Connection
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default FallbackProcessor;
