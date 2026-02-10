"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MicOff, Mic, VideoOff, Video, PhoneOff, Volume2 } from "lucide-react";

const CTA_LINK = "https://payment.ticto.app/O8640DC33";
const SUBTLE_CTA_TIME = 75;
const PROMINENT_CTA_TIME = 215;
const PROFILE_IMAGE = "/images/evelyn-profile.png";

export function VideoCall() {
  const [callDuration, setCallDuration] = useState(0);
  const [showSubtleCta, setShowSubtleCta] = useState(false);
  const [showProminentCta, setShowProminentCta] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [wistiaReady, setWistiaReady] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const wistiaInitRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const formatTime = useCallback((seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }, []);

  // Load Wistia via script injection
  useEffect(() => {
    if (wistiaInitRef.current) return;
    wistiaInitRef.current = true;

    // Create the Wistia embed container
    if (containerRef.current) {
      const wrapper = document.createElement("div");
      wrapper.className = "wistia_responsive_padding";
      wrapper.style.cssText = "padding:177.78% 0 0 0;position:relative;";

      const inner = document.createElement("div");
      inner.className = "wistia_responsive_wrapper";
      inner.style.cssText = "height:100%;left:0;position:absolute;top:0;width:100%;";

      const embed = document.createElement("div");
      embed.className = "wistia_embed wistia_async_p7pvsk3i9w seo=false videoFoam=true playerColor=00a884";
      embed.style.cssText = "height:100%;position:relative;width:100%;";

      inner.appendChild(embed);
      wrapper.appendChild(inner);
      containerRef.current.appendChild(wrapper);
    }

    // Load Wistia E-V1 script
    const script = document.createElement("script");
    script.src = "https://fast.wistia.com/assets/external/E-v1.js";
    script.async = true;
    document.head.appendChild(script);

    // Start call timer
    const connectTimer = setTimeout(() => {
      setIsConnecting(false);
      intervalRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }, 1500);

    return () => {
      clearTimeout(connectTimer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Track video time via Wistia API
  useEffect(() => {
    const win = window as unknown as Record<string, unknown>;
    const checkWistia = setInterval(() => {
      if (typeof win.Wistia !== "undefined") {
        clearInterval(checkWistia);
        const Wistia = win.Wistia as {
          api: (id: string) => {
            play: () => void;
            time: () => number;
            bind: (event: string, cb: (...args: unknown[]) => void) => void;
          } | undefined;
        };

        const tryInit = setInterval(() => {
          const video = Wistia.api("p7pvsk3i9w");
          if (video) {
            clearInterval(tryInit);
            setWistiaReady(true);
            video.play();
            video.bind("secondchange", (s: unknown) => {
              const sec = Number(s);
              if (sec >= SUBTLE_CTA_TIME) {
                setShowSubtleCta(true);
              }
              if (sec >= PROMINENT_CTA_TIME) {
                setShowProminentCta(true);
              }
            });
          }
        }, 500);
      }
    }, 300);

    return () => clearInterval(checkWistia);
  }, []);

  return (
    <div className="relative flex h-dvh w-full flex-col bg-[#0b141a] overflow-hidden">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center gap-3 px-4 py-3 pt-6 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#1a2a33]">
          <img
            src={PROFILE_IMAGE || "/placeholder.svg"}
            alt="Evelyn Liu"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
              <path
                d="M8 1a4 4 0 00-4 4v2H3a1 1 0 00-1 1v6a1 1 0 001 1h10a1 1 0 001-1V8a1 1 0 00-1-1h-1V5a4 4 0 00-4-4zm2 6H6V5a2 2 0 114 0v2z"
                fill="#8696a0"
              />
            </svg>
            <span className="text-[10px] text-[#8696a0]">
              Criptografia de ponta a ponta
            </span>
          </div>
          <span className="text-base font-medium text-white">
            Minha Ultima Nutri Evelyn Liu
          </span>
          <span className="text-xs text-[#8696a0]">
            {isConnecting ? "Conectando..." : formatTime(callDuration)}
          </span>
        </div>
      </div>

      {/* Wistia video container */}
      <div
        ref={containerRef}
        className="absolute inset-0 z-10 bg-[#0b141a]"
      />

      {/* Loading state while Wistia loads */}
      {!wistiaReady && (
        <div className="absolute inset-0 z-15 flex items-center justify-center bg-[#0b141a]">
          <div className="flex flex-col items-center gap-4">
            <div className="h-20 w-20 overflow-hidden rounded-full bg-[#1a2a33]">
              <img
                src={PROFILE_IMAGE || "/placeholder.svg"}
                alt="Evelyn Liu"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-sm text-[#8696a0]">Conectando video...</span>
          </div>
        </div>
      )}

      {/* Self-view mini preview */}
      <div className="absolute top-24 right-4 z-20 h-40 w-28 overflow-hidden rounded-2xl bg-[#1a2a33] shadow-lg">
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00a884]/20">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              <path
                d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                fill={isVideoOff ? "#8696a0" : "#4a5f6b"}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* CTA Button - Subtle at 1:15 */}
      {showSubtleCta && !showProminentCta && (
        <div className="animate-slide-up absolute bottom-32 left-0 right-0 z-30 flex justify-center px-6">
          <a
            href={CTA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white/15 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/25 active:scale-95"
          >
            Quero um Cuidado Individualizado
          </a>
        </div>
      )}

      {/* CTA Button - Prominent at 3:35 */}
      {showProminentCta && (
        <div className="animate-slide-up absolute bottom-32 left-0 right-0 z-30 flex justify-center px-6">
          <a
            href={CTA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-bounce-subtle rounded-full bg-[#00a884] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#00a884]/30 transition-all hover:bg-[#00c49a] active:scale-95"
          >
            Quero um Cuidado Individualizado
          </a>
        </div>
      )}

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-black/80 to-transparent pb-10 pt-8">
        <div className="flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
              isVideoOff ? "bg-white/30" : "bg-white/10"
            }`}
            aria-label={isVideoOff ? "Ligar camera" : "Desligar camera"}
          >
            {isVideoOff ? (
              <VideoOff className="h-5 w-5 text-white" />
            ) : (
              <Video className="h-5 w-5 text-white" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMuted(!isMuted)}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
              isMuted ? "bg-white/30" : "bg-white/10"
            }`}
            aria-label={isMuted ? "Desmutar" : "Mutar"}
          >
            {isMuted ? (
              <MicOff className="h-5 w-5 text-white" />
            ) : (
              <Mic className="h-5 w-5 text-white" />
            )}
          </button>

          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors"
            aria-label="Alto-falante"
          >
            <Volume2 className="h-5 w-5 text-white" />
          </button>

          <button
            type="button"
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ea0038] transition-transform active:scale-90"
            aria-label="Encerrar chamada"
            onClick={() => window.location.reload()}
          >
            <PhoneOff className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
