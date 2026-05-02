import { useEffect, useRef, useState } from "react";
import { ChevronRight, Radio, Send, Skull } from "lucide-react";
import { timeAgo } from "../../lib/utils.js";

/**
 * Encrypted chat panel visible to mafia members and to the admin (read+write).
 * Sticky bottom panel, collapsible. Auto-scrolls to bottom on new messages.
 *
 * Uses no real encryption — name is purely thematic. The privacy guarantee comes
 * from only rendering this panel for users whose role === "mafia" or who are the admin.
 */
export function MafiaChatPanel({ chat, myId, myName, onSend, isAdmin }) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(true);
  const scrollRef = useRef(null);
  const lastCountRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current && chat.length !== lastCountRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      lastCountRef.current = chat.length;
    }
  }, [chat.length]);

  function send() {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  }

  return (
    <div className="border-t-2 border-rose-500/40 bg-gradient-to-b from-rose-950/30 to-black sticky bottom-0">
      {/* Collapsible header */}
      <div
        className="px-4 py-2.5 flex items-center justify-between cursor-pointer bg-rose-950/40"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Radio className="w-3.5 h-3.5 text-rose-400" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-rose-400 anim-blink" />
          </div>
          <span className="font-mono text-[11px] text-rose-300 tracking-[0.2em] font-semibold">
            ENCRYPTED // {isAdmin ? "ADMIN_VIEW" : "MAFIA_CHANNEL"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-rose-400/60">{chat.length} msg</span>
          <ChevronRight
            className={`w-3.5 h-3.5 text-rose-400 transition-transform ${
              open ? "rotate-90" : ""
            }`}
          />
        </div>
      </div>

      {open && (
        <>
          <div
            ref={scrollRef}
            className="max-h-[260px] overflow-y-auto scrollbar-thin px-4 py-3 space-y-2.5"
          >
            {chat.length === 0 ? (
              <div className="text-center py-6">
                <Skull className="w-6 h-6 text-rose-500/30 mx-auto mb-2" />
                <p className="text-rose-400/40 text-xs italic font-mono">// 채널이 비어있습니다</p>
                <p className="text-rose-400/30 text-[10px] mt-1">
                  서로 정체를 확인하고 작전을 짜세요
                </p>
              </div>
            ) : (
              chat.map((m) => {
                const mine = m.senderId === myId;
                return (
                  <div
                    key={m.id}
                    className={`flex ${mine ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-[80%] ${mine ? "order-2" : "order-1"}`}>
                      <div
                        className={`flex items-center gap-2 mb-0.5 ${mine ? "justify-end" : ""}`}
                      >
                        <span
                          className={`font-mono text-[10px] ${
                            m.isAdmin
                              ? "text-amber-400"
                              : mine
                                ? "text-rose-300"
                                : "text-rose-400/70"
                          }`}
                        >
                          {m.isAdmin && "👁 "}
                          {m.senderName}
                        </span>
                        <span className="font-mono text-[9px] text-white/30">
                          {timeAgo(m.timestamp)}
                        </span>
                      </div>
                      <div
                        className={`px-3 py-2 text-sm ${
                          m.isAdmin
                            ? "bg-amber-500/10 border border-amber-500/30 text-amber-100"
                            : mine
                              ? "bg-rose-500/15 border border-rose-500/40 text-rose-50"
                              : "bg-white/[0.04] border border-white/10 text-white/90"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="border-t border-rose-500/20 px-3 py-2.5 flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder={isAdmin ? "운영자 메시지..." : "마피아에게 메시지..."}
              maxLength={200}
              className="flex-1 bg-black/40 border border-white/10 focus:border-rose-400/60 px-3 py-2.5 text-sm text-white outline-none"
            />
            <button
              onClick={send}
              disabled={!text.trim()}
              className={`px-4 ${
                text.trim()
                  ? "bg-rose-500 text-white hover:bg-rose-400"
                  : "bg-white/5 text-white/30"
              } transition`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
