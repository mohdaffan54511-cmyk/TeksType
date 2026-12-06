import React from "react";

interface VirtualKeyboardProps {
  activeKey?: string | null;
}

const KEYBOARD_ROWS = [
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
  ["Tab", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "\\"],
  ["Caps", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "Enter"],
  ["Shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", "Shift"],
  ["Space"]
];

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ activeKey = null }) => {
  const normalizedActive = activeKey ? activeKey.toLowerCase() : null;

  const isKeyActive = (key: string) => {
    if (!normalizedActive) return false;
    if (key === "Space" && normalizedActive === " ") return true;
    return key.toLowerCase() === normalizedActive;
  };

  return (
    <div className="flex flex-col items-center gap-1.5 p-3 select-none max-w-4xl mx-auto">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1.5 w-full justify-center">
          {row.map((key, keyIndex) => {
            const active = isKeyActive(key);
            let widthClass = "w-10 md:w-12";

            if (key === "Space") widthClass = "w-64 md:w-80";
            else if (key === "Backspace" || key === "Tab" || key === "Caps" || key === "Enter") widthClass = "w-16 md:w-20 text-[10px]";
            else if (key === "Shift") widthClass = "w-20 md:w-24 text-[10px]";

            return (
              <div
                key={`${rowIndex}-${keyIndex}`}
                className={`h-10 md:h-12 ${widthClass} flex items-center justify-center rounded-xl font-mono text-xs font-bold transition-all duration-100 ${
                  active
                    ? "bg-[#6d28d9] text-white shadow-lg shadow-purple-600/40 scale-95 border-purple-600"
                    : "bg-white text-slate-700 border border-slate-200/80 shadow-sm hover:border-purple-300"
                }`}
              >
                {key}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
