import * as React from "react";
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Gamepad2,
  MapPin,
  MessageCircle,
  Monitor,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ArenaZoneId = "ps5" | "f1" | "pc";

export interface BookingPreset {
  zone?: ArenaZoneId;
  pass?: string;
  game?: string;
}

interface SlotBookerDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset?: BookingPreset;
}

const ZONES: {
  id: ArenaZoneId;
  name: string;
  sub: string;
  rateLabel: string;
  baseRate: number;
  icon: React.ComponentType<{ className?: string }>;
  games: string[];
}[] = [
    {
      id: "ps5",
      name: "PS5 Couch Lounge",
      sub: "4K 120Hz · DualSense Edge",
      rateLabel: "₹149/hr",
      baseRate: 149,
      icon: Gamepad2,
      games: ["WWE 2K25", "GTA V / VI", "EA FC 25", "Mortal Kombat 1", "Tekken 8"],
    },
    {
      id: "f1",
      name: "Pro F1 Sim Rig",
      sub: "Force-Feedback · Bucket Seat",
      rateLabel: "₹249 / 30m",
      baseRate: 249,
      icon: Trophy,
      games: ["F1 24", "Assetto Corsa", "Gran Turismo 7", "Forza Motorsport"],
    },
    {
      id: "pc",
      name: "Cyberpunk PC Rig",
      sub: "RTX 4080 · 240Hz Triple Display",
      rateLabel: "₹99/hr",
      baseRate: 99,
      icon: Monitor,
      games: ["Valorant", "CS2", "Apex Legends", "Dota 2", "EA FC 25"],
    },
  ];

const BRANCHES = ["Velachery Main Rd", "Anna Nagar 2nd Ave"];
const DATES = ["Today", "Tomorrow", "This Saturday", "This Sunday"];
const TIMES = ["04:00 PM", "06:30 PM", "08:30 PM", "10:30 PM (Night)"];
const PASSES = [
  { id: "solo", label: "Solo Grinder (1 Hr)", multiplier: 1 },
  { id: "squad", label: "Weekend Squad (2 Hrs · Snacks)", fixedPrice: 799 },
  { id: "f1-tt", label: "F1 Time-Trial (30 Min)", fixedPrice: 249 },
];

export function SlotBookerDrawer({ open, onOpenChange, preset }: SlotBookerDrawerProps) {
  if (!open) return null;

  const key = `${preset?.zone ?? "ps5"}-${preset?.pass ?? "default"}-${preset?.game ?? "default"}`;

  return <SlotBookerContent key={key} onOpenChange={onOpenChange} preset={preset} />;
}

function SlotBookerContent({
  onOpenChange,
  preset,
}: {
  onOpenChange: (open: boolean) => void;
  preset?: BookingPreset;
}) {
  const initialZone = preset?.zone ?? "ps5";
  const initialZoneObj = ZONES.find((z) => z.id === initialZone) ?? ZONES[0];

  const [zone, setZone] = React.useState<ArenaZoneId>(initialZone);
  const [branch, setBranch] = React.useState(BRANCHES[0]);
  const [game, setGame] = React.useState(preset?.game ?? initialZoneObj.games[0]);
  const [passId, setPassId] = React.useState(
    preset?.pass ?? (initialZone === "f1" ? "f1-tt" : "squad")
  );
  const [date, setDate] = React.useState(DATES[0]);
  const [time, setTime] = React.useState(TIMES[1]);
  const [squadSize, setSquadSize] = React.useState(initialZone === "f1" ? 1 : 4);
  const [gamerTag, setGamerTag] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [ticketId, setTicketId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenChange]);

  const activeZone = ZONES.find((z) => z.id === zone) ?? ZONES[0];
  const activePass = PASSES.find((p) => p.id === passId) ?? PASSES[0];

  const estimatedTotal = React.useMemo(() => {
    if (activePass.fixedPrice) {
      if (activePass.id === "squad") {
        return activePass.fixedPrice + Math.max(0, squadSize - 4) * 149;
      }
      return activePass.fixedPrice * squadSize;
    }
    return activeZone.baseRate * squadSize;
  }, [activePass, activeZone.baseRate, squadSize]);

  const summaryText = React.useMemo(() => {
    const tag = gamerTag.trim() || "Chennai Squad";
    return [
      `🎮 *NEXUS GAMING HUB — SLOT REQUEST*`,
      `📍 Branch: ${branch}, Chennai`,
      `🕹️ Zone: ${activeZone.name}`,
      `🔥 Game: ${game}`,
      `🎟️ Pass: ${activePass.label}`,
      `📅 Slot: ${date} · ${time}`,
      `👥 Squad Size: ${squadSize} Player(s)`,
      `🏷️ Tag/Name: ${tag}`,
      `💰 Est. Total: ₹${estimatedTotal}`,
      ``,
      `Machan, confirm my slot! ⚡`,
    ].join("\n");
  }, [activePass.label, activeZone.name, branch, date, estimatedTotal, game, gamerTag, squadSize, time]);

  const whatsappUrl = `https://wa.me/919344896035?text=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not needed in non-secure contexts
    }
  };

  const handleSaveBooking = async () => {
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          zone,
          branch,
          game,
          passId,
          date,
          time,
          squadSize,
          gamerTag: gamerTag.trim() || "Chennai Squad",
          estimatedTotal,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { booking?: { ticketId?: string } };
        if (data.booking?.ticketId) {
          setTicketId(data.booking.ticketId);
        }
      }
    } catch {
      // Non-blocking: WhatsApp booking still works when static-hosted without backend
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slot-booker-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div className="chamfer-card relative max-h-[92dvh] w-full max-w-xl overflow-y-auto border border-fuchsia-400/50 bg-[#10061f] p-4 shadow-[0_0_50px_rgba(236,72,153,0.38)] sm:p-6">
        {/* Top Mobile Pull Handle */}
        <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-white/20 sm:hidden" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
          <div>
            <Badge className="mb-1.5 border-cyan-400/40 bg-cyan-500/15 font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
              Instant WhatsApp Pass
            </Badge>
            <h2
              id="slot-booker-title"
              className="font-heading text-2xl tracking-wider text-white sm:text-3xl"
            >
              LOCK YOUR <span className="text-fuchsia-400">NEXUS</span> SLOT
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close slot booker"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-zinc-300 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* 1. Zone Selector */}
          <div>
            <label className="mb-2 block font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
              1. Pick Arena Zone
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {ZONES.map((z) => {
                const Icon = z.icon;
                const selected = z.id === zone;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => {
                      setZone(z.id);
                      setGame(z.games[0]);
                      if (z.id === "f1") setPassId("f1-tt");
                    }}
                    className={cn(
                      "chamfer-sm flex items-center gap-2.5 border p-2.5 text-left transition sm:flex-col sm:items-start sm:gap-1.5",
                      selected
                        ? "border-fuchsia-400 bg-fuchsia-500/20 shadow-[0_0_16px_rgba(236,72,153,0.3)]"
                        : "border-white/10 bg-white/5 hover:border-white/25"
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          selected ? "text-cyan-300" : "text-zinc-400"
                        )}
                      />
                      <span className="font-mono text-[10px] font-bold text-amber-300">
                        {z.rateLabel}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{z.name}</div>
                      <div className="text-[10px] text-zinc-400">{z.sub}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Game Selection */}
          <div>
            <label className="mb-2 block font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
              2. Game You&apos;re Playing
            </label>
            <div className="flex flex-wrap gap-1.5">
              {activeZone.games.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGame(g)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition",
                    game === g
                      ? "border-cyan-300 bg-cyan-400/20 text-cyan-200"
                      : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/30"
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Chennai Branch & Pass */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-1 font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
                <MapPin className="h-3 w-3 text-fuchsia-400" />
                Branch
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {BRANCHES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBranch(b)}
                    className={cn(
                      "rounded-lg border px-2.5 py-2 text-[11px] font-semibold transition",
                      branch === b
                        ? "border-fuchsia-400 bg-fuchsia-500/20 text-white"
                        : "border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-200"
                    )}
                  >
                    {b.replace(" Main Rd", "").replace(" 2nd Ave", "")}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1 font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
                <Users className="h-3 w-3 text-cyan-300" />
                Squad Size
              </label>
              <div className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setSquadSize((s) => Math.max(1, s - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded bg-white/10 text-sm font-bold text-white hover:bg-white/20"
                >
                  −
                </button>
                <span className="font-mono text-sm font-bold text-amber-300">
                  {squadSize} {squadSize === 1 ? "Player" : "Players"}
                </span>
                <button
                  type="button"
                  onClick={() => setSquadSize((s) => Math.min(10, s + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded bg-white/10 text-sm font-bold text-white hover:bg-white/20"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* 4. Pass Tier */}
          <div>
            <label className="mb-1.5 block font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
              3. Pass Type
            </label>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
              {PASSES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPassId(p.id)}
                  className={cn(
                    "rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold transition",
                    passId === p.id
                      ? "border-amber-400/80 bg-amber-400/15 text-amber-200"
                      : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Date & Time */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 flex items-center gap-1 font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
                <Calendar className="h-3 w-3 text-fuchsia-400" />
                Date
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DATES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDate(d)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-[11px] font-medium transition",
                      date === d
                        ? "border-fuchsia-400 bg-fuchsia-500/20 text-white"
                        : "border-white/10 bg-white/5 text-zinc-400"
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1 font-mono text-[11px] font-semibold tracking-widest text-zinc-400 uppercase">
                <Clock className="h-3 w-3 text-cyan-300" />
                Time Slot
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-[11px] font-medium transition",
                      time === t
                        ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                        : "border-white/10 bg-white/5 text-zinc-400"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Optional Gamer Tag */}
          <div>
            <input
              type="text"
              value={gamerTag}
              onChange={(e) => setGamerTag(e.target.value)}
              placeholder="Your Name / Gamer Tag (e.g. Karthik_F1)"
              className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-fuchsia-400 focus:outline-none"
            />
          </div>

          {/* Live Summary Preview */}
          <div className="rounded-xl border border-cyan-400/25 bg-black/50 p-3">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
                Chennai WhatsApp Booking Ticket
              </span>
              <span className="font-heading text-xl tracking-wide text-amber-300">
                EST. ₹{estimatedTotal}
              </span>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-zinc-300">
              {summaryText}
            </pre>
          </div>

          {/* Actions */}
          {ticketId && (
            <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 font-mono text-xs text-emerald-200">
              Slot Ticket Saved: <span className="font-bold text-white">{ticketId}</span>
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSaveBooking}
              className="chamfer-sm flex flex-1 items-center justify-center gap-2 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 px-4 py-3 text-sm font-bold tracking-wide text-zinc-950 uppercase shadow-[0_0_24px_rgba(16,185,129,0.4)] transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="chamfer-sm flex items-center justify-center gap-2 border border-fuchsia-400/45 bg-fuchsia-500/15 px-4 py-3 text-xs font-bold tracking-wider text-fuchsia-200 uppercase transition hover:bg-fuchsia-500/25"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? "Copied!" : "Copy Summary"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
