import * as React from "react";
import { Radio, Wifi, Zap } from "lucide-react";
import { Heatwave } from "@/components/ui/heatwave";
import { ArenaHost } from "@/components/arena-host";
import { ArenaZones } from "@/components/arena-zones";
import { PricingPasses } from "@/components/pricing-passes";
import {
  SlotBookerDrawer,
  type ArenaZoneId,
  type BookingPreset,
} from "@/components/slot-booker-drawer";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function App() {
  const scrollProgress = useScrollProgress();
  const [bookerOpen, setBookerOpen] = React.useState(false);
  const [bookingPreset, setBookingPreset] = React.useState<BookingPreset | undefined>(undefined);

  const openBooker = React.useCallback(
    (zone?: ArenaZoneId, pass?: string, game?: string) => {
      setBookingPreset({ zone, pass, game });
      setBookerOpen(true);
    },
    []
  );

  const scrollToZones = React.useCallback(() => {
    const el = document.getElementById("zones");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080412] text-zinc-100">
      {/* 1. WebGL Hero Section */}
      <Heatwave
        height="100dvh"
        title="NEXUS"
        numeral="HUB"
        script="Chennai's Ultimate Arena"
        brand="NEXUS"
        platforms="PS5 · F1 SIM · WWE 2K25 · GTA VI · PC"
        mission="Level Up Your Squad in Chennai"
        release="Open Now · Velachery / Anna Nagar, Chennai · ₹99/hr onwards"
        hint="Tilt / Move to look around · Tap a 3D letter to raise Wanted Level"
        playLabel="Book Slot"
        playKey="PLAY"
        onPlay={() => openBooker("ps5", "squad", "WWE 2K25")}
        onExplore={scrollToZones}
      />

      {/* Live Arena Telemetry Strip */}
      <div className="border-y border-fuchsia-500/25 bg-[#0e061d]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span>Velachery &amp; Anna Nagar Live</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-cyan-300" />
              4ms Dual-Fiber Ping
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-fuchsia-400" />
              WWE 2K25 &amp; F1 Fridays
            </span>
            <button
              type="button"
              onClick={() => openBooker("ps5")}
              className="inline-flex items-center gap-1 font-bold text-amber-300 hover:text-amber-200"
            >
              <Zap className="h-3.5 w-3.5" />
              Instant Slot Check →
            </button>
          </div>
        </div>
      </div>

      {/* 2. Arena Zones Showcase */}
      <main>
        <ArenaZones
          onBookZone={(zone, game) =>
            openBooker(zone, zone === "f1" ? "f1-tt" : zone === "ps5" ? "squad" : "solo", game)
          }
        />

        {/* 3. Chennai Gamer Pricing & Squad Passes */}
        <PricingPasses onSelectPass={(zone, pass, game) => openBooker(zone, pass, game)} />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#06030d] px-4 py-10 pb-28 sm:px-6 sm:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <div className="font-heading text-xl tracking-[0.14em] text-white">
              NEXUS <span className="text-fuchsia-400">GAMING HUB</span> · CHENNAI
            </div>
            <p className="mt-1 font-mono text-[11px] text-zinc-400">
              PS5 4K 120Hz · Pro F1 Simulators · 240Hz Cyberpunk PCs
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-zinc-400">
            <a href="#zones" className="hover:text-cyan-300">
              Zones
            </a>
            <a href="#passes" className="hover:text-fuchsia-300">
              Passes
            </a>
            <button
              type="button"
              onClick={() => openBooker("ps5")}
              className="text-amber-300 hover:text-amber-200"
            >
              Book Slot
            </button>
          </div>
        </div>
      </footer>

      {/* 4. Scroll-Driven Arena Host Companion */}
      <ArenaHost
        progress={scrollProgress}
        onBookZone={(zone) =>
          openBooker(zone, zone === "f1" ? "f1-tt" : zone === "ps5" ? "squad" : "solo")
        }
      />

      {/* 5. Quick Slot Booker Modal / Mobile Bottom-Sheet */}
      <SlotBookerDrawer
        open={bookerOpen}
        onOpenChange={setBookerOpen}
        preset={bookingPreset}
      />
    </div>
  );
}

export default App;
