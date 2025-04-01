import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import NeonLoadingIndicator from "./NeonLoadingIndicator";
import { Brain, Pause, Play, Save, Trash2 } from "lucide-react";
import TextToSpeech from "./TextToSpeech";

interface LiveThoughtStreamProps {
  onSave?: (text: string) => void;
  initialText?: string;
}

const LiveThoughtStream: React.FC<LiveThoughtStreamProps> = ({
  onSave = () => {},
  initialText = "",
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [generatedText, setGeneratedText] = useState(initialText);
  const [showTextToSpeech, setShowTextToSpeech] = useState(false);

  // Simulated AI text generation with more advanced thought patterns
  const simulateTextGeneration = () => {
    const thoughts = [
      "Neural interface activated. Beginning thought capture sequence.",
      "Analyzing brainwave patterns. Alpha waves detected at 8-12 Hz frequency range.",
      "Detecting increased activity in prefrontal cortex, suggesting analytical thinking.",
      "Converting neural signals to semantic representations through deep learning model.",
      "Thought patterns indicate complex problem-solving activity with creative undertones.",
      "Emotional valence analysis suggests positive sentiment with moderate intensity.",
      "Spatial-temporal processing regions show activation, indicating visualization.",
      "Language centers engaged. Converting abstract concepts to linguistic structures.",
      "Memory retrieval patterns detected, correlating with episodic and semantic recall.",
      "Thought stream stabilizing. Continuous monitoring of neural activity in progress.",
    ];

    let currentIndex = 0;
    setIsProcessing(true);
    setIsPaused(false);

    if (initialText) {
      setGeneratedText(initialText);
    } else {
      setGeneratedText("");
    }

    const interval = setInterval(() => {
      if (isPaused) return;

      if (currentIndex < thoughts.length) {
        setGeneratedText((prev) => {
          const words = thoughts[currentIndex].split(" ");
          const nextWordIndex =
            prev.split(" ").length - initialText.split(" ").length;

          if (nextWordIndex >= words.length) {
            currentIndex++;
            return (
              prev + "\n\n" + (currentIndex < thoughts.length ? words[0] : "")
            );
          } else {
            return (
              prev +
              (prev.length > 0 && nextWordIndex === 0 ? " " : "") +
              words[nextWordIndex]
            );
          }
        });
      } else {
        clearInterval(interval);
        setIsProcessing(false);
      }
    }, 200);

    return () => clearInterval(interval);
  };

  const handleStartWriting = () => {
    simulateTextGeneration();
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  const handleStopWriting = () => {
    setIsProcessing(false);
    setIsPaused(false);
  };

  const handleSave = () => {
    onSave(generatedText);
    setShowTextToSpeech(true);
  };

  const handleDiscard = () => {
    setGeneratedText("");
    setIsProcessing(false);
    setIsPaused(false);
    setShowTextToSpeech(false);
  };

  // Neural activity visualization
  const NeuralActivityVisualization = () => {
    return (
      <div className="absolute top-4 right-4 flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="w-1 h-8 bg-purple-500 rounded-full"
            animate={{
              height: [8, 16, 24, 16, 8],
              opacity: [0.3, 0.8, 1, 0.8, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="w-full max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <Brain className="w-5 h-5 text-purple-400 mr-2" />
            Live Thought Stream
          </h3>
          <div className="flex space-x-2">
            {isProcessing ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-purple-500/50 text-purple-400 hover:bg-purple-950 hover:text-purple-300 shadow-[0_0_10px_rgba(149,76,233,0.25)]"
                  onClick={handlePauseResume}
                >
                  {isPaused ? (
                    <>
                      <Play className="h-4 w-4 mr-2" /> Resume
                    </>
                  ) : (
                    <>
                      <Pause className="h-4 w-4 mr-2" /> Pause
                    </>
                  )}
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                  onClick={handleStopWriting}
                >
                  Stop Writing
                </Button>
              </>
            ) : generatedText ? (
              <>
                <Button
                  variant="default"
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                  onClick={handleSave}
                >
                  <Save className="h-4 w-4 mr-2" /> Save Thought
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-slate-300 hover:bg-slate-800"
                  onClick={handleDiscard}
                >
                  <Trash2 className="h-4 w-4 mr-2" /> Discard
                </Button>
              </>
            ) : (
              <Button
                variant="default"
                size="sm"
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                onClick={handleStartWriting}
              >
                <Brain className="h-4 w-4 mr-2" /> Start Thought Capture
              </Button>
            )}
          </div>
        </div>

        <div className="relative min-h-[300px] bg-slate-950/50 rounded-lg border border-slate-700/50 p-4">
          {isProcessing && <NeuralActivityVisualization />}
          {isProcessing && !isPaused && (
            <div className="absolute top-4 left-4">
              <NeonLoadingIndicator />
            </div>
          )}

          <div className="text-slate-300 whitespace-pre-wrap pt-12">
            <AnimatePresence mode="popLayout">
              {generatedText.split(" ").map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.05, 2),
                  }}
                  className="inline-block mr-1"
                >
                  {word}{" "}
                </motion.span>
              ))}
              {isProcessing && !isPaused && (
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-purple-500 ml-1"
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {showTextToSpeech && generatedText && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 overflow-hidden"
            >
              <TextToSpeech text={generatedText} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
};

export default LiveThoughtStream;
