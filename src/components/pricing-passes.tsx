import * as React from "react";
import { Check, Crown, Flame, Gauge, Gamepad2, MapPin, Timer, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useInViewReveal } from "@/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";
import type { ArenaZoneId } from "@/components/slot-booker-drawer";

interface PricingPassesProps {
  onSelectPass: (zone: ArenaZoneId, passId: string, game?: string) => void;
}

const PASS_CARDS: {
  id: string;
  zone: ArenaZoneId;
  defaultGame: string;
  tag: string;
  title: string;
  price: string;
  unit: string;
  sub: string;
  accent: "cyan" | "fuchsia" | "amber";
  featured?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  perks: string[];
}[] = [
  {
    id: "solo",
    zone: "pc",
    defaultGame: "Valorant",
    tag: "SOLO GRINDER PASS",
    title: "1 Hour PS5 / PC Session",
    price: "₹99",
    unit: "PC / ₹149 PS5",
    sub: "Ideal for ranked queues, solo story runs, or quick after-college matches.",
    accent: "cyan",
    icon: Gamepad2,
    perks: [
      "1 Hr high-refresh 240Hz PC or 4K 120Hz PS5",
      "Pro noise-isolating esports headset included",
      "Zero input lag · 4ms Chennai dual-fiber",
      "Add cold coffee or energy boost for ₹69",
    ],
  },
  {
    id: "squad",
    zone: "ps5",
    defaultGame: "WWE 2K25",
    tag: "WEEKEND SQUAD PACK · 4 PLAYERS",
    title: "2 Hours Couch + Snacks",
    price: "₹799",
    unit: "/ squad (₹199 each)",
    sub: "Built for Chennai college crews settling WWE 2K25, FIFA, or Mortal Kombat scores.",
    accent: "fuchsia",
    featured: true,
    icon: Crown,
    perks: [
      "2 Hrs Private 4K HDR PS5 Couch Lounge",
      "4x DualSense controllers (WWE / FIFA / MK1)",
      "Loaded peri-peri fries + 4x chilled sodas",
      "Priority weekend evening slot reservation",
    ],
  },
  {
    id: "f1-tt",
    zone: "f1",
    defaultGame: "F1 24",
    tag: "F1 TIME-TRIAL CHALLENGE",
    title: "30-Min Full Racing Rig",
    price: "₹249",
    unit: "/ 30 mins",
    sub: "Step into our red-lit F1 cockpit & chase the Velachery/Anna Nagar track record.",
    accent: "amber",
    icon: Gauge,
    perks: [
      "Full cockpit bucket seat + force-feedback wheel",
      "F1 24, Assetto Corsa & Gran Turismo 7",
      "Official lap-time telemetry & leaderboard entry",
      "Beat monthly #1 lap time → Win 1 FREE Hour",
    ],
  },
];

export function PricingPasses({ onSelectPass }: PricingPassesProps) {
  const { ref, visible } = useInViewReveal<HTMLElement>(0.1);

  return (
    <section
      id="passes"
      ref={ref}
      className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-22"
    >
      {/* Header */}
      <div
        className={cn(
          "mb-10 flex flex-col gap-3 transition-all duration-700 md:flex-row md:items-end md:justify-between",
          visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        )}
      >
        <div>
          <Badge className="mb-2 border-amber-400/45 bg-amber-400/15 font-mono text-[10px] tracking-[0.2em] text-amber-300 uppercase">
            Chennai Gamer Passes · No Hidden Charges
          </Badge>
          <h2 className="font-heading text-4xl leading-none tracking-[0.06em] text-white sm:text-6xl">
            SQUAD PASSES &amp; <span className="text-fuchsia-400 neon-text-pink">RATES</span>
          </h2>
        </div>

        <p className="max-w-md text-sm text-zinc-300/90 sm:text-base">
          Transparent Chennai pocket-friendly pricing. Walk in solo after class or lock a 4-player
          weekend couch combo in 15 seconds.
        </p>
      </div>

      {/* HUD-Styled Pricing Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PASS_CARDS.map((card, i) => {
          const Icon = card.icon;
          const borderClass =
            card.accent === "fuchsia"
              ? "border-fuchsia-400/60 shadow-[0_0_36px_rgba(236,72,153,0.28)]"
              : card.accent === "amber"
                ? "border-amber-400/45 shadow-[0_0_24px_rgba(251,191,36,0.16)]"
                : "border-cyan-400/45 shadow-[0_0_24px_rgba(34,211,238,0.16)]";

          const btnClass =
            card.accent === "fuchsia"
              ? "bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 text-zinc-950"
              : card.accent === "amber"
                ? "bg-gradient-to-r from-amber-400 to-rose-500 text-zinc-950"
                : "bg-gradient-to-r from-cyan-400 to-indigo-400 text-zinc-950";

          return (
            <div
              key={card.id}
              style={{ transitionDelay: `${i * 90}ms` }}
              className={cn(
                "chamfer-card relative flex flex-col justify-between border bg-[#130722]/95 p-6 transition-all duration-700",
                borderClass,
                card.featured && "md:-translate-y-2",
                visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              )}
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase",
                      card.accent === "fuchsia"
                        ? "bg-fuchsia-500/20 text-fuchsia-300"
                        : card.accent === "amber"
                          ? "bg-amber-400/20 text-amber-300"
                          : "bg-cyan-400/20 text-cyan-300"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {card.tag}
                  </span>
                  {card.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-zinc-950 uppercase">
                      <Flame className="h-3 w-3" />
                      Hot
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl tracking-wider text-white sm:text-3xl">
                  {card.title}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-heading text-5xl tracking-wide text-white">
                    {card.price}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{card.unit}</span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {card.sub}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                  {card.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-xs text-zinc-200">
                      <Check
                        className={cn(
                          "mt-0.5 h-3.5 w-3.5 shrink-0",
                          card.accent === "fuchsia"
                            ? "text-fuchsia-400"
                            : card.accent === "amber"
                              ? "text-amber-300"
                              : "text-cyan-300"
                        )}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPass(card.zone, card.id, card.defaultGame)}
                className={cn(
                  "chamfer-sm mt-6 flex w-full items-center justify-center gap-2 px-4 py-3 text-xs font-extrabold tracking-wider uppercase transition hover:brightness-110 active:scale-[0.98]",
                  btnClass
                )}
              >
                <Zap className="h-4 w-4" />
                <span>Lock This Pass</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Chennai Arenas Footer Banner */}
      <div className="chamfer-card mt-12 border border-white/15 bg-gradient-to-r from-[#17092b] via-[#120722] to-[#1a0929] p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/cutouts/gaming-hub-badge.png"
              alt="Nexus Gaming Hub Chennai Badge"
              className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(236,72,153,0.6)]"
            />
            <div>
              <div className="font-heading text-2xl tracking-wider text-white">
                NEXUS GAMING HUB · CHENNAI
              </div>
              <p className="font-mono text-[11px] text-cyan-300">
                Open Daily · 10:00 AM to 2:00 AM (Late-Night LANs Fri–Sun)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:col-span-2">
            <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-fuchsia-300 uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Velachery Flagship
              </div>
              <p className="mt-1 text-xs text-zinc-300">
                100 Feet Bypass Rd, Near Phoenix Marketcity, Velachery, Chennai 600042
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                <Timer className="h-3 w-3" /> 4 PS5 Lounges · 4 F1 Rigs · 16 PCs
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-cyan-300 uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Anna Nagar West
              </div>
              <p className="mt-1 text-xs text-zinc-300">
                2nd Avenue Main Rd, Opp. VR Mall Metro Link, Anna Nagar, Chennai 600040
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                <Timer className="h-3 w-3" /> 3 PS5 Lounges · 2 F1 Rigs · 12 PCs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
