import React from "react";

interface VirtualKeyboardProps {
  activeKey: string;
}

const KEYBOARD_ROWS = [
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
  ["Tab", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "\\"],
  ["Caps", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "Enter"],
  ["Shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", "Shift"],
  ["Space"]
];

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ activeKey }) => {
  const normalizedActive = activeKey === " " ? "space" : activeKey.toLowerCase();

  const isHighlighted = (k: string) => {
    const keyLower = k.toLowerCase();
    if (keyLower === "space" && normalizedActive === "space") return true;
    return keyLower === normalizedActive;
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl select-none">
      <div className="flex flex-col gap-2">
        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1.5 w-full">
            {row.map((keyVal, kIdx) => {
              const active = isHighlighted(keyVal);
              const isSpecial = ["Backspace", "Tab", "Caps", "Enter", "Shift"].includes(keyVal);
              const isSpace = keyVal === "Space";

              let widthClass = "w-10 sm:w-12 h-11";
              if (isSpace) widthClass = "w-64 sm:w-80 h-11";
              else if (keyVal === "Backspace" || keyVal === "Enter") widthClass = "w-20 h-11 text-xs";
              else if (keyVal === "Shift") widthClass = "w-24 h-11 text-xs";
              else if (isSpecial) widthClass = "w-16 h-11 text-xs";

              return (
                <div
                  key={`${rIdx}-${kIdx}`}
                  className={`flex items-center justify-center font-mono text-sm rounded-lg transition-all duration-100 ${widthClass} ${
                    active
                      ? "bg-amber-400 text-black font-bold shadow-md shadow-amber-400/40 scale-105 border border-amber-300"
                      : "bg-slate-800 text-slate-300 border border-slate-700/60 hover:border-slate-600"
                  }`}
                >
                  {keyVal}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
