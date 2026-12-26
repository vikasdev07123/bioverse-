import { cn } from "@/utils/cn";

interface GlowRingProps {
  className?: string;
}

/**
 * Decorative soft lime radial glow with two thin concentric ring outlines
 * and a tiny orbiting dot powered solely by CSS transform animations.
 */
export function GlowRing({ className }: GlowRingProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none flex items-center justify-center", className)}
    >
      <div className="relative flex h-[420px] w-[420px] items-center justify-center sm:h-[520px] sm:w-[520px]">
        {/* Soft lime radial halo */}
        <div
          className="absolute inset-0 rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(183,243,74,0.16) 0%, rgba(128,87,255,0.08) 42%, transparent 72%)",
          }}
        />
        {/* Outer thin ring with orbiting dot */}
        <div className="animate-bio-orbit absolute inset-4 rounded-full border border-white/[0.08]">
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-lime shadow-[0_0_12px_rgba(183,243,74,0.9)]" />
        </div>
        {/* Inner thin ring */}
        <div className="absolute inset-16 rounded-full border border-accent-lime/20" />
      </div>
    </div>
  );
}
