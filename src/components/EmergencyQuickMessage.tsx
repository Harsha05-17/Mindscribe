import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { AlertCircle, X } from "lucide-react";

interface EmergencyQuickMessageProps {
  onSend?: (message: string) => void;
}

const EmergencyQuickMessage: React.FC<EmergencyQuickMessageProps> = ({
  onSend = () => {},
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);

  const quickMessages = [
    "I need help",
    "I'm not feeling well",
    "Emergency assistance needed",
    "Call my emergency contact",
    "I need water",
    "I need a break",
  ];

  const handleSend = (message: string) => {
    setSelectedMessage(message);
    onSend(message);

    // Reset after 3 seconds
    setTimeout(() => {
      setSelectedMessage(null);
    }, 3000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isExpanded ? (
        <motion.button
          className="bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-[0_0_15px_rgba(239,68,68,0.5)] flex items-center justify-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsExpanded(true)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <AlertCircle className="w-6 h-6" />
        </motion.button>
      ) : (
        <motion.div
          className="bg-slate-900/90 backdrop-blur-md border border-red-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(239,68,68,0.25)] p-4 w-72"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-bold flex items-center">
              <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
              Quick Messages
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50"
              onClick={() => setIsExpanded(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {quickMessages.map((message, index) => (
              <Button
                key={index}
                variant="outline"
                className={`text-sm border-slate-700 ${selectedMessage === message ? "bg-red-900/50 border-red-500/50 text-red-200" : "text-slate-300 hover:bg-slate-800 hover:text-slate-200 hover:border-red-500/30"}`}
                onClick={() => handleSend(message)}
              >
                {message}
              </Button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default EmergencyQuickMessage;
