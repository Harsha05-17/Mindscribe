import React, { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import ThoughtEditor from "./ThoughtEditor";
import SavedNotes from "./SavedNotes";
import SettingsPanel from "./SettingsPanel";
import EEGImageProcessor from "./EEGImageProcessor";
import { Brain, BookText, Settings, Activity } from "lucide-react";

export interface Note {
  id: string;
  content: string;
  createdAt: Date;
}

const Dashboard = () => {
  const [notes, setNotes] = useState<Note[]>([]);

  const handleSaveNote = (content: string) => {
    if (!content.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      content,
      createdAt: new Date(),
    };

    setNotes((prev) => [newNote, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const handleUpdateNote = (id: string, content: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, content } : note)),
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <motion.h1
            className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            MindScribe
          </motion.h1>
          <motion.p
            className="text-slate-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Neural-to-Text Thought Processor
          </motion.p>
        </header>

        <Tabs defaultValue="write" className="w-full">
          <TabsList className="grid grid-cols-4 max-w-xl mx-auto mb-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
            <TabsTrigger
              value="write"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <Brain className="w-5 h-5 mr-2" />
              Start Writing
            </TabsTrigger>
            <TabsTrigger
              value="eeg"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <Activity className="w-5 h-5 mr-2" />
              Expression Analysis
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <BookText className="w-5 h-5 mr-2" />
              Saved Notes
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <Settings className="w-5 h-5 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TabsContent value="write" className="mt-0">
              <ThoughtEditor onSave={handleSaveNote} />
            </TabsContent>

            <TabsContent value="eeg" className="mt-0">
              <EEGImageProcessor onProcessed={handleSaveNote} />
            </TabsContent>

            <TabsContent value="saved" className="mt-0">
              <Card className="bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
                <CardContent className="p-6">
                  <SavedNotes
                    notes={notes}
                    onDelete={handleDeleteNote}
                    onUpdate={handleUpdateNote}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="mt-0">
              <Card className="bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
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

export default Dashboard;
