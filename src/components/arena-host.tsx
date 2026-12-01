import * as React from "react";
import { Languages, MessageSquare, Sparkles, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ArenaZoneId } from "@/components/slot-booker-drawer";

interface HostMilestone {
  id: string;
  minProgress: number;
  label: string;
  zone: ArenaZoneId;
  en: string;
  tanglish: string;
  ctaEn: string;
  ctaTanglish: string;
  gestureClass: string;
}

const MILESTONES: HostMilestone[] = [
  {
    id: "intro",
    minProgress: 0.08,
    label: "15% · ARENA ENTRY",
    zone: "ps5",
    en: "Yo gamer! Welcome to Nexus Gaming Hub, Chennai. Tired of laggy home setups? Scroll down...",
    tanglish:
      "Machan, welcome to Nexus Gaming Hub, Chennai! Veetla laggy setup torture-aa? Keezha scroll pannu...",
    ctaEn: "Quick Book",
    ctaTanglish: "Slot Book Pannalama?",
    gestureClass: "translate-y-0 rotate-0",
  },
  {
    id: "console",
    minProgress: 0.3,
    label: "35% · PS5 & WWE/GTA",
    zone: "ps5",
    en: "Playing WWE 2K25 or GTA right now? Bring your squad—4K 120Hz screens & zero input lag waiting!",
    tanglish:
      "இந்த கேம் விளையாடுறீங்களா இப்ப? (WWE 2K25 or GTA?) Squad-oda vaa machan—4K 120Hz & zero input lag ready!",
    ctaEn: "Lock PS5 Couch",
    ctaTanglish: "PS5 Couch Lock Pannu",
    gestureClass: "-translate-y-1 -rotate-2",
  },
  {
    id: "f1",
    minProgress: 0.55,
    label: "60% · F1 SIM RIG",
    zone: "f1",
    en: "Think you're fast? Jump into our full-cockpit Logitech/Thrustmaster F1 Racing Rig and beat Chennai's fastest lap!",
    tanglish:
      "Semma fast-nu nenaikiriya? Full-cockpit Logitech/Thrustmaster F1 Rig-la Chennai fastest lap-a beat panni kaatu!",
    ctaEn: "Race F1 Sim",
    ctaTanglish: "F1 Rig Book Pannu",
    gestureClass: "-translate-y-1.5 rotate-2",
  },
  {
    id: "squad",
    minProgress: 0.78,
    label: "85% · SQUAD PASSES",
    zone: "pc",
    en: "Squad ready? Lock your PS5 couch or Sim rig before weekend slots fill up!",
    tanglish:
      "Squad ready-aa? Weekend slots full aagurathukku munnadi—Machan, slot book pannalama?",
    ctaEn: "Claim Squad Slot",
    ctaTanglish: "Book Pannalama?",
    gestureClass: "-translate-y-1 scale-[1.03]",
  },
];

interface ArenaHostProps {
  progress: number;
  onBookZone: (zone?: ArenaZoneId) => void;
}

export function ArenaHost({ progress, onBookZone }: ArenaHostProps) {
  const [tone, setTone] = React.useState<"en" | "tanglish">("en");
  const [collapsed, setCollapsed] = React.useState<boolean>(false);

  // Visible smoothly once user scrolls past hero (around 8%+)
  const isVisible = progress >= 0.08;

  const activeMilestone = React.useMemo(() => {
    let current = MILESTONES[0];
    for (const m of MILESTONES) {
      if (progress >= m.minProgress) {
        current = m;
      }
    }
    return current;
  }, [progress]);

  return (
    <aside
      aria-label="Nexus Arena Host Companion"
      className={cn(
        "fixed bottom-3 right-3 z-40 max-w-[calc(100vw-1.5rem)] transition-all duration-500 ease-out sm:bottom-5 sm:right-5",
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-12 opacity-0"
      )}
    >
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="group relative flex items-center gap-2.5 rounded-full border border-fuchsia-400/50 bg-[#120722]/90 py-1.5 pl-1.5 pr-3.5 shadow-[0_8px_30px_rgba(236,72,153,0.4)] backdrop-blur-xl transition hover:border-cyan-300"
        >
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-cyan-400/60 bg-gradient-to-b from-fuchsia-600/40 to-indigo-950">
            <img
              src="/assets/cutouts/gta-host.png"
              alt="Arena Host"
              className="h-12 w-12 object-cover object-top"
            />
          </span>
          <div className="text-left">
            <div className="flex items-center gap-1 font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
              <MessageSquare className="h-3 w-3 text-fuchsia-400" />
              <span>Arena Host</span>
            </div>
            <p className="text-xs font-semibold text-white">Tap for Chennai tip</p>
          </div>
        </button>
      ) : (
        <div className="relative flex w-[335px] max-w-[calc(100vw-1.5rem)] items-end gap-2.5 sm:w-[390px]">
          {/* Speech Bubble HUD */}
          <div className="chamfer-card relative flex-1 border border-fuchsia-400/45 bg-[#120722]/92 p-3.5 shadow-[0_14px_40px_rgba(0,0,0,0.75),0_0_24px_rgba(236,72,153,0.28)] backdrop-blur-xl">
            {/* Top bar: Milestone + Tone Toggle + Minimize */}
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-fuchsia-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-fuchsia-300 uppercase">
                <Sparkles className="h-2.5 w-2.5 text-cyan-300" />
                {activeMilestone.label}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setTone((t) => (t === "en" ? "tanglish" : "en"))}
                  className="inline-flex items-center gap-1 rounded-md border border-cyan-400/40 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-200 transition hover:bg-cyan-500/25 active:scale-95"
                  title="Switch dialogue between English & Tanglish"
                >
                  <Languages className="h-3 w-3 text-cyan-300" />
                  <span>{tone === "en" ? "EN" : "TANGLISH"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  aria-label="Minimize Arena Host"
                  className="rounded-md p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Dialogue Text */}
            <p
              key={`${activeMilestone.id}-${tone}`}
              className="text-xs leading-relaxed font-medium text-zinc-100 sm:text-[13px]"
            >
              “{tone === "en" ? activeMilestone.en : activeMilestone.tanglish}”
            </p>

            {/* Footer: Progress Bar + Jump to Book */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${Math.max(15, Math.round(progress * 100))}%` }}
                />
              </div>

              <button
                type="button"
                onClick={() => onBookZone(activeMilestone.zone)}
                className="chamfer-sm inline-flex shrink-0 items-center gap-1 bg-gradient-to-r from-fuchsia-500 to-amber-400 px-2.5 py-1 text-[11px] font-bold tracking-wide text-zinc-950 uppercase transition hover:brightness-110 active:scale-95"
              >
                <Zap className="h-3 w-3" />
                <span>{tone === "en" ? activeMilestone.ctaEn : activeMilestone.ctaTanglish}</span>
              </button>
            </div>
          </div>

          {/* Floating Character Cutout Avatar with Rim-Light */}
          <div
            className={cn(
              "relative h-28 w-20 shrink-0 transition-transform duration-500 ease-out sm:h-32 sm:w-24",
              activeMilestone.gestureClass
            )}
          >
            {/* Neon rim-light aura behind cutout */}
            <div
              className="pointer-events-none absolute inset-x-1 bottom-2 top-4 rounded-full bg-gradient-to-t from-fuchsia-500/60 via-cyan-400/35 to-amber-400/30 blur-lg"
              aria-hidden="true"
            />
            <img
              src="/assets/cutouts/gta-host.png"
              alt="Nexus Arena Host"
              className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_0_12px_rgba(236,72,153,0.75)] animate-float-slow"
            />
          </div>
        </div>
      )}
    </aside>
  );
}
