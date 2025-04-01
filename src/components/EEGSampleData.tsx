import React from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Download, Info } from "lucide-react";

const EEGSampleData = () => {
  const sampleImages = [
    {
      name: "Happy Expression",
      description: "Indicates joy and contentment",
      path: "/sample-eeg.png",
    },
    {
      name: "Tired Expression",
      description: "Indicates fatigue or need for rest",
      path: "/sample-eeg.png",
    },
    {
      name: "Hungry Expression",
      description: "Indicates need for food",
      path: "/sample-eeg.png",
    },
    {
      name: "Anxious Expression",
      description: "Indicates stress or worry",
      path: "/sample-eeg.png",
    },
  ];

  return (
    <Card className="w-full max-w-4xl mx-auto mt-6 bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">
            Sample Expression Images
          </h3>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 hover:text-purple-400 hover:bg-slate-800/50"
                >
                  <Info className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="bg-slate-800 border-slate-700 text-slate-200">
                <p>Download sample expression images to test the processor</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sampleImages.map((sample, index) => (
            <div
              key={index}
              className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50 hover:border-purple-500/30 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-slate-200 font-medium">{sample.name}</h4>
                  <p className="text-slate-400 text-sm">{sample.description}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-400 hover:text-purple-400 hover:bg-slate-800/50"
                  onClick={() => window.open(sample.path, "_blank")}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default EEGSampleData;
