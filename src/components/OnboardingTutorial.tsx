import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Brain, BookText, Settings, ArrowRight, X } from "lucide-react";

interface OnboardingTutorialProps {
  onComplete: () => void;
  onSkip: () => void;
}

const OnboardingTutorial: React.FC<OnboardingTutorialProps> = ({
  onComplete,
  onSkip,
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Welcome to MindScribe",
      description:
        "Your AI-powered thought-to-text communication platform. Let's get you started with a quick tour.",
      icon: <Brain className="w-12 h-12 text-purple-400" />,
    },
    {
      title: "Thought-to-Text",
      description:
        "Start writing by simply clicking the 'Start Writing' button. Our AI will simulate converting your thoughts into text in real-time.",
      icon: <Brain className="w-12 h-12 text-purple-400" />,
    },
    {
      title: "Saved Notes",
      description:
        "All your generated texts are automatically saved. Access, edit, or delete them anytime from the Saved Notes section.",
      icon: <BookText className="w-12 h-12 text-purple-400" />,
    },
    {
      title: "Settings & Customization",
      description:
        "Personalize your experience by adjusting settings like animation speed, interface theme, and neural sensitivity.",
      icon: <Settings className="w-12 h-12 text-purple-400" />,
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-md z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Card className="w-full max-w-md bg-slate-900/90 border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50"
            onClick={onSkip}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-purple-500/20 blur-lg" />
              <div className="relative bg-slate-800 p-4 rounded-full border border-purple-500/30">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
                    transition={{ duration: 0.5 }}
                  >
                    {steps[currentStep].icon}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <h3 className="text-xl font-bold text-white mb-2">
                {steps[currentStep].title}
              </h3>
              <p className="text-slate-400 mb-6">
                {steps[currentStep].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between">
            <div className="flex space-x-1">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${index === currentStep ? "bg-purple-500" : "bg-slate-700"}`}
                />
              ))}
            </div>

            <div className="flex space-x-2">
              <Button
                variant="ghost"
                className="text-slate-400 hover:text-slate-300 hover:bg-slate-800"
                onClick={onSkip}
              >
                Skip
              </Button>
              <Button
                variant="default"
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)]"
                onClick={handleNext}
              >
                {currentStep < steps.length - 1 ? (
                  <span className="flex items-center">
                    Next <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                ) : (
                  "Get Started"
                )}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default OnboardingTutorial;
