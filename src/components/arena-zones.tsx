import { ArrowUpRight, Flame, Gamepad2, Gauge, Monitor, ShieldCheck, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useInViewReveal } from "@/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";
import type { ArenaZoneId } from "@/components/slot-booker-drawer";

interface ArenaZonesProps {
  onBookZone: (zone: ArenaZoneId, game?: string) => void;
}

const LAP_LEADERBOARD = [
  { rank: "01", driver: "Karthik_F1", track: "Velachery GP · Monza", time: "1:18.402" },
  { rank: "02", driver: "Arjun_VEL", track: "Anna Nagar · Silverstone", time: "1:24.819" },
  { rank: "03", driver: "Vikram_SRH", track: "Velachery GP · Spa", time: "1:43.105" },
];

export function ArenaZones({ onBookZone }: ArenaZonesProps) {
  const { ref, visible } = useInViewReveal<HTMLElement>(0.08);

  return (
    <section
      id="zones"
      ref={ref}
      className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Section Header */}
      <div
        className={cn(
          "mb-8 flex flex-col gap-3 transition-all duration-700 sm:mb-12 md:flex-row md:items-end md:justify-between",
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        )}
      >
        <div>
          <Badge className="mb-2 border-fuchsia-400/45 bg-fuchsia-500/15 font-mono text-[10px] tracking-[0.2em] text-fuchsia-300 uppercase">
            3 High-Voltage Zones · Zero Lag
          </Badge>
          <h2 className="font-heading text-4xl leading-none tracking-[0.06em] text-white sm:text-6xl">
            CHOOSE YOUR <span className="text-cyan-300 neon-text-cyan">BATTLEGROUND</span>
          </h2>
        </div>

        <p className="max-w-md text-sm text-zinc-300/90 sm:text-base">
          Swipe across our Chennai rigs—built for late-night Valorant clutches, weekend WWE
          couch rivalries, and full-throttle F1 lap records.
        </p>
      </div>

      {/* Horizontal Snap on Mobile · Bento Grid on Desktop */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-12 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
        {/* 1. PRO F1 RACING SIMULATORS (Spans 7 cols on desktop) */}
        <article
          className={cn(
            "chamfer-card group relative flex w-[86vw] shrink-0 snap-center flex-col overflow-hidden border border-rose-500/40 bg-[#140724] transition-all duration-700 md:col-span-7 md:w-auto",
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {/* Dual Photo Split Header */}
          <div className="relative grid h-64 grid-cols-5 gap-1 overflow-hidden bg-black sm:h-72">
            <div className="relative col-span-2 overflow-hidden">
              <img
                src="/assets/f1-cockpit.webp"
                alt="Red-lit Pro F1 Racing Simulator Cockpit at Nexus Chennai"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140724] via-transparent to-black/30" />
              <span className="absolute left-2.5 top-2.5 rounded bg-rose-600/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white uppercase">
                F1 Cockpit
              </span>
            </div>

            <div className="relative col-span-3 overflow-hidden">
              <img
                src="/assets/f1-bay.jpg"
                alt="Dual-row blue and pink neon racing bay at Nexus Gaming Hub"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140724] via-transparent to-black/25" />
              <span className="absolute right-2.5 top-2.5 rounded border border-cyan-400/50 bg-black/75 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase backdrop-blur-sm">
                Dual-Row LAN Bay
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-widest text-rose-400 uppercase">
                  <Gauge className="h-4 w-4" />
                  Pro F1 Racing Simulators
                </span>
                <span className="font-mono text-xs font-bold text-amber-300">₹249 / 30 min</span>
              </div>

              <h3 className="font-heading text-2xl tracking-wider text-white sm:text-3xl">
                FORCE-FEEDBACK COCKPIT RIGS
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Logitech &amp; Thrustmaster direct-feel wheels, pro hydraulic pedals, racing
                bucket seats, and head-to-head dual-row bays for F1 24 &amp; Assetto Corsa.
              </p>

              {/* Chennai Live Leaderboard Strip */}
              <div className="mt-4 rounded-xl border border-rose-500/25 bg-black/45 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-amber-300 uppercase">
                    <Trophy className="h-3.5 w-3.5 text-amber-400" />
                    Chennai Fast-Lap Leaderboard
                  </span>
                  <span className="font-mono text-[10px] text-rose-300">LIVE · DEC</span>
                </div>
                <div className="space-y-1.5">
                  {LAP_LEADERBOARD.map((row) => (
                    <div
                      key={row.rank}
                      className="flex items-center justify-between text-[11px] font-mono"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-cyan-300">#{row.rank}</span>
                        <span className="font-semibold text-white">{row.driver}</span>
                        <span className="hidden text-zinc-400 sm:inline">· {row.track}</span>
                      </div>
                      <span className="font-bold text-emerald-300">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-300">
                <span className="rounded bg-white/10 px-2 py-0.5">Bucket Seats</span>
                <span className="rounded bg-white/10 px-2 py-0.5">Telemetry HUD</span>
              </div>

              <button
                type="button"
                onClick={() => onBookZone("f1", "F1 24")}
                className="chamfer-sm inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-500 to-amber-400 px-4 py-2 text-xs font-bold tracking-wider text-zinc-950 uppercase transition hover:brightness-110 active:scale-95"
              >
                <span>Race F1 Rig</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </article>

        {/* 2. NEXT-GEN PS5 & COUCH CO-OP LOUNGE (Spans 5 cols on desktop) */}
        <article
          className={cn(
            "chamfer-card group relative flex w-[86vw] shrink-0 snap-center flex-col overflow-hidden border border-fuchsia-500/40 bg-[#140724] transition-all duration-700 delay-100 md:col-span-5 md:w-auto",
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#200838] via-[#130521] to-[#080412] sm:h-72">
            {/* Layered Character Showcase */}
            <img
              src="/assets/roman-squad.jpg"
              alt="WWE 2K25 Roman Reigns and Bloodline Squad Lounge"
              className="h-full w-full object-cover object-top opacity-85 transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <img
              src="/assets/cutouts/undertaker.png"
              alt="The Undertaker Deadman Match Nights"
              className="pointer-events-none absolute -bottom-2 -right-3 h-48 w-auto object-contain drop-shadow-[0_0_20px_rgba(168,85,247,0.9)] transition-transform duration-500 group-hover:-translate-y-1"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140724] via-[#140724]/30 to-transparent" />
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span className="rounded bg-fuchsia-600/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white uppercase">
                WWE 2K25 Nights
              </span>
              <span className="rounded border border-amber-400/50 bg-black/75 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                4K 120Hz HDR
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-widest text-fuchsia-400 uppercase">
                  <Gamepad2 className="h-4 w-4" />
                  PS5 Couch Co-Op Lounge
                </span>
                <span className="font-mono text-xs font-bold text-amber-300">₹149 / hr</span>
              </div>

              <h3 className="font-heading text-2xl tracking-wider text-white sm:text-3xl">
                ACKNOWLEDGE THE SQUAD
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Plush 4-seater couches facing massive 4K HDR displays. Host Deadman Undertaker vs
                Tribal Chief WWE 2K25 rivalries, GTA sessions, or heated EA FC 25 derbies.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-fuchsia-400/25 bg-black/40 p-2.5">
                  <div className="font-mono text-[10px] text-fuchsia-300 uppercase">Featured</div>
                  <div className="text-xs font-bold text-white">WWE 2K25 · GTA</div>
                </div>
                <div className="rounded-lg border border-cyan-400/25 bg-black/40 p-2.5">
                  <div className="font-mono text-[10px] text-cyan-300 uppercase">Hardware</div>
                  <div className="text-xs font-bold text-white">DualSense Edge</div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                <Flame className="h-3.5 w-3.5" />
                4-Player Ready
              </span>

              <button
                type="button"
                onClick={() => onBookZone("ps5", "WWE 2K25")}
                className="chamfer-sm inline-flex items-center gap-1.5 bg-gradient-to-r from-fuchsia-500 to-pink-500 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:brightness-110 active:scale-95"
              >
                <span>Lock Couch</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </article>

        {/* 3. CYBERPUNK PC & STREAMING RIG (Full 12-col wide feature card on desktop) */}
        <article
          className={cn(
            "chamfer-card group relative flex w-[86vw] shrink-0 snap-center flex-col overflow-hidden border border-cyan-400/40 bg-[#140724] transition-all duration-700 delay-150 md:col-span-12 md:w-auto md:flex-row",
            visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <div className="relative h-64 overflow-hidden bg-black md:h-auto md:w-5/12">
            <img
              src="/assets/pc-rig.webp"
              alt="Triple-monitor purple and cyan neon Cyberpunk PC & Streaming Rig"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140724] via-transparent to-black/25 md:bg-gradient-to-r md:from-transparent md:to-[#140724]" />
            <span className="absolute left-3 top-3 rounded border border-cyan-400/60 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase backdrop-blur-sm">
              Triple-Monitor Booth
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">
                    <Monitor className="h-4 w-4" />
                    Cyberpunk PC &amp; Streaming Rig
                  </span>
                </div>
                <h3 className="font-heading text-2xl tracking-wider text-white sm:text-4xl">
                  240HZ VALORANT, CS2 &amp; TOURNAMENT BOOTHS
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Built for Chennai&apos;s ranked grinders and weekend LAN teams. Triple-monitor
                  cyan/violet battlestations powered by RTX 4080 GPUs, Rapid-Trigger mechanical
                  keyboards, and dual-ISP 1Gbps fiber for rock-steady 4ms Mumbai/Chennai ping.
                </p>
              </div>

              <div className="shrink-0 rounded-xl border border-cyan-400/30 bg-black/45 px-4 py-3 text-left lg:text-right">
                <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
                  Starting From
                </div>
                <div className="font-heading text-3xl text-cyan-300">₹99 / HR</div>
                <div className="font-mono text-[10px] text-emerald-300">Night Owl 5-Hr Pack</div>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-300">
                <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />
                  RTX 4080 · 240Hz
                </span>
                <span className="rounded bg-white/10 px-2.5 py-1">Valorant · CS2 · FIFA</span>
                <span className="rounded bg-white/10 px-2.5 py-1">1Gbps Dual-Fiber</span>
              </div>

              <button
                type="button"
                onClick={() => onBookZone("pc", "Valorant")}
                className="chamfer-sm inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2.5 text-xs font-bold tracking-wider text-zinc-950 uppercase transition hover:brightness-110 active:scale-95"
              >
                <span>Book PC Rig</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
