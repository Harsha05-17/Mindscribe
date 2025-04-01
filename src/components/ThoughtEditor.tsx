import React, { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import NeonLoadingIndicator from "./NeonLoadingIndicator";
import { motion } from "framer-motion";

interface ThoughtEditorProps {
  onSave?: (text: string) => void;
}

const ThoughtEditor: React.FC<ThoughtEditorProps> = ({ onSave = () => {} }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedText, setGeneratedText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  // Simulated AI text generation
  const simulateTextGeneration = () => {
    const thoughts = [
      "The neural interface activates, connecting to my consciousness.",
      "Thoughts begin to materialize into digital form, streaming through the neural network.",
      "Ideas crystallize into words, bypassing traditional input methods.",
      "The AI processes my neural patterns, translating intention into text.",
      "My mind's voice becomes visible, each thought captured in perfect clarity.",
      "The boundary between thought and expression dissolves as the system learns my patterns.",
      "Complex concepts unfold naturally, the AI anticipating connections between ideas.",
      "The cybernetic augmentation feels seamless now, an extension of my own cognition.",
    ];

    let currentIndex = 0;
    setIsProcessing(true);
    setGeneratedText("");

    const interval = setInterval(() => {
      if (currentIndex < thoughts.length) {
        setGeneratedText((prev) => {
          const words = thoughts[currentIndex].split(" ");
          const nextWordIndex = prev.split(" ").length;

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

  const handleStopWriting = () => {
    setIsProcessing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (isEditing && textAreaRef.current) {
      setGeneratedText(textAreaRef.current.value);
      setIsEditing(false);
    }
    onSave(generatedText);
  };

  const handleDiscard = () => {
    setGeneratedText("");
    setIsEditing(false);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">Thought Stream</h3>
          <div className="flex space-x-2">
            {isProcessing ? (
              <Button
                variant="destructive"
                size="sm"
                className="bg-red-600 hover:bg-red-700 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                onClick={handleStopWriting}
              >
                Stop Writing
              </Button>
            ) : generatedText ? (
              <>
                {!isEditing && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-purple-500 text-purple-400 hover:bg-purple-950 hover:text-purple-300 shadow-[0_0_10px_rgba(149,76,233,0.25)]"
                    onClick={handleEdit}
                  >
                    Edit
                  </Button>
                )}
                <Button
                  variant="default"
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                  onClick={handleSave}
                >
                  Save Note
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-slate-300 hover:bg-slate-800"
                  onClick={handleDiscard}
                >
                  Discard
                </Button>
              </>
            ) : (
              <Button
                variant="default"
                size="sm"
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                onClick={handleStartWriting}
              >
                Start Writing
              </Button>
            )}
          </div>
        </div>

        <div className="relative min-h-[300px] bg-slate-950/50 rounded-lg border border-slate-700/50 p-4">
          {isProcessing && (
            <div className="absolute top-4 right-4">
              <NeonLoadingIndicator />
            </div>
          )}

          {isEditing ? (
            <textarea
              ref={textAreaRef}
              className="w-full h-[300px] bg-transparent text-slate-300 focus:outline-none resize-none"
              defaultValue={generatedText}
            />
          ) : (
            <div className="text-slate-300 whitespace-pre-wrap">
              {generatedText.split(" ").map((word, index) => (
                <motion.span
                  key={`word-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: Math.min(index * 0.05, 2),
                  }}
                  className="inline-block mr-1"
                >
                  {word}{" "}
                </motion.span>
              ))}
              {isProcessing && (
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-purple-500 ml-1"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ThoughtEditor;
