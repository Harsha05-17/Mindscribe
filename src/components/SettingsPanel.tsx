import React from "react";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Button } from "./ui/button";
import { RotateCcw, Volume2 } from "lucide-react";
import { DEFAULT_SPEECH_PREFERENCES } from "../lib/speechPreferences";
import type { SpeechPreferences } from "../lib/speechPreferences";

interface SettingsPanelProps {
  preferences: SpeechPreferences;
  onChange: (preferences: SpeechPreferences) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ preferences, onChange }) => {
  const update = (key: keyof SpeechPreferences, value: number[]) => {
    const nextValue = value[0];
    if (typeof nextValue !== "number" || !Number.isFinite(nextValue)) return;
    onChange({ ...preferences, [key]: nextValue });
  };

  return (
    <section className="w-full space-y-6" aria-labelledby="speech-settings-heading">
      <div>
        <h3 id="speech-settings-heading" className="text-xl font-bold text-white">Speech preferences</h3>
        <p className="mt-2 text-sm text-slate-400">
          Adjust the browser speech output used when you choose “Speak message”. These preferences are saved only in this browser.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="speech-rate" className="text-slate-200">Speech rate</Label>
          <output htmlFor="speech-rate" className="text-sm tabular-nums text-slate-300">{preferences.rate.toFixed(2)}×</output>
        </div>
        <Slider id="speech-rate" aria-label="Speech rate" value={[preferences.rate]} min={0.5} max={2} step={0.05} onValueChange={(value) => update("rate", value)} />
        <div className="flex justify-between text-xs text-slate-500"><span>Slower</span><span>Faster</span></div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="speech-pitch" className="text-slate-200">Speech pitch</Label>
          <output htmlFor="speech-pitch" className="text-sm tabular-nums text-slate-300">{preferences.pitch.toFixed(2)}×</output>
        </div>
        <Slider id="speech-pitch" aria-label="Speech pitch" value={[preferences.pitch]} min={0.5} max={2} step={0.05} onValueChange={(value) => update("pitch", value)} />
        <div className="flex justify-between text-xs text-slate-500"><span>Lower</span><span>Higher</span></div>
      </div>

      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4 text-sm text-slate-300">
        <div className="mb-2 flex items-center gap-2 font-medium text-white"><Volume2 className="h-4 w-4 text-purple-300" /> Browser speech output</div>
        Voice availability and pronunciation are controlled by the browser and operating system. Mindscribe does not upload the message for speech generation.
      </div>

      <Button type="button" variant="outline" className="border-slate-700 text-slate-300" onClick={() => onChange({ ...DEFAULT_SPEECH_PREFERENCES })}>
        <RotateCcw className="mr-2 h-4 w-4" /> Reset speech preferences
      </Button>
    </section>
  );
};

export default SettingsPanel;
