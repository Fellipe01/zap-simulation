"use client";

import { useState, useEffect, useCallback } from "react";

function IncomingCallScreen({ onAnswer }: { onAnswer: () => void }) {
  return (
    <>
      <style>{`
        @keyframes vibrate {
          0%, 1% { transform: translate(0, 0); }
          2% { transform: translate(-1px, 1px); }
          4% { transform: translate(1px, -1px); }
          6% { transform: translate(-1px, 0); }
          8% { transform: translate(1px, 1px); }
          10% { transform: translate(0, -1px); }
          12% { transform: translate(-1px, 1px); }
          14% { transform: translate(1px, 0); }
          16% { transform: translate(-1px, -1px); }
          18% { transform: translate(1px, 1px); }
          20%, 21% { transform: translate(0, 0); }
          /* pause 400ms = ~10% */
          30%, 31% { transform: translate(0, 0); }
          32% { transform: translate(-1px, 1px); }
          34% { transform: translate(1px, -1px); }
          36% { transform: translate(-1px, 0); }
          38% { transform: translate(1px, 1px); }
          40% { transform: translate(0, -1px); }
          42% { transform: translate(-1px, 1px); }
          44% { transform: translate(1px, 0); }
          46% { transform: translate(-1px, -1px); }
          48% { transform: translate(1px, 1px); }
          50% { transform: translate(0, 0); }
          /* long pause until next cycle */
          100% { transform: translate(0, 0); }
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes greenGlow {
          0%, 100% { box-shadow: 0 0 8px rgba(0,168,132,0.4), 0 0 20px rgba(0,168,132,0.2); transform: scale(1); }
          50% { box-shadow: 0 0 16px rgba(0,168,132,0.7), 0 0 40px rgba(0,168,132,0.4); transform: scale(1.08); }
        }
        .screen-vibrate {
          animation: vibrate 4s linear infinite;
        }
        .pulse-ring-1 {
          animation: pulseRing 2s ease-out infinite;
        }
        .pulse-ring-2 {
          animation: pulseRing 2s ease-out infinite 0.5s;
        }
        .pulse-ring-3 {
          animation: pulseRing 2s ease-out infinite 1s;
        }
        .green-glow {
          animation: greenGlow 1.4s ease-in-out infinite;
        }
      `}</style>
      <div
        className="screen-vibrate"
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#111827",
          paddingTop: "80px",
          paddingBottom: "60px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top section */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "13px", color: "#9ca3af", letterSpacing: "0.5px" }}>
            Chamada de video
          </span>

          {/* Avatar with pulse rings */}
          <div style={{ position: "relative", marginTop: "32px", width: "140px", height: "140px" }}>
            {/* Pulse rings */}
            <div className="pulse-ring-1" style={{
              position: "absolute", inset: "-16px", borderRadius: "50%",
              border: "2px solid rgba(0,168,132,0.3)",
            }} />
            <div className="pulse-ring-2" style={{
              position: "absolute", inset: "-16px", borderRadius: "50%",
              border: "2px solid rgba(0,168,132,0.2)",
            }} />
            <div className="pulse-ring-3" style={{
              position: "absolute", inset: "-16px", borderRadius: "50%",
              border: "2px solid rgba(0,168,132,0.15)",
            }} />
            {/* Photo */}
            <div style={{
              width: "140px", height: "140px", borderRadius: "50%",
              overflow: "hidden", backgroundColor: "#1f2937",
              border: "3px solid rgba(255,255,255,0.1)",
            }}>
              <img
                src="/images/evelyn-profile.png"
                alt="Evelyn Liu"
                style={{
                  width: "100%", height: "100%", objectFit: "cover",
                  objectPosition: "center 15%", transform: "scale(1.3)",
                }}
              />
            </div>
          </div>

          <h1 style={{
            marginTop: "20px", fontSize: "22px", fontWeight: 500,
            color: "#ffffff", textAlign: "center", lineHeight: 1.3,
          }}>
            {"Minha \u00DAltima Nutri"}
            <br />
            {"Evelyn Liu"}
          </h1>
          <p style={{ fontSize: "14px", color: "#9ca3af" }}>Chamando...</p>
        </div>

        {/* Bottom buttons */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-around",
          width: "100%", paddingLeft: "48px", paddingRight: "48px",
        }}>
          {/* Decline */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              onClick={() => window.history.back()}
              style={{
                width: "64px", height: "64px", borderRadius: "50%",
                backgroundColor: "#dc2626", border: "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}
              aria-label="Recusar chamada"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
                <line x1="23" y1="1" x2="1" y2="23" />
              </svg>
            </button>
            <span style={{ fontSize: "12px", color: "#9ca3af" }}>Recusar</span>
          </div>

          {/* Answer - with glow effect */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              onClick={onAnswer}
              className="green-glow"
              style={{
                width: "68px", height: "68px", borderRadius: "50%",
                backgroundColor: "#00a884", border: "none",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}
              aria-label="Atender chamada"
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </button>
            <span style={{ fontSize: "12px", color: "#00a884", fontWeight: 600 }}>Atender</span>
          </div>
        </div>

        {/* Encrypted label */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="#6b7280">
            <path d="M8 1a4 4 0 00-4 4v2H3a1 1 0 00-1 1v6a1 1 0 001 1h10a1 1 0 001-1V8a1 1 0 00-1-1h-1V5a4 4 0 00-4-4zm2 6H6V5a2 2 0 114 0v2z" />
          </svg>
          <span style={{ fontSize: "10px", color: "#6b7280" }}>
            Criptografia de ponta a ponta
          </span>
        </div>
      </div>
    </>
  );
}

function VideoCallScreen() {
  const [elapsed, setElapsed] = useState(0);
  const [ctaStage, setCtaStage] = useState<"hidden" | "subtle" | "prominent">("hidden");

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (elapsed >= 215) {
      setCtaStage("prominent");
    } else if (elapsed >= 75) {
      setCtaStage("subtle");
    }
  }, [elapsed]);

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const timeStr = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  return (
    <>
      <style>{`
        @keyframes ctaSlideUp {
          0% { transform: translateY(24px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes ctaBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .cta-subtle {
          animation: ctaSlideUp 0.6s ease-out forwards;
        }
        .cta-prominent {
          animation: ctaBounce 1.8s ease-in-out infinite;
        }
      `}</style>
      <div style={{
        position: "fixed", inset: 0,
        backgroundColor: "#111827", overflow: "hidden", fontFamily: "sans-serif",
      }}>
        {/* Wistia iframe */}
        <iframe
          src="https://fast.wistia.net/embed/iframe/p7pvsk3i9w?autoPlay=true&controlsVisibleOnLoad=false&playbar=false&smallPlayButton=false&volumeControl=false&settingsControl=false&fullscreenButton=false&playbackRateControl=false&qualityControl=false&videoFoam=true&silentAutoPlay=allow&endVideoBehavior=loop"
          title="Video call"
          allow="autoplay; fullscreen"
          style={{
            position: "absolute", top: 0, left: 0,
            width: "100%", height: "100%", border: "none",
          }}
        />

        {/* Top bar overlay */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, zIndex: 20,
          display: "flex", alignItems: "center", gap: "10px",
          padding: "28px 16px 20px",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, transparent 100%)",
        }}>
          <div style={{
            width: "28px", height: "28px", borderRadius: "50%",
            overflow: "hidden", backgroundColor: "#1f2937", flexShrink: 0,
          }}>
            <img
              src="/images/evelyn-profile.png"
              alt="Evelyn Liu"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%", transform: "scale(1.3)" }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "13px", fontWeight: 500, color: "#ffffff" }}>
              {"Minha \u00DAltima Nutri Evelyn Liu"}
            </span>
            <span style={{ fontSize: "11px", color: "#d1d5db" }}>{timeStr}</span>
          </div>
        </div>

        {/* Self-view */}
        <div style={{
          position: "absolute", top: "84px", right: "12px", zIndex: 20,
          width: "90px", height: "125px", borderRadius: "14px",
          backgroundColor: "#1f2937", overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "1px solid rgba(255,255,255,0.1)",
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#4b5563">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>

        {/* CTA - Subtle */}
        {ctaStage === "subtle" && (
          <div className="cta-subtle" style={{
            position: "absolute", bottom: "120px", left: 0, right: 0, zIndex: 30,
            display: "flex", justifyContent: "center", padding: "0 24px",
          }}>
            <a
              href="https://payment.ticto.app/O8640DC33"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "10px 20px", borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
                color: "#ffffff", fontSize: "13px", fontWeight: 500,
                textDecoration: "none", textAlign: "center",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              Quero um Cuidado Individualizado
            </a>
          </div>
        )}

        {/* CTA - Prominent */}
        {ctaStage === "prominent" && (
          <div className="cta-prominent" style={{
            position: "absolute", bottom: "120px", left: 0, right: 0, zIndex: 30,
            display: "flex", justifyContent: "center", padding: "0 24px",
          }}>
            <a
              href="https://payment.ticto.app/O8640DC33"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "14px 28px", borderRadius: "999px",
                backgroundColor: "#00a884", color: "#ffffff",
                fontSize: "15px", fontWeight: 600,
                textDecoration: "none", textAlign: "center",
                boxShadow: "0 6px 24px rgba(0,168,132,0.35)",
              }}
            >
              Quero um Cuidado Individualizado
            </a>
          </div>
        )}

        {/* Bottom controls */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 20,
          display: "flex", alignItems: "center", justifyContent: "center", gap: "18px",
          paddingBottom: "36px", paddingTop: "28px",
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, transparent 100%)",
        }}>
          <button type="button" style={{
            width: "44px", height: "44px", borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.12)", border: "none",
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }} aria-label="Camera">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          </button>

          <button type="button" style={{
            width: "44px", height: "44px", borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.12)", border: "none",
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }} aria-label="Microfone">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          </button>

          <button type="button" style={{
            width: "44px", height: "44px", borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.12)", border: "none",
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }} aria-label="Alto-falante">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          </button>

          <button type="button" onClick={() => window.location.reload()} style={{
            width: "52px", height: "52px", borderRadius: "50%",
            backgroundColor: "#dc2626", border: "none",
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }} aria-label="Encerrar chamada">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
              <line x1="23" y1="1" x2="1" y2="23" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

export default function Home() {
  const [answered, setAnswered] = useState(false);

  if (answered) {
    return <VideoCallScreen />;
  }

  return <IncomingCallScreen onAnswer={() => setAnswered(true)} />;
}
