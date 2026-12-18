import { useId, useRef, useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "./LanguageContext";

// Preserve the original label on photos that ship with a studio background.
const contours: Record<
  string,
  { size: number[]; crop: number[]; path: string }
> = {
  "lan-crianza": {
    size: [272, 500],
    crop: [90, 75, 91, 382],
    path: "M118 76 Q135 74 152 77 L153 94 L151 95 L152 171 Q152 182 162 190 Q180 202 180 228 L181 433 Q181 450 177 453 Q135 460 95 453 Q91 451 91 435 L90 230 Q90 205 110 188 Q118 182 118 168 L119 94 L116 93Z",
  },
  "vina-mayor-crianza": {
    size: [500, 500],
    crop: [199, 26, 101, 452],
    path: "M230 30 Q248 23 266 30 L268 54 L267 55 L269 146 Q269 158 280 164 Q299 178 299 203 L299 435 Q299 476 252 477 Q205 477 204 437 L199 205 Q199 181 219 164 Q229 158 229 144 L229 54 L227 53Z",
  },
  "santiago-ruiz": {
    size: [480, 480],
    crop: [198, 50, 88, 400],
    path: "M225 52 Q241 49 258 52 L259 68 L258 69 L260 147 Q261 159 269 164 Q284 176 284 205 L285 440 Q285 449 276 449 L207 449 Q199 448 199 440 L200 204 Q200 176 216 163 Q223 158 223 148 L224 69 L223 68 Z",
  },
  "hombre-pez-verdejo": {
    size: [480, 480],
    crop: [185, 0, 110, 480],
    path: "M221 1H258L261 22L259 27V111 Q259 122 267 126 Q294 138 294 152 V462 Q294 478 278 479H202Q186 478 186 462V152 Q186 138 212 126Q220 121 220 112V26L218 22Z",
  },
};
const url = (id: string) => "/tucho/images/bottles/" + id + ".webp";
export function Bottle({ id }: { id: string }) {
  const clip = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shape = contours[id];
  if (!shape)
    return (
      <image
        href={url(id)}
        x="-70"
        width="140"
        height="380"
        preserveAspectRatio="xMidYMin meet"
      />
    );
  const { crop, size, path } = shape,
    width = (crop[2] * 380) / crop[3];
  return (
    <svg x={-width / 2} width={width} height="380" viewBox={crop.join(" ")}>
      <defs>
        <clipPath id={clip}>
          <path d={path} />
        </clipPath>
      </defs>
      <image
        href={url(id)}
        width={size[0]}
        height={size[1]}
        preserveAspectRatio="none"
        clipPath={`url(#${clip})`}
      />
    </svg>
  );
}
const replay: Record<string, string> = {
  es: "Volver a servir",
  en: "Pour again",
  fr: "Servir à nouveau",
  de: "Erneut einschenken",
};
const ramp = (t: number, start: number, duration: number) =>
  Math.max(0, Math.min(1, (t - start) / duration));
function ease(x: number) {
  return x * x * (3 - 2 * x);
}
const bowl =
  "M278 226 C270 265 239 324 313 345 Q320 347 327 345 C401 324 370 265 362 226Z";

export default function Pour({
  id,
  category,
}: {
  id: string;
  category: string;
}) {
  const { lang } = useLanguage();
  const [take, again] = useState(0);
  const bottle = useRef<SVGGElement>(null),
    lip = useRef<SVGGElement>(null),
    shadow = useRef<SVGEllipseElement>(null),
    liquid = useRef<SVGGElement>(null),
    jet = useRef<SVGPathElement>(null),
    ripple = useRef<SVGEllipseElement>(null);
  const fizz = category === "burbujas",
    red = !fizz && category !== "blancos";
  const [dark, mid, light] = red
    ? ["#390215", "#b71438", "#fa6570"]
    : fizz
      ? ["#bf7026", "#f9bf53", "#fff6bc"]
      : ["#af882d", "#f0d978", "#fffaca"];
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      stopped = false;
    const photo = new Image();
    photo.src = url(id);
    // The bottle pivots about its mouth. Keep it still during the pour.
    function paint(t: number) {
      const tilt = ease(ramp(t, 540, 1190)) - ease(ramp(t, 4100, 1120));
      const x = 139 + 142 * tilt + 34 * Math.sin(Math.PI * tilt),
        y = 49 + 129 * tilt * tilt;
      const scale = 0.99 - 0.35 * ease(Math.min(1, tilt * 1.9));
      bottle.current!.setAttribute(
        "transform",
        `translate(${x} ${y}) rotate(${112 * tilt}) scale(${scale})`,
      );
      lip.current!.setAttribute("opacity", String(ramp(tilt, 0.25, 0.25)));
      shadow.current!.setAttribute("opacity", String(0.85 - 0.76 * tilt));
      const fill = ramp(t, 1920, 2150);
      const level = 353 - 68 * fill;
      const strength = ramp(t, 1910, 160) * (1 - ramp(t, 4020, 850));
      liquid.current!.setAttribute(
        "transform",
        `translate(320 ${level}) rotate(${Math.sin(t / 85) * strength * 2.6})`,
      );
      const stream = jet.current!;
      const head = ease(ramp(t, 1730, 210)),
        tail = ease(ramp(t, 3850, 205));
      stream.setAttribute("d", `M280 177 Q319 193 320 ${level + 2}`);
      stream.setAttribute("stroke-dasharray", `${Math.max(0, head - tail)} 2`);
      stream.setAttribute("stroke-dashoffset", String(-tail));
      stream.setAttribute("stroke-width", String(6 + 0.55 * Math.sin(t / 40)));
      stream.setAttribute("opacity", head > tail ? "1" : "0");
      const wave = (t % 460) / 460;
      ripple.current!.setAttribute("rx", String(wave * 40));
      ripple.current!.setAttribute("opacity", String((1 - wave) * strength));
    }
    function play() {
      cancelAnimationFrame(frame);
      if (stopped) return;
      if (motion.matches) {
        paint(5300);
        return;
      }
      const start = performance.now();
      function tick(now: number) {
        if (stopped) return;
        paint(Math.max(0, now - start));
        if (now - start < 5300) frame = requestAnimationFrame(tick);
      }
      tick(start);
    }
    photo.decode().then(play, play);
    motion.addEventListener("change", play);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", play);
    };
  }, [id, take]);
  return (
    <div className={"pour " + (red ? "ruby" : fizz ? "gold" : "pearl")}>
      <svg key={id} viewBox="0 0 460 480" aria-hidden="true">
        <defs>
          <clipPath id="cup">
            <path d={bowl} />
          </clipPath>
          <radialGradient id="pool">
            <stop stopColor="#0d0108" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="crystal">
            {[
              0.85, 0.18, 0.04, 0.32, 0.01, 0.03, 0.13, 0.02, 0.4, 0.1, 0.76,
            ].map((a, i) => (
              <stop
                key={i}
                offset={
                  [
                    0, 0.045, 0.103, 0.155, 0.21, 0.56, 0.67, 0.8, 0.86, 0.95,
                    1,
                  ][i]
                }
                stopColor="#fff8e4"
                stopOpacity={a}
              />
            ))}
          </linearGradient>
          <linearGradient id="vintage">
            <stop stopColor={dark} />
            <stop offset=".34" stopColor={mid} />
            <stop offset=".7" stopColor={dark} />
            <stop offset="1" stopColor={mid} />
          </linearGradient>
          <linearGradient id="surface" x2="0" y2="1">
            <stop stopColor={light} />
            <stop offset=".6" stopColor={mid} />
            <stop offset="1" stopColor={dark} />
          </linearGradient>
        </defs>
        <ellipse
          ref={shadow}
          cx="139"
          cy="425"
          rx="97"
          ry="15"
          fill="url(#pool)"
        />
        <ellipse cx="320" cy="428" rx="79" ry="12" fill="url(#pool)" />
        <g stroke="#fff4dd" strokeOpacity=".6" fill="url(#crystal)">
          <ellipse cx="320" cy="426" rx="40" ry="6" />
          <path d="M283 425 Q317 422 317 410 L317 359 Q317 349 304 342 H336 Q323 349 323 359 L323 410 Q323 422 357 425 Q320 432 283 425Z" />
          <path d={bowl} fill="none" strokeOpacity=".22" />
        </g>
        <g clipPath="url(#cup)">
          <g ref={liquid} transform="translate(320 353)">
            <rect x="-65" width="130" height="90" fill="url(#vintage)" />
            <ellipse
              rx="55"
              ry="6"
              fill="url(#surface)"
              stroke={light}
              strokeWidth=".7"
            />
            <ellipse
              ref={ripple}
              ry="3"
              fill="none"
              stroke="white"
              opacity="0"
            />
            {fizz &&
              Array.from({ length: 36 }, (_, i) => (
                <circle
                  className="bead"
                  key={i}
                  cx={((i * 37) % 85) - 42}
                  cy={54}
                  r={0.55 + (i % 3) * 0.25}
                  fill="white"
                  style={{
                    animationDelay: -i * 0.24 + "s",
                    animationDuration: 1.2 + (i % 7) * 0.19 + "s",
                  }}
                />
              ))}
          </g>
        </g>
        <g ref={bottle} transform="translate(139 49) scale(.99)">
          <Bottle id={id} />
          <g ref={lip} opacity="0">
            <rect x="-16" y="-3" width="32" height="9" rx="3" fill="#201918" />
            <rect
              x="-16"
              y="-3"
              width="32"
              height="9"
              rx="3"
              fill="url(#crystal)"
            />
            <ellipse
              cy="-2"
              rx="15"
              ry="3"
              fill="#140913"
              stroke="#dac099"
              strokeWidth="1.2"
            />
          </g>
        </g>
        <path
          ref={jet}
          pathLength="1"
          stroke={mid}
          fill="none"
          opacity="0"
          strokeLinecap="round"
        />
        <path d={bowl} fill="url(#crystal)" />
        <g fill="none" stroke="#fff6e2">
          <ellipse cx="320" cy="226" rx="42" ry="5" strokeOpacity=".72" />
          <path
            d="M290 230 C284 262 261 316 311 335 M354 272 Q361 298 350 315"
            strokeWidth="2"
            opacity=".8"
          />
          <path
            d="M346 231 L353 263 M282 302 Q284 315 295 324"
            strokeWidth="5"
            opacity=".35"
          />
        </g>
      </svg>
      <button
        type="button"
        className="replay"
        onClick={() => again((n) => n + 1)}
        title={replay[lang]}
        aria-label={replay[lang]}
      >
        <RotateCcw size={19} />
      </button>
    </div>
  );
}
