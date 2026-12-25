import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import LiveThoughtStream from "./LiveThoughtStream";
import SavedNotes from "./SavedNotes";
import SettingsPanel from "./SettingsPanel";
import EEGImageProcessor from "./EEGImageProcessor";
import { Note } from "./Dashboard";
import { MessageCircle, Image as ImageIcon, BookText, Settings } from "lucide-react";

const STORAGE_KEY = "mindscribe_notes_v1";

const loadNotes = (): Note[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (note): note is { id: string; content: string; createdAt: string } =>
          note !== null &&
          typeof note === "object" &&
          typeof note.id === "string" &&
          typeof note.content === "string" &&
          typeof note.createdAt === "string",
      )
      .map((note) => ({ ...note, createdAt: new Date(note.createdAt) }))
      .filter((note) => !Number.isNaN(note.createdAt.getTime()));
  } catch {
    return [];
  }
};

const EnhancedDashboard = () => {
  const [notes, setNotes] = useState<Note[]>(loadNotes);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // The application remains usable for the current session if storage is unavailable.
    }
  }, [notes]);

  const handleSaveNote = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;

    const newNote: Note = {
      id: typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Date.now().toString(),
      content: trimmed,
      createdAt: new Date(),
    };
    setNotes((previous) => [newNote, ...previous]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((previous) => previous.filter((note) => note.id !== id));
  };

  const handleUpdateNote = (id: string, content: string) => {
    setNotes((previous) =>
      previous.map((note) => (note.id === id ? { ...note, content } : note)),
    );
  };

  const handleClearNotes = () => setNotes([]);

  return (
    <div className="min-h-screen bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black text-white p-4 md:p-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <motion.h1
              className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Mindscribe
            </motion.h1>
            <motion.p
              className="text-slate-400 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Accessible Communication Prototype
            </motion.p>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            Notes are stored in this browser only. They are not encrypted or synced.
          </p>
        </header>

        <Tabs defaultValue="write" className="w-full">
          <TabsList className="grid grid-cols-4 max-w-3xl mx-auto mb-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
            <TabsTrigger value="write" className="py-3 data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300">
              <MessageCircle className="w-5 h-5 mr-2" />
              <span>Communicate</span>
            </TabsTrigger>
            <TabsTrigger value="image" className="py-3 data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300">
              <ImageIcon className="w-5 h-5 mr-2" />
              <span>Image Preview</span>
            </TabsTrigger>
            <TabsTrigger value="saved" className="py-3 data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300">
              <BookText className="w-5 h-5 mr-2" />
              <span>Saved Notes</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="py-3 data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300">
              <Settings className="w-5 h-5 mr-2" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TabsContent value="write" className="mt-0">
              <LiveThoughtStream onSave={handleSaveNote} />
            </TabsContent>

            <TabsContent value="image" className="mt-0">
              <EEGImageProcessor onProcessed={handleSaveNote} />
            </TabsContent>

            <TabsContent value="saved" className="mt-0">
              <Card className="bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <div>
                      <h2 className="text-lg font-semibold">Saved messages</h2>
                      <p className="text-xs text-slate-400">Stored locally in this browser profile.</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={notes.length === 0}
                      onClick={handleClearNotes}
                      className="border-red-500/40 text-red-300 hover:bg-red-950/40"
                    >
                      Clear all notes
                    </Button>
                  </div>
                  <SavedNotes
                    notes={notes}
                    onDelete={handleDeleteNote}
                    onUpdate={handleUpdateNote}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="mt-0">
              <Card className="bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <SettingsPanel />
                </CardContent>
              </Card>
            </TabsContent>
          </motion.div>
        </Tabs>
      </div>
    </div>
  );
};

export default EnhancedDashboard;
