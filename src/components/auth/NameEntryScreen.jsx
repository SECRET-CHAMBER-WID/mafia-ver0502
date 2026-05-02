import { useState } from "react";
import { ArrowLeft, Fingerprint } from "lucide-react";

/**
 * Player nickname entry. `onSubmit(name)` should return { ok, msg }.
 */
export function NameEntryScreen({ onSubmit, onBack }) {
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    const r = await onSubmit(name);
    if (!r.ok) setErr(r.msg);
    setBusy(false);
  }

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      <button
        onClick={onBack}
        className="self-start flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-mono text-xs tracking-wider">EXIT</span>
      </button>

      <div className="flex-1 flex flex-col justify-center max-w-sm w-full mx-auto">
        <div className="font-mono text-[10px] text-cyan-400/70 tracking-[0.3em] mb-2">
          // IDENTITY_REGISTRATION
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">신원 등록</h2>
        <p className="text-white/50 text-sm mb-10">
          다른 플레이어들에게 표시될 이름을 입력하세요.
        </p>

        <div className="relative mb-2">
          <Fingerprint className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400/60" />
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErr("");
            }}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="이름 또는 닉네임"
            maxLength={12}
            autoFocus
            className="w-full bg-white/[0.03] border border-white/15 focus:border-cyan-400/60 text-white pl-12 pr-4 py-4 outline-none transition-colors text-lg"
          />
        </div>

        {err ? (
          <p className="text-rose-400 text-xs mb-4 font-mono">⚠ {err}</p>
        ) : (
          <p className="text-white/30 text-xs mb-4 font-mono">// MAX 12 chars</p>
        )}

        <button
          onClick={submit}
          disabled={!name.trim() || busy}
          className={`w-full py-4 mt-4 transition-all font-medium ${
            name.trim() && !busy
              ? "bg-cyan-400 text-black hover:bg-cyan-300"
              : "bg-white/5 text-white/30 cursor-not-allowed"
          }`}
        >
          {busy ? "접속 중..." : "네트워크 진입 →"}
        </button>
      </div>
    </div>
  );
}
