import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import LiveThoughtStream from "./LiveThoughtStream";
import SavedNotes from "./SavedNotes";
import SettingsPanel from "./SettingsPanel";
import EEGImageProcessor from "./EEGImageProcessor";
import ThoughtGraph from "./ThoughtGraph";
import EmergencyQuickMessage from "./EmergencyQuickMessage";
import LanguageSelector from "./LanguageSelector";
import { Note } from "./Dashboard";
import {
  Brain,
  BookText,
  Settings,
  Activity,
  BarChart,
  Globe,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const EnhancedDashboard = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const stored = localStorage.getItem("mindscribe_notes_v1");
      if (!stored) return [];
      const parsed = JSON.parse(stored) as Array<{ id: string; content: string; createdAt: string }>;
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((note) => typeof note.id === "string" && typeof note.content === "string")
        .map((note) => ({ ...note, createdAt: new Date(note.createdAt) }))
        .filter((note) => !Number.isNaN(note.createdAt.getTime()));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("mindscribe_notes_v1", JSON.stringify(notes));
    } catch {
      // Storage may be unavailable or full; the current session remains usable.
    }
  }, [notes]);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [showInsights, setShowInsights] = useState(false);
  const [activeTab, setActiveTab] = useState("write");

  // Simulated insights data
  const [insightsData, setInsightsData] = useState({
    emotions: [
      { label: "Calm", value: 70 },
      { label: "Focus", value: 85 },
      { label: "Creative", value: 60 },
      { label: "Analytical", value: 90 },
      { label: "Stress", value: 30 },
    ],
    complexity: [30, 45, 60, 75, 85, 70, 65],
    focus: [60, 65, 80, 90, 85, 75, 70],
  });

  const handleSaveNote = (content: string) => {
    if (!content.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      content,
      createdAt: new Date(),
    };

    setNotes((prev) => [newNote, ...prev]);
    updateInsightsData();
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    updateInsightsData();
  };

  const handleUpdateNote = (id: string, content: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, content } : note)),
    );
    updateInsightsData();
  };

  const handleEmergencyMessage = (message: string) => {
    // In a real app, this would send the message to emergency contacts
    console.log("Emergency message sent:", message);

    // Create a note for the emergency message
    handleSaveNote(`EMERGENCY: ${message}`);
  };

  // Simulate updating insights based on notes
  const updateInsightsData = () => {
    // In a real app, this would analyze the notes and update the insights
    setInsightsData({
      emotions: [
        { label: "Calm", value: Math.floor(Math.random() * 40) + 60 },
        { label: "Focus", value: Math.floor(Math.random() * 30) + 70 },
        { label: "Creative", value: Math.floor(Math.random() * 50) + 50 },
        { label: "Analytical", value: Math.floor(Math.random() * 20) + 80 },
        { label: "Stress", value: Math.floor(Math.random() * 30) + 20 },
      ],
      complexity: Array.from(
        { length: 7 },
        () => Math.floor(Math.random() * 50) + 50,
      ),
      focus: Array.from(
        { length: 7 },
        () => Math.floor(Math.random() * 40) + 60,
      ),
    });
  };

  // Toggle insights panel
  const toggleInsights = () => {
    setShowInsights(!showInsights);
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black text-white p-4 md:p-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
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
              Accessible Communication Prototype
            </motion.p>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <LanguageSelector
              value={selectedLanguage}
              onValueChange={setSelectedLanguage}
            />
            <Button
              variant="outline"
              size="sm"
              className={`border-purple-500/50 ${showInsights ? "bg-purple-900/30 text-purple-300" : "text-purple-400"} hover:bg-purple-950 hover:text-purple-300`}
              onClick={toggleInsights}
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              Insights
            </Button>
          </div>
        </header>

        <AnimatePresence>
          {showInsights && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-8 overflow-hidden"
            >
              <ThoughtGraph data={insightsData} />
            </motion.div>
          )}
        </AnimatePresence>

        <Tabs
          defaultValue="write"
          className="w-full"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <TabsList className="grid grid-cols-5 max-w-3xl mx-auto mb-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
            <TabsTrigger
              value="write"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <Brain className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Thought Stream</span>
              <span className="sm:hidden">Stream</span>
            </TabsTrigger>
            <TabsTrigger
              value="eeg"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <Activity className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Image Preview</span>
              <span className="sm:hidden">Express</span>
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <BookText className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Saved Notes</span>
              <span className="sm:hidden">Notes</span>
            </TabsTrigger>
            <TabsTrigger
              value="insights"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <BarChart className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Thought Patterns</span>
              <span className="sm:hidden">Patterns</span>
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="data-[state=active]:bg-purple-900/50 data-[state=active]:text-purple-300 py-3"
            >
              <Settings className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Settings</span>
              <span className="sm:hidden">Settings</span>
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

            <TabsContent value="insights" className="mt-0">
              <Card className="bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(149,76,233,0.25)]">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-white">
                        Thought Insights
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-purple-500/50 text-purple-400 hover:bg-purple-950 hover:text-purple-300"
                        onClick={updateInsightsData}
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Refresh Analysis
                      </Button>
                    </div>

                    <ThoughtGraph data={insightsData} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                        <h4 className="text-lg font-medium text-white mb-2">
                          Dominant Thought Patterns
                        </h4>
                        <ul className="space-y-2">
                          <li className="text-slate-300 flex items-center">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                            Analytical thinking with high focus
                          </li>
                          <li className="text-slate-300 flex items-center">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                            Creative problem-solving approaches
                          </li>
                          <li className="text-slate-300 flex items-center">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                            Low stress indicators during thought processing
                          </li>
                        </ul>
                      </div>

                      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                        <h4 className="text-lg font-medium text-white mb-2">
                          Thought Efficiency
                        </h4>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-sm text-slate-400 mb-1">
                              <span>Processing Speed</span>
                              <span>85%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                                style={{ width: "85%" }}
                              ></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm text-slate-400 mb-1">
                              <span>Clarity</span>
                              <span>92%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                                style={{ width: "92%" }}
                              ></div>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm text-slate-400 mb-1">
                              <span>Coherence</span>
                              <span>78%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                                style={{ width: "78%" }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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

      <EmergencyQuickMessage onSend={handleEmergencyMessage} />
    </div>
  );
};

export default EnhancedDashboard;
