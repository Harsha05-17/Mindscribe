import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipBack,
  SkipForward,
} from "lucide-react";

interface TextToSpeechProps {
  text: string;
}

const TextToSpeech: React.FC<TextToSpeechProps> = ({ text = "" }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState(80);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [availableVoices, setAvailableVoices] = useState<
    SpeechSynthesisVoice[]
  >([]);
  const [currentUtterance, setCurrentUtterance] =
    useState<SpeechSynthesisUtterance | null>(null);

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      // Get available voices
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
        // Set default voice (preferably a female voice)
        const defaultVoice =
          voices.find((voice) => voice.name.includes("Female")) || voices[0];
        setVoice(defaultVoice);
      };

      // Chrome loads voices asynchronously
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }

      loadVoices();

      // Cleanup
      return () => {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
        }
      };
    }
  }, []);

  const speak = () => {
    if (typeof window !== "undefined" && window.speechSynthesis && text) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      // Set properties
      if (voice) utterance.voice = voice;
      utterance.volume = volume / 100;
      utterance.rate = rate;
      utterance.pitch = pitch;

      // Event handlers
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onpause = () => setIsPaused(true);
      utterance.onresume = () => setIsPaused(false);

      setCurrentUtterance(utterance);
      window.speechSynthesis.speak(utterance);
    }
  };

  const pause = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const resume = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const stop = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if (currentUtterance) {
      currentUtterance.volume = newVolume / 100;
    }
  };

  const handleRateChange = (value: number[]) => {
    setRate(value[0]);
    // Rate changes will apply to the next utterance
  };

  const handlePitchChange = (value: number[]) => {
    setPitch(value[0]);
    // Pitch changes will apply to the next utterance
  };

  const skipForward = () => {
    stop();
    // In a real app, you might want to skip to the next sentence or paragraph
    // For now, we'll just restart
    setTimeout(speak, 100);
  };

  const skipBackward = () => {
    stop();
    // In a real app, you might want to skip to the previous sentence or paragraph
    // For now, we'll just restart
    setTimeout(speak, 100);
  };

  return (
    <div className="w-full bg-slate-800/50 rounded-lg border border-slate-700/50 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-slate-300 font-medium">Text-to-Speech</h4>
        <div className="flex items-center space-x-2">
          {volume === 0 ? (
            <VolumeX className="h-4 w-4 text-slate-400" />
          ) : (
            <Volume2 className="h-4 w-4 text-slate-400" />
          )}
          <Slider
            value={[volume]}
            min={0}
            max={100}
            step={1}
            className="w-24"
            onValueChange={handleVolumeChange}
          />
        </div>
      </div>

      <div className="flex justify-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-purple-400 hover:bg-slate-700/50"
          onClick={skipBackward}
          disabled={!text}
        >
          <SkipBack className="h-4 w-4" />
        </Button>

        {isSpeaking && !isPaused ? (
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 text-purple-400 border-purple-500/50 hover:bg-purple-900/30 hover:text-purple-300"
            onClick={pause}
          >
            <Pause className="h-4 w-4" />
          </Button>
        ) : isSpeaking && isPaused ? (
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 text-purple-400 border-purple-500/50 hover:bg-purple-900/30 hover:text-purple-300"
            onClick={resume}
          >
            <Play className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 text-purple-400 border-purple-500/50 hover:bg-purple-900/30 hover:text-purple-300"
            onClick={speak}
            disabled={!text}
          >
            <Play className="h-4 w-4" />
          </Button>
        )}

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-400 hover:text-purple-400 hover:bg-slate-700/50"
          onClick={skipForward}
          disabled={!text}
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Speed</span>
            <span>{rate.toFixed(1)}x</span>
          </div>
          <Slider
            value={[rate]}
            min={0.5}
            max={2}
            step={0.1}
            onValueChange={handleRateChange}
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Pitch</span>
            <span>{pitch.toFixed(1)}</span>
          </div>
          <Slider
            value={[pitch]}
            min={0.5}
            max={2}
            step={0.1}
            onValueChange={handlePitchChange}
          />
        </div>
      </div>
    </div>
  );
};

export default TextToSpeech;
