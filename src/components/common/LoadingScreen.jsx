import { Loader2 } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mb-4" />
      <p className="font-mono text-xs text-cyan-400/60 tracking-[0.3em]">CONNECTING...</p>
    </div>
  );
}
