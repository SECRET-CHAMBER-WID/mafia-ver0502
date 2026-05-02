import { Eye, Lock } from "lucide-react";
import { MafiaChatPanel } from "../player/MafiaChatPanel.jsx";

/**
 * Admin's view of the encrypted mafia channel. Reuses the same MafiaChatPanel
 * component but with `isAdmin=true` for visual distinction (admin messages
 * appear in amber).
 */
export function AdminChat({ chat, myId, myName, onSend, phase }) {
  if (phase === "lobby") {
    return (
      <div className="px-5 py-12 text-center">
        <Lock className="w-8 h-8 text-white/30 mx-auto mb-3" />
        <p className="text-white/50 text-sm">채팅 비활성</p>
        <p className="text-white/30 text-xs">게임 시작 후 마피아 채팅이 활성화됩니다</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="px-5 py-3 bg-rose-950/20 border-b border-rose-500/30">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] text-amber-400 tracking-[0.25em]">
            ADMIN_VIEW · 마피아 채팅 모니터
          </span>
        </div>
      </div>
      <MafiaChatPanel
        chat={chat}
        myId={myId}
        myName={myName}
        onSend={onSend}
        isAdmin={true}
      />
    </div>
  );
}
