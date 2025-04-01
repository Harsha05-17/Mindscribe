import React, { useState } from "react";
import { motion } from "framer-motion";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { Sparkles, Zap, Volume2, BrainCircuit, RefreshCw } from "lucide-react";

const SettingsPanel = () => {
  const [settings, setSettings] = useState({
    enableAnimations: true,
    enableSoundEffects: false,
    thoughtProcessingSpeed: 50,
    interfaceTheme: "cyberpunk",
    neuralSensitivity: 75,
  });

  const handleToggleChange = (
    key: "enableAnimations" | "enableSoundEffects",
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSliderChange = (
    key: "thoughtProcessingSpeed" | "neuralSensitivity",
    value: number[],
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value[0],
    }));
  };

  const handleSelectChange = (value: string) => {
    setSettings((prev) => ({
      ...prev,
      interfaceTheme: value,
    }));
  };

  const handleResetSettings = () => {
    setSettings({
      enableAnimations: true,
      enableSoundEffects: false,
      thoughtProcessingSpeed: 50,
      interfaceTheme: "cyberpunk",
      neuralSensitivity: 75,
    });
  };

  return (
    <div className="w-full">
      <h3 className="text-xl font-bold text-white mb-6">Settings</h3>

      <div className="space-y-8">
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <Label htmlFor="animations" className="text-slate-200">
                Enable Animations
              </Label>
            </div>
            <Switch
              id="animations"
              checked={settings.enableAnimations}
              onCheckedChange={() => handleToggleChange("enableAnimations")}
              className="data-[state=checked]:bg-purple-600"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-purple-400" />
              <Label htmlFor="sound" className="text-slate-200">
                Enable Sound Effects
              </Label>
            </div>
            <Switch
              id="sound"
              checked={settings.enableSoundEffects}
              onCheckedChange={() => handleToggleChange("enableSoundEffects")}
              className="data-[state=checked]:bg-purple-600"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-purple-400" />
              <Label htmlFor="speed" className="text-slate-200">
                Thought Processing Speed
              </Label>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xs text-slate-400">Slow</span>
              <Slider
                id="speed"
                value={[settings.thoughtProcessingSpeed]}
                min={0}
                max={100}
                step={1}
                onValueChange={(value) =>
                  handleSliderChange("thoughtProcessingSpeed", value)
                }
                className="flex-1"
              />
              <span className="text-xs text-slate-400">Fast</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <BrainCircuit className="w-5 h-5 text-purple-400" />
              <Label htmlFor="sensitivity" className="text-slate-200">
                Neural Sensitivity
              </Label>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xs text-slate-400">Low</span>
              <Slider
                id="sensitivity"
                value={[settings.neuralSensitivity]}
                min={0}
                max={100}
                step={1}
                onValueChange={(value) =>
                  handleSliderChange("neuralSensitivity", value)
                }
                className="flex-1"
              />
              <span className="text-xs text-slate-400">High</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="theme" className="text-slate-200">
              Interface Theme
            </Label>
            <Select
              value={settings.interfaceTheme}
              onValueChange={handleSelectChange}
            >
              <SelectTrigger
                id="theme"
                className="w-full bg-slate-800 border-slate-700 text-slate-200"
              >
                <SelectValue placeholder="Select theme" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700 text-slate-200">
                <SelectItem value="cyberpunk">Cyberpunk Neon</SelectItem>
                <SelectItem value="midnight">Midnight Blue</SelectItem>
                <SelectItem value="matrix">Matrix Green</SelectItem>
                <SelectItem value="synthwave">Synthwave</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        <div className="pt-4 border-t border-slate-700/50">
          <Button
            variant="outline"
            className="w-full border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-slate-300"
            onClick={handleResetSettings}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
