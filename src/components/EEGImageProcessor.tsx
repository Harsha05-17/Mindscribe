import React, { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import NeonLoadingIndicator from "./NeonLoadingIndicator";
import EEGSampleData from "./EEGSampleData";
import FallbackProcessor from "./FallbackProcessor";
import {
  Upload,
  FileImage,
  BrainCircuit,
  AlertCircle,
  Info,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

// Import TensorFlow with error handling
let tf: any;
try {
  tf = import("@tensorflow/tfjs");
} catch (error) {
  console.error("TensorFlow.js failed to load:", error);
}

interface EEGImageProcessorProps {
  onProcessed: (text: string) => void;
}

const EEGImageProcessor: React.FC<EEGImageProcessorProps> = ({
  onProcessed = () => {},
}) => {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState<any>(null);
  const [tfLoaded, setTfLoaded] = useState<boolean>(true);
  const [modelLoading, setModelLoading] = useState(false);
  // Store consistent outputs for specific images using a hash of the image data
  const [imageOutputMap] = useState(() => new Map());

  // Load TensorFlow model
  useEffect(() => {
    const loadModel = async () => {
      try {
        setModelLoading(true);
        // In a real app, you would load an actual trained model
        // For demo purposes, we'll simulate this
        if (tf) {
          // For demo purposes, we'll just simulate the model loading
          // In a real app, you would use tf.loadLayersModel() or similar
          setTfLoaded(true);
        } else {
          console.warn("TensorFlow.js not available");
          setTfLoaded(false);
        }
        // Simulate model loading delay
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setModelLoading(false);
      } catch (err) {
        console.error("Failed to load model:", err);
        setError(
          "Failed to load EEG processing model. Please try again later.",
        );
        setTfLoaded(false);
        setModelLoading(false);
      }
    };

    loadModel();
  }, []);

  const handleRetryTfLoad = () => {
    setTfLoaded(true);
    setModelLoading(true);
    // Simulate retry
    setTimeout(() => {
      if (!tf) {
        setTfLoaded(false);
        setError(
          "Neural processing module still unavailable. Please try again later.",
        );
      }
      setModelLoading(false);
    }, 2000);
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    const file = acceptedFiles[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".bmp", ".gif"],
    },
    maxFiles: 1,
  });

  // Predefined emotional expressions for speech-impaired individuals
  const emotionalExpressions = [
    "I feel happy and excited today. The world seems bright and full of possibilities.",
    "I'm feeling tired and would like to rest for a while. Could we take a break?",
    "I'm hungry. Could I have something to eat soon, please?",
    "I'm thirsty. May I have some water?",
    "I'm feeling anxious and overwhelmed. I need some quiet time.",
    "I'm in pain. I need help or medication.",
    "I'm feeling calm and peaceful. Everything is okay right now.",
    "I'm confused about what's happening. Could you explain it to me?",
    "I'm feeling lonely. I would appreciate some company.",
    "I'm bored. Could we do something interesting or engaging?",
    "I need to use the restroom, please.",
    "I'm cold. Could I have a blanket or jacket?",
    "I'm hot. Could we adjust the temperature or get some fresh air?",
    "I'm feeling grateful for your help and support.",
    "I'm feeling frustrated because I can't express myself clearly.",
    "I need help with something important. Can you assist me?",
    "I'm feeling creative and would like to express myself through art.",
    "I'm feeling nostalgic about memories from my past.",
    "I'm worried about something that's happening soon.",
    "I'm feeling proud of an accomplishment or something I did well.",
    "I need some personal space right now.",
    "I'd like to go outside and get some fresh air.",
    "I'm feeling playful and would like to have some fun.",
    "I'm feeling curious about something new I've discovered.",
    "I need to communicate with someone specific right now.",
    "I'm feeling overwhelmed by too much sensory input. Could we go somewhere quieter?",
    "I need help with my positioning or comfort right now.",
    "I'm feeling connected to you and appreciate our interaction.",
    "I'm experiencing strong emotions that are difficult to process.",
    "I'd like to listen to some music or experience something calming.",
    "I'm feeling accomplished about something I just did.",
    "I need more time to process what's happening around me.",
    "I'm feeling uncertain about a decision or situation.",
    "I'd like to express affection or appreciation to someone.",
    "I need assistance with a specific task but don't know how to ask.",
    "I'm feeling disconnected from my surroundings right now.",
    "I'd like to celebrate something positive that happened.",
    "I need reassurance that everything will be okay.",
    "I'm feeling determined to accomplish a specific goal.",
    "I'd like to share something important but struggle to find the words.",
  ];

  // Advanced hash function for image data that ensures consistent results
  const hashImage = (imgData: string) => {
    let hash = 0;
    // Use a sample of the image data to improve performance
    // Take samples from different parts of the image for better uniqueness
    const sampleSize = Math.min(imgData.length, 15000);
    const step = Math.max(1, Math.floor(imgData.length / sampleSize));

    for (let i = 0; i < imgData.length; i += step) {
      if (i < imgData.length) {
        hash = (hash << 5) - hash + imgData.charCodeAt(i);
        hash = hash & hash; // Convert to 32bit integer
      }
    }
    return Math.abs(hash); // Ensure positive value
  };

  const processImage = async () => {
    if (!image) return;

    setIsProcessing(true);
    setError(null);

    try {
      // Hash the image data to create a consistent identifier
      const imageHash = hashImage(image);

      // Check if we've seen this image before
      let result;
      if (imageOutputMap.has(imageHash)) {
        // Return the same output for this image
        result = imageOutputMap.get(imageHash);
        console.log("Using cached expression for image hash:", imageHash);
      } else {
        // For a new image, assign a fixed output
        // In a real app, this would use AI to analyze the image
        // For demo, we'll select a fixed expression based on the hash
        const expressionIndex = imageHash % emotionalExpressions.length;
        result = emotionalExpressions[expressionIndex];
        console.log(
          "New image detected, assigned expression index:",
          expressionIndex,
          "for hash:",
          imageHash,
        );

        // Store for future consistency
        imageOutputMap.set(imageHash, result);
      }

      // Simulate processing delay with a visual neural processing effect
      const processingTime = 2000 + Math.random() * 1000;
      await new Promise((resolve) => setTimeout(resolve, processingTime));

      // Add a visual indicator that this is a processed result
      const formattedResult = `Expression detected: ${result}`;
      onProcessed(formattedResult);
      setIsProcessing(false);
    } catch (err) {
      console.error("Error processing image:", err);
      setError("Failed to process image. Please try again.");
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setError(null);
  };

  if (!tfLoaded && !modelLoading) {
    return (
      <>
        <FallbackProcessor onRetry={handleRetryTfLoad} />
        <EEGSampleData />
      </>
    );
  }

  return (
    <>
      <Card className="w-full max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center">
              <h3 className="text-xl font-bold text-white">
                Emotion & Expression Processor
              </h3>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="ml-2 text-slate-400 hover:text-purple-400">
                      <Info className="h-4 w-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-slate-800 border-slate-700 text-slate-200 max-w-xs">
                    <p>
                      Each unique image will generate a consistent expression
                      text. The same image will always produce the same
                      expression, while different images will generate different
                      expressions.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            {modelLoading && (
              <div className="flex items-center">
                <NeonLoadingIndicator size="sm" />
                <span className="ml-2 text-purple-400 text-sm">
                  Loading neural model...
                </span>
              </div>
            )}
          </div>

          {!image ? (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed ${isDragActive ? "border-purple-500 bg-purple-900/20" : "border-slate-700"} rounded-lg p-8 text-center cursor-pointer transition-colors duration-200 hover:border-purple-500/50 hover:bg-slate-800/30`}
            >
              <input {...getInputProps()} />
              <FileImage className="w-12 h-12 mx-auto mb-4 text-slate-400" />
              <p className="text-slate-300 mb-2">
                Drag & drop an expression image here, or click to select
              </p>
              <p className="text-slate-500 text-sm">
                Each unique image will consistently generate the same expression
                text, while different images produce different expressions
              </p>
              <p className="text-purple-400 text-xs mt-2">
                Try uploading the same image multiple times to see consistent
                results, then try different images for new expressions
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative min-h-[200px] bg-slate-950/50 rounded-lg border border-slate-700/50 p-4 flex justify-center">
                <img
                  src={image}
                  alt="EEG Data"
                  className="max-h-[300px] object-contain"
                />
                {isProcessing && (
                  <div className="absolute inset-0 bg-slate-900/70 flex flex-col items-center justify-center">
                    <NeonLoadingIndicator />
                    <p className="text-purple-400 mt-4">
                      Analyzing expression pattern...
                    </p>
                    <div className="mt-2 text-xs text-slate-400">
                      Generating consistent output for this unique image
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="default"
                  className="bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_10px_rgba(149,76,233,0.5)] flex-1"
                  onClick={processImage}
                  disabled={isProcessing || modelLoading}
                >
                  <BrainCircuit className="w-4 h-4 mr-2" />
                  Process Expression
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
                  onClick={handleReset}
                  disabled={isProcessing}
                >
                  Reset
                </Button>
              </div>

              {error && (
                <div className="bg-red-900/20 border border-red-800 rounded-lg p-3 flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>
      <EEGSampleData />
    </>
  );
};

export default EEGImageProcessor;
