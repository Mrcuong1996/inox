import { Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/company";

export function FloatingButtons() {
  return (
    <>
      <style>{`
        @keyframes fb-ring {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes fb-shake {
          0%, 100% { transform: rotate(0deg); }
          10%, 30%, 50%, 70%, 90% { transform: rotate(-14deg); }
          20%, 40%, 60%, 80% { transform: rotate(14deg); }
        }
        @keyframes fb-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .fb-btn { position: relative; }
        .fb-btn::before, .fb-btn::after {
          content: "";
          position: absolute; inset: 0;
          border-radius: 9999px;
          background: inherit;
          z-index: -1;
          animation: fb-ring 1.6s cubic-bezier(0.4,0,0.2,1) infinite;
        }
        .fb-btn::after { animation-delay: 0.8s; }
        .fb-icon-shake { animation: fb-shake 1.6s ease-in-out infinite; transform-origin: 50% 50%; }
        .fb-icon-bounce { animation: fb-bounce 1.6s ease-in-out infinite; }
        .fb-label {
          position: absolute; right: 100%; margin-right: 10px;
          top: 50%; transform: translateY(-50%);
          background: #1f2937; color: white;
          font-size: 12px; font-weight: 600;
          padding: 6px 10px; border-radius: 6px;
          white-space: nowrap; opacity: 0; pointer-events: none;
          transition: opacity .2s;
        }
        .fb-btn:hover .fb-label { opacity: 1; }
      `}</style>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-4">
        <a
          href={`tel:${COMPANY.phoneIntl}`}
          aria-label="Gọi điện"
          className="fb-btn w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white"
          style={{ backgroundColor: "var(--call)" }}
        >
          <Phone className="w-6 h-6 fb-icon-shake" />
          <span className="fb-label">Gọi ngay {COMPANY.phone}</span>
        </a>
        <a
          href={COMPANY.zaloUrl}
          target="_blank"
          rel="noopener"
          aria-label="Chat Zalo"
          className="fb-btn w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white font-black text-sm"
          style={{ backgroundColor: "var(--zalo)" }}
        >
          <span className="fb-icon-bounce">Zalo</span>
          <span className="fb-label">Chat Zalo tư vấn</span>
        </a>
        <a
          href={COMPANY.messengerUrl}
          target="_blank"
          rel="noopener"
          aria-label="Messenger"
          className="fb-btn w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white"
          style={{ backgroundColor: "oklch(0.55 0.22 280)" }}
        >
          <MessageCircle className="w-6 h-6 fb-icon-bounce" />
          <span className="fb-label">Nhắn Messenger</span>
        </a>
      </div>
    </>
  );
}
