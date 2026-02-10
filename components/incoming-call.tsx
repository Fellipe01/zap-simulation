"use client";

import { Phone, PhoneOff } from "lucide-react";

interface IncomingCallProps {
  onAnswer: () => void;
}

const PROFILE_IMAGE = "/images/evelyn-profile.png";

export function IncomingCall({ onAnswer }: IncomingCallProps) {
  return (
    <div className="relative flex h-dvh w-full flex-col items-center justify-between bg-[#0b141a] py-16">
      {/* Top section */}
      <div className="flex flex-col items-center gap-2 pt-8">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
              fill="#25D366"
            />
            <path
              d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
              fill="#25D366"
            />
          </svg>
          <span className="text-sm text-[#8696a0]">Chamada de video do WhatsApp</span>
        </div>

        {/* Avatar */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="relative">
            <div className="relative h-28 w-28 overflow-hidden rounded-full bg-[#1a2a33]">
              <img
                src={PROFILE_IMAGE || "/placeholder.svg"}
                alt="Evelyn Liu"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-[#00a884]" />
            <div
              className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-[#00a884]"
              style={{ animationDelay: "0.5s" }}
            />
          </div>

          <h1 className="mt-4 text-2xl font-normal text-white text-balance text-center">
            Minha Ultima Nutri Evelyn Liu
          </h1>
          <p className="text-base text-[#8696a0]">Chamando...</p>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="flex w-full items-center justify-around px-12 pb-8">
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ea0038] transition-transform active:scale-90"
            aria-label="Recusar chamada"
            onClick={() => window.history.back()}
          >
            <PhoneOff className="h-7 w-7 text-white" />
          </button>
          <span className="text-xs text-[#8696a0]">Recusar</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00a884] transition-transform active:scale-90"
            aria-label="Atender chamada"
            onClick={onAnswer}
          >
            <Phone className="h-7 w-7 text-white" />
          </button>
          <span className="text-xs text-[#8696a0]">Atender</span>
        </div>
      </div>

      {/* Encrypted label */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-1">
        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
          <path
            d="M8 1a4 4 0 00-4 4v2H3a1 1 0 00-1 1v6a1 1 0 001 1h10a1 1 0 001-1V8a1 1 0 00-1-1h-1V5a4 4 0 00-4-4zm2 6H6V5a2 2 0 114 0v2z"
            fill="#8696a0"
          />
        </svg>
        <span className="text-[10px] text-[#8696a0]">Criptografia de ponta a ponta</span>
      </div>
    </div>
  );
}
