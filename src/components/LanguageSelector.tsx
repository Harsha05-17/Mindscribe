import React from "react";
import { Check, ChevronsUpDown, Globe } from "lucide-react";
import { Button } from "./ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "./ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface LanguageSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
}

const languages = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "it", label: "Italian" },
  { value: "pt", label: "Portuguese" },
  { value: "ru", label: "Russian" },
  { value: "zh", label: "Chinese" },
  { value: "ja", label: "Japanese" },
  { value: "ko", label: "Korean" },
  { value: "ar", label: "Arabic" },
  { value: "hi", label: "Hindi" },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  value,
  onValueChange,
}) => {
  const [open, setOpen] = React.useState(false);
  const selectedLanguage = languages.find(
    (language) => language.value === value,
  );

  return (
    <div className="flex items-center space-x-2">
      <Globe className="h-4 w-4 text-purple-400" />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-[180px] justify-between bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-slate-200"
          >
            {selectedLanguage ? selectedLanguage.label : "Select language..."}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[180px] p-0 bg-slate-800 border-slate-700">
          <Command className="bg-transparent">
            <CommandInput
              placeholder="Search language..."
              className="text-slate-300"
            />
            <CommandEmpty className="text-slate-400">
              No language found.
            </CommandEmpty>
            <CommandGroup className="max-h-[200px] overflow-y-auto">
              {languages.map((language) => (
                <CommandItem
                  key={language.value}
                  value={language.value}
                  onSelect={(currentValue) => {
                    onValueChange(currentValue);
                    setOpen(false);
                  }}
                  className="text-slate-300 hover:bg-slate-700"
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${value === language.value ? "opacity-100 text-purple-500" : "opacity-0"}`}
                  />
                  {language.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default LanguageSelector;
