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
    <div className="flex flex-col items-center gap-1.5 p-4 bg-slate-950/60 rounded-2xl border border-white/5 select-none max-w-4xl mx-auto">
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
                className={`h-10 md:h-12 ${widthClass} flex items-center justify-center rounded-lg font-mono text-xs font-semibold transition-all duration-100 ${
                  active
                    ? "bg-[#ccff00] text-black shadow-[0_0_15px_rgba(204,255,0,0.5)] scale-95"
                    : "bg-slate-900 text-slate-300 border border-white/10 hover:border-white/20"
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
