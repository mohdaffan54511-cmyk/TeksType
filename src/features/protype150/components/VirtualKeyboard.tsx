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
    <div className="flex flex-col items-center gap-2 select-none max-w-4xl mx-auto">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1.5 md:gap-2 w-full justify-center">
          {row.map((key, keyIndex) => {
            const active = isKeyActive(key);
            let widthClass = "w-8 sm:w-10 md:w-12";

            if (key === "Space") widthClass = "w-56 sm:w-72 md:w-80";
            else if (key === "Backspace" || key === "Enter") widthClass = "w-16 md:w-20 text-[10px]";
            else if (key === "Tab" || key === "Caps") widthClass = "w-14 md:w-16 text-[10px]";
            else if (key === "Shift") widthClass = "w-16 sm:w-20 md:w-24 text-[10px]";

            return (
              <div
                key={`${rowIndex}-${keyIndex}`}
                className={`h-9 sm:h-11 md:h-12 ${widthClass} flex items-center justify-center rounded-xl font-mono text-xs md:text-sm font-bold transition-all duration-100 ${
                  active
                    ? "bg-gradient-to-b from-[#7c3aed] to-[#6d28d9] text-white shadow-[0_4px_16px_rgba(124,58,237,0.45)] scale-95 border-b-2 border-purple-900"
                    : "bg-white text-slate-700 border border-slate-200/90 shadow-[0_2px_4px_rgba(0,0,0,0.03),0_1px_0_0_#cbd5e1] hover:border-purple-300"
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
