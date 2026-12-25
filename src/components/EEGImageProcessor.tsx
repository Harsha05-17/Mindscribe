import React, { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { AlertCircle, ImagePlus, Trash2 } from "lucide-react";

interface EEGImageProcessorProps {
  onProcessed: (text: string) => void;
}

/**
 * Local image preview only. This component intentionally does not infer
 * thoughts, emotions, diagnoses, or neural activity from an image.
 */
const EEGImageProcessor: React.FC<EEGImageProcessorProps> = ({ onProcessed }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a supported image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be 5 MB or smaller.");
      return;
    }
    setPreview((current) => {
      if (current) URL.revokeObjectURL(current);
      return URL.createObjectURL(file);
    });
    setFileName(file.name);
  };

  const clear = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setFileName("");
    setError("");
  };

  return (
    <Card className="w-full max-w-4xl mx-auto bg-slate-900/80 border border-purple-500/30 rounded-xl p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2"><ImagePlus className="h-5 w-5 text-purple-300" /> Image preview (local only)</h2>
        <p className="text-sm text-slate-400 mt-2">Select an image to preview it in this browser. This prototype does not decode EEG signals or infer a person's thoughts or emotions from images.</p>
      </div>
      <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3 flex gap-2 text-sm text-amber-100">
        <AlertCircle className="h-5 w-5 shrink-0 text-amber-300" />
        <span>EEG interpretation requires validated signal data, suitable hardware, a documented model, and rigorous evaluation. No such inference is performed here.</span>
      </div>
      <label className="block rounded-lg border-2 border-dashed border-slate-700 p-6 text-center cursor-pointer hover:border-purple-400 focus-within:ring-2 focus-within:ring-purple-400">
        <ImagePlus className="h-8 w-8 mx-auto text-purple-300 mb-2" />
        <span className="block text-white font-medium">Choose an image</span>
        <span className="block text-xs text-slate-400 mt-1">PNG, JPG, GIF or other browser-supported image · up to 5 MB</span>
        <input className="sr-only" type="file" accept="image/*" onChange={handleFile} aria-label="Choose image for local preview" />
      </label>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      {preview && (
        <div className="space-y-3">
          <p className="text-sm text-slate-300">{fileName}</p>
          <img src={preview} alt="User-selected local preview" className="max-h-80 max-w-full mx-auto rounded-lg object-contain" />
          <Button variant="outline" onClick={clear} className="border-slate-600 text-slate-100"><Trash2 className="h-4 w-4 mr-2" /> Clear preview</Button>
        </div>
      )}
      <p className="text-xs text-slate-500">The image is previewed using a temporary browser object URL. It is not uploaded by this component.</p>
    </Card>
  );
};

export default EEGImageProcessor;
