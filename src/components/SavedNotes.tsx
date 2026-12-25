import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Trash2, Edit, Calendar } from "lucide-react";
import { format } from "date-fns";
import { type Note } from "./Dashboard";

interface SavedNotesProps {
  notes: Note[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
}

const SavedNotes: React.FC<SavedNotesProps> = ({
  notes = [],
  onDelete,
  onUpdate,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const handleEdit = (note: Note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const handleSaveEdit = () => {
    if (!editingId) return;

    const content = editContent.trim();
    if (!content) return;

    onUpdate(editingId, content);
    setEditingId(null);
    setEditContent("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditContent("");
  };

  return (
    <div className="w-full">
      <h3 className="text-xl font-bold text-white mb-4">Saved Notes</h3>

      {notes.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p>No saved notes yet. Start writing to create your first note.</p>
        </div>
      ) : (
        <ScrollArea className="h-[500px] pr-4">
          <AnimatePresence>
            {notes.map((note) => {
              const editFieldId = `edit-note-${note.id}`;

              return (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="mb-4"
                >
                  <Card className="bg-slate-800/70 border border-slate-700/50 hover:border-purple-500/30 transition-colors rounded-lg overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center text-xs text-slate-400">
                          <Calendar className="w-3 h-3 mr-1" />
                          {format(note.createdAt, "MMM d, yyyy h:mm a")}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-purple-400 hover:bg-slate-700/50"
                            aria-label={`Edit saved message from ${format(note.createdAt, "MMM d, yyyy h:mm a")}`}
                            onClick={() => handleEdit(note)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700/50"
                            aria-label={`Delete saved message from ${format(note.createdAt, "MMM d, yyyy h:mm a")}`}
                            onClick={() => onDelete(note.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {editingId === note.id ? (
                        <div>
                          <label htmlFor={editFieldId} className="block text-sm text-slate-300 mb-2">
                            Edit saved message
                          </label>
                          <textarea
                            id={editFieldId}
                            className="w-full h-[150px] bg-slate-900/50 text-slate-300 p-2 rounded border border-slate-700 focus:border-purple-500 focus:outline-none resize-none mb-2"
                            value={editContent}
                            onChange={(event) => setEditContent(event.target.value)}
                            maxLength={2000}
                            aria-describedby={`${editFieldId}-help`}
                          />
                          <p id={`${editFieldId}-help`} className="text-xs text-slate-500 mb-2">
                            {editContent.length}/2000 characters. Empty messages cannot be saved.
                          </p>
                          <div className="flex justify-end space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-slate-400 hover:text-slate-300 border-slate-700 hover:bg-slate-800"
                              onClick={handleCancelEdit}
                            >
                              Cancel
                            </Button>
                            <Button
                              variant="default"
                              size="sm"
                              className="bg-purple-600 hover:bg-purple-700 text-white"
                              onClick={handleSaveEdit}
                              disabled={!editContent.trim()}
                            >
                              Save
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-slate-300 whitespace-pre-wrap max-h-[150px] overflow-y-auto">
                          {note.content}
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </ScrollArea>
      )}
    </div>
  );
};

export default SavedNotes;
