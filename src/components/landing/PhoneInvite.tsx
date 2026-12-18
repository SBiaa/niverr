import DesignScene from "@/components/DesignScene";
import { DESIGNS } from "@/lib/designs";

/**
 * Miniatura de um convite dentro de um celular, para a landing page.
 * Usa as mesmas cenas SVG dos temas de verdade, com a paleta padrão.
 */
export default function PhoneInvite({
  design,
  name,
  age,
  guest,
  color = "#ec4899",
  idPrefix,
  className = "",
}: {
  design: string;
  name: string;
  age: number;
  guest: string;
  color?: string;
  idPrefix: string;
  className?: string;
}) {
  const def = DESIGNS[design] ?? DESIGNS.padrao;
  const scene = !!def.scene;
  const pal = def.palette;
  const pageBg = scene ? pal[def.pageKey!] : undefined;
  const titleStyle: React.CSSProperties = !scene
    ? { color }
    : def.titleColorKey
      ? { color: pal[def.titleColorKey], WebkitTextStroke: "2px #FFF8E7", paintOrder: "stroke fill" }
      : { color: "#fff", textShadow: `0 3px 0 ${pal[def.titleShadowKey!]}, 0 8px 20px rgba(0,0,0,.3)` };

  return (
    <div
      className={`relative aspect-[9/18.5] w-full overflow-hidden rounded-[2.2rem] border-[7px] border-zinc-900 bg-zinc-900 shadow-2xl ${className}`}
    >
      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-[1.6rem] ${scene ? "" : "bg-confetti"}`}
        style={pageBg ? { background: pageBg } : undefined}
      >
        {/* notch */}
        <div className="absolute left-1/2 top-1.5 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-zinc-900" />

        <div className="relative isolate flex-[1.35] overflow-hidden">
          {scene && <DesignScene design={design} palette={pal} idPrefix={idPrefix} className="absolute inset-0 -z-10 h-full w-full" />}
          <div className="px-3 pt-9 text-center">
            <span className="inline-block rounded-xl bg-white/85 px-2.5 py-1 text-[0.62rem] font-semibold text-zinc-700 backdrop-blur">
              Olá, {guest}! 👋 Você vem?
            </span>
            <p className="font-fun mt-3 text-[2rem] font-bold leading-none" style={titleStyle}>
              {name}
            </p>
            <span
              className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold text-zinc-900"
              style={{ background: scene ? color : "#fde68a" }}
            >
              {age} aninhos
            </span>
          </div>
        </div>

        <div className="space-y-2 px-3 pb-4">
          <div className="flex justify-center gap-1">
            {[["12", "dias"], ["04", "horas"], ["37", "min"]].map(([v, l]) => (
              <div key={l} className="w-11 rounded-lg bg-white py-1 text-center shadow-sm">
                <p className="text-sm font-bold leading-tight tabular-nums text-pink-600">{v}</p>
                <p className="text-[0.5rem] text-zinc-500">{l}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white p-2.5 text-left shadow-sm">
            <p className="text-[0.62rem] font-bold text-zinc-800">📅 Sábado, 15 de março · 15h</p>
            <p className="mt-1 text-[0.62rem] font-bold text-zinc-800">📍 Buffet Pula-Pula</p>
            <p className="text-[0.55rem] text-zinc-500">Toque para abrir no mapa</p>
          </div>
          <div className="rounded-full bg-pink-600 py-1.5 text-center text-[0.68rem] font-bold text-white">
            Sim, eu vou! 🎉
          </div>
        </div>
      </div>
    </div>
  );
}
