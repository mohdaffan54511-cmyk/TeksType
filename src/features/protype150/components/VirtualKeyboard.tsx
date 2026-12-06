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

const FINGER_MAP: Record<string, string> = {
  "`": "Left Pinky", "1": "Left Pinky", q: "Left Pinky", a: "Left Pinky", z: "Left Pinky",
  "2": "Left Ring", w: "Left Ring", s: "Left Ring", x: "Left Ring",
  "3": "Left Middle", e: "Left Middle", d: "Left Middle", c: "Left Middle",
  "4": "Left Index", "5": "Left Index", r: "Left Index", t: "Left Index", f: "Left Index", g: "Left Index", v: "Left Index", b: "Left Index",
  "6": "Right Index", "7": "Right Index", y: "Right Index", u: "Right Index", h: "Right Index", j: "Right Index", n: "Right Index", m: "Right Index",
  "8": "Right Middle", i: "Right Middle", k: "Right Middle", ",": "Right Middle",
  "9": "Right Ring", o: "Right Ring", l: "Right Ring", ".": "Right Ring",
  "0": "Right Pinky", "-": "Right Pinky", "=": "Right Pinky", p: "Right Pinky", "[": "Right Pinky", "]": "Right Pinky", "\\": "Right Pinky", ";": "Right Pinky", "'": "Right Pinky", "/": "Right Pinky",
  " ": "Thumb"
};

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ activeKey = null }) => {
  const normalizedActive = activeKey ? activeKey.toLowerCase() : null;
  const fingerHint = normalizedActive ? FINGER_MAP[normalizedActive] : null;
  const displayKey = normalizedActive === " " ? "Space" : normalizedActive?.toUpperCase();

  const isKeyActive = (key: string) => {
    if (!normalizedActive) return false;
    if (key === "Space" && normalizedActive === " ") return true;
    return key.toLowerCase() === normalizedActive;
  };

  return (
    <div className="flex flex-col items-center gap-1.5 select-none max-w-4xl mx-auto">
      {/* Subtle Finger Coaching Pill */}
      {displayKey && fingerHint && (
        <div className="mb-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200/70 text-[11px] font-bold text-slate-600">
          <span>Press</span>
          <span className="px-1.5 py-0.5 rounded bg-[#6d28d9] text-white font-mono text-[10px] font-black">
            {displayKey}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-[#6d28d9]">{fingerHint}</span>
        </div>
      )}

      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1.5 w-full justify-center">
          {row.map((key, keyIndex) => {
            const active = isKeyActive(key);
            const isHomeAnchor = key === "f" || key === "j";
            let widthClass = "w-8 sm:w-9 md:w-11";

            if (key === "Space") widthClass = "w-52 sm:w-64 md:w-72";
            else if (key === "Backspace" || key === "Enter") widthClass = "w-14 sm:w-16 md:w-20 text-[10px]";
            else if (key === "Tab" || key === "Caps") widthClass = "w-12 sm:w-14 md:w-16 text-[10px]";
            else if (key === "Shift") widthClass = "w-16 sm:w-18 md:w-22 text-[10px]";

            return (
              <div
                key={`${rowIndex}-${keyIndex}`}
                className={`relative h-8 sm:h-9 md:h-10 ${widthClass} flex items-center justify-center rounded-xl font-mono text-xs font-bold transition-all duration-100 ${
                  active
                    ? "bg-[#6d28d9] text-white shadow-[0_4px_14px_rgba(109,40,217,0.45)] scale-95 border-b-2 border-purple-900"
                    : "bg-white text-slate-700 border border-slate-200/90 shadow-[0_2px_3px_rgba(0,0,0,0.03),0_1px_0_0_#cbd5e1]"
                }`}
              >
                <span>{key}</span>
                {/* Home-row tactile bar for F and J */}
                {isHomeAnchor && (
                  <span
                    className={`absolute bottom-1.5 w-3 h-0.5 rounded-full ${
                      active ? "bg-white/90" : "bg-purple-400"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
