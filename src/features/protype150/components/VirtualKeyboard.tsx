import React from "react";

interface VirtualKeyboardProps {
  activeKey?: string | null;
  wrongKey?: string | null;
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

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  activeKey = null,
  wrongKey = null,
}) => {
  const normalizedActive = activeKey ? activeKey.toLowerCase() : null;
  const normalizedWrong = wrongKey ? wrongKey.toLowerCase() : null;
  const fingerHint = normalizedActive ? FINGER_MAP[normalizedActive] : null;
  const displayKey = normalizedActive === " " ? "Space" : normalizedActive?.toUpperCase();

  const matchesKey = (key: string, target: string | null) => {
    if (!target) return false;
    if (key === "Space" && target === " ") return true;
    return key.toLowerCase() === target;
  };

  return (
    <div className="flex flex-col items-center gap-2 select-none w-full mx-auto">
      {/* Finger Coaching Pill */}
      {displayKey && fingerHint && (
        <div className="mb-1 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/70 text-xs font-bold text-slate-600">
          <span>Press</span>
          <span className="px-2 py-0.5 rounded bg-[#6d28d9] text-white font-mono text-[11px] font-black">
            {displayKey}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-[#6d28d9]">{fingerHint}</span>
        </div>
      )}

      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1.5 md:gap-2 w-full justify-center">
          {row.map((key, keyIndex) => {
            const isWrong = matchesKey(key, normalizedWrong);
            const active = matchesKey(key, normalizedActive);
            const isHomeAnchor = key === "f" || key === "j";
            let widthClass = "w-8 sm:w-11 md:w-14";

            if (key === "Space") widthClass = "w-60 sm:w-72 md:w-96";
            else if (key === "Backspace" || key === "Enter") widthClass = "w-16 sm:w-20 md:w-24 text-[11px] md:text-xs";
            else if (key === "Tab") widthClass = "w-14 sm:w-16 md:w-20 text-[11px] md:text-xs";
            else if (key === "Caps") widthClass = "w-14 sm:w-20 md:w-[88px] text-[11px] md:text-xs";
            else if (key === "Shift") widthClass = "w-16 sm:w-24 md:w-[112px] text-[11px] md:text-xs";

            let keyColorClass =
              "bg-white text-slate-700 border border-slate-200/90 shadow-[0_2px_4px_rgba(0,0,0,0.03),0_1px_0_0_#cbd5e1]";

            if (isWrong) {
              keyColorClass =
                "bg-rose-500 text-white shadow-[0_4px_14px_rgba(244,63,94,0.45)] scale-95 border-b-2 border-rose-700";
            } else if (active) {
              keyColorClass =
                "bg-[#6d28d9] text-white shadow-[0_4px_14px_rgba(109,40,217,0.45)] scale-95 border-b-2 border-purple-900";
            }

            return (
              <div
                key={`${rowIndex}-${keyIndex}`}
                className={`relative h-9 sm:h-11 md:h-12 ${widthClass} flex items-center justify-center rounded-xl font-mono text-xs md:text-sm font-bold transition-all duration-100 ${keyColorClass}`}
              >
                <span>{key}</span>
                {isHomeAnchor && (
                  <span
                    className={`absolute bottom-1.5 w-3.5 h-0.5 rounded-full ${
                      isWrong || active ? "bg-white/90" : "bg-purple-400"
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
