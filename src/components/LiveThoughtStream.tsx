import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { MessageCircle, Volume2, Save, Trash2, ShieldCheck } from "lucide-react";
import { DEFAULT_SPEECH_PREFERENCES } from "../lib/speechPreferences";
import type { SpeechPreferences } from "../lib/speechPreferences";

interface LiveThoughtStreamProps {
  onSave?: (text: string) => void;
  initialText?: string;
  speechPreferences?: SpeechPreferences;
}

const phraseGroups = [
  {
    title: "Everyday needs",
    phrases: ["I need water, please.", "I am hungry.", "I am thirsty.", "I need to use the restroom.", "I feel too hot.", "I feel too cold.", "I need to rest."],
  },
  {
    title: "Comfort and health",
    phrases: ["I am uncomfortable.", "I am in pain.", "I feel unwell.", "Please help me change position.", "Please turn down the noise.", "I need a quiet space."],
  },
  {
    title: "People and feelings",
    phrases: ["I would like some company.", "Please give me a little time.", "I feel happy.", "I feel worried.", "I want to talk to someone.", "Thank you for helping me."],
  },
  {
    title: "Urgent messages",
    phrases: ["I need help now.", "Please contact my caregiver.", "This is an emergency.", "Please stay with me."],
  },
];

const LiveThoughtStream: React.FC<LiveThoughtStreamProps> = ({
  onSave = () => {},
  initialText = "",
  speechPreferences = DEFAULT_SPEECH_PREFERENCES,
}) => {
  const [draft, setDraft] = useState(initialText);
  const [status, setStatus] = useState("");

  const addPhrase = (phrase: string) => {
    setDraft((current) => current.trim() ? `${current.trim()} ${phrase}` : phrase);
    setStatus("Phrase added to your message.");
  };

  const speak = () => {
    if (!draft.trim()) {
      setStatus("Write or select a message first.");
      return;
    }
    if (!("speechSynthesis" in window)) {
      setStatus("Speech output is not supported by this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(draft.trim());
    utterance.rate = speechPreferences.rate;
    utterance.pitch = speechPreferences.pitch;
    utterance.onstart = () => setStatus("Speaking message on this device.");
    utterance.onend = () => setStatus("Speech finished.");
    utterance.onerror = () => setStatus("Speech could not be played.");
    window.speechSynthesis.speak(utterance);
  };

  const save = () => {
    const message = draft.trim();
    if (!message) {
      setStatus("Add a message before saving.");
      return;
    }
    onSave(message);
    setStatus("Message saved to notes in this browser.");
  };

  const clear = () => {
    window.speechSynthesis?.cancel();
    setDraft("");
    setStatus("Message cleared.");
  };

  return (
    <Card className="w-full max-w-5xl mx-auto bg-slate-900/80 border border-purple-500/30 rounded-xl overflow-hidden">
      <div className="p-5 md:p-7 space-y-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-purple-500/15 p-3"><MessageCircle className="h-6 w-6 text-purple-300" /></div>
          <div>
            <h2 className="text-xl font-bold text-white">Communication board</h2>
            <p className="text-sm text-slate-400 mt-1">Build a message using quick phrases or type your own words. You stay in control of every message.</p>
          </div>
        </div>

        <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3 flex gap-2 text-sm text-emerald-100">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300" />
          <span>Privacy-first demo: your draft is processed in this browser. Speech uses your browser's built-in speech engine. No message is sent to a server or emergency contact.</span>
        </div>

        <section aria-label="Quick phrase categories" className="space-y-4">
          {phraseGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-slate-200 mb-2">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.phrases.map((phrase) => (
                  <button key={phrase} type="button" onClick={() => addPhrase(phrase)} className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-100 hover:border-purple-400 hover:bg-purple-950/50 focus:outline-none focus:ring-2 focus:ring-purple-400">
                    {phrase}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-2">
          <label htmlFor="mindscribe-message" className="block text-sm font-semibold text-slate-200">Your message</label>
          <textarea id="mindscribe-message" value={draft} onChange={(event) => setDraft(event.target.value)} rows={5} maxLength={2000} placeholder="Choose quick phrases above or type a message here…" className="w-full rounded-lg border border-slate-700 bg-slate-950 p-4 text-base leading-relaxed text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-400" />
          <div className="flex justify-between text-xs text-slate-400"><span>Review your message before sharing it.</span><span>{draft.length}/2000</span></div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Button onClick={speak} disabled={!draft.trim()} className="bg-purple-600 hover:bg-purple-700"><Volume2 className="h-4 w-4 mr-2" /> Speak message</Button>
          <Button onClick={save} disabled={!draft.trim()} variant="outline" className="border-slate-600 text-slate-100"><Save className="h-4 w-4 mr-2" /> Save to notes</Button>
          <Button onClick={clear} variant="ghost" className="text-slate-300"><Trash2 className="h-4 w-4 mr-2" /> Clear</Button>
        </div>
        <p role="status" aria-live="polite" className="min-h-5 text-sm text-purple-200">{status}</p>
        <p className="text-xs text-slate-500">This is an assistive communication prototype, not an EEG decoder or medical device. Speech availability and voice quality depend on the browser and operating system.</p>
      </div>
    </Card>
  );
};

export default LiveThoughtStream;
