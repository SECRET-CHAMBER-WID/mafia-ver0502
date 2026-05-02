import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Delete } from "lucide-react";

/**
 * Numeric PIN entry screen with on-screen keypad.
 * Auto-submits when 4 digits are entered. Shake animation on incorrect PIN.
 *
 * `kind` controls the color theme: "admin" | "test" | else (player).
 * `expected` is the correct PIN string. `onSuccess` fires after a short delay
 * once the right PIN is entered.
 */
export function PinScreen({ kind, expected, onSuccess, onBack }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const theme = useMemo(() => {
    if (kind === "admin")
      return {
        label: "ADMIN AUTHENTICATION",
        title: "운영자 인증",
        labelClass: "text-amber-400/70",
        titleClass: "text-amber-300",
        dotBorder: "border-amber-400",
        dotFill: "bg-amber-400",
        btnHover: "hover:border-amber-400/60 hover:bg-amber-400/5",
      };
    if (kind === "test")
      return {
        label: "TEST MODE",
        title: "테스트 모드",
        labelClass: "text-purple-400/70",
        titleClass: "text-purple-300",
        dotBorder: "border-purple-400",
        dotFill: "bg-purple-400",
        btnHover: "hover:border-purple-400/60 hover:bg-purple-400/5",
      };
    return {
      label: "PLAYER AUTHENTICATION",
      title: "플레이어 인증",
      labelClass: "text-cyan-400/70",
      titleClass: "text-cyan-300",
      dotBorder: "border-cyan-400",
      dotFill: "bg-cyan-400",
      btnHover: "hover:border-cyan-400/60 hover:bg-cyan-400/5",
    };
  }, [kind]);

  useEffect(() => {
    if (pin.length !== 4) {
      setError(false);
      return;
    }
    if (pin === expected) {
      const id = setTimeout(() => onSuccess(), 250);
      return () => clearTimeout(id);
    }
    setError(true);
    setShake(true);
    const id = setTimeout(() => {
      setPin("");
      setShake(false);
    }, 600);
    return () => clearTimeout(id);
  }, [pin, expected, onSuccess]);

  const press = (n) => {
    if (pin.length < 4) setPin(pin + n);
  };
  const backspace = () => setPin((p) => p.slice(0, -1));

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      <button
        onClick={onBack}
        className="self-start flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-mono text-xs tracking-wider">BACK</span>
      </button>

      <div className="flex-1 flex flex-col items-center justify-center max-w-xs w-full mx-auto">
        <div className={`mb-2 font-mono text-[10px] tracking-[0.3em] ${theme.labelClass}`}>
          {theme.label}
        </div>
        <div className={`${theme.titleClass} text-lg font-semibold mb-1`}>
          {theme.title}
        </div>
        <div className="text-white/40 text-xs mb-10">4자리 보안 코드를 입력하세요</div>

        <div className={`flex gap-4 mb-12 ${shake ? "anim-glitch" : ""}`}>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-12 h-14 border-b-2 flex items-end justify-center pb-2 transition-all ${
                error
                  ? "border-rose-500"
                  : pin.length > i
                    ? theme.dotBorder
                    : "border-white/20"
              }`}
            >
              {pin.length > i ? (
                <div className={`w-3 h-3 rounded-full ${error ? "bg-rose-500" : theme.dotFill}`} />
              ) : (
                <div className="w-1 h-1 rounded-full bg-white/20" />
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="text-rose-400 text-xs font-mono tracking-wider mb-6 anim-fade-in">
            ⚠ ACCESS DENIED · 잘못된 코드
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 w-full">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button
              key={n}
              onClick={() => press(n)}
              className={`aspect-square border border-white/10 ${theme.btnHover} transition-all text-2xl font-mono font-light text-white/90 active:scale-95`}
            >
              {n}
            </button>
          ))}
          <div />
          <button
            onClick={() => press(0)}
            className={`aspect-square border border-white/10 ${theme.btnHover} transition-all text-2xl font-mono font-light text-white/90 active:scale-95`}
          >
            0
          </button>
          <button
            onClick={backspace}
            className="aspect-square border border-white/10 hover:border-rose-400/60 hover:bg-rose-400/5 transition-all flex items-center justify-center text-white/70 active:scale-95"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
