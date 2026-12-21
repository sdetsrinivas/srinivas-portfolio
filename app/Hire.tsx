import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Hire() {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = link.current!,
      glove = el.querySelector<SVGSVGElement>(".glove")!;
    const paths = Array.from(el.querySelectorAll<SVGPathElement>(".ink path"));
    let x = 0,
      y = 0,
      reach = 0,
      target = 0,
      speed = 0,
      frame = 0,
      attached = false,
      returning = false;
    function draw(t: number) {
      speed = (speed + (target - reach) * 0.17) * 0.71;
      reach += speed;
      if (returning && reach < 0.12) {
        returning = false;
        el.classList.add("impact");
      }
      const w = el.offsetWidth,
        h = el.offsetHeight;
      paths.forEach((path, i) => {
        const k = i - 2;
        const sx = Math.min(w - h * 0.42, Math.max(h * 0.42, x + k * h * 0.44));
        const sy = h * (0.5 + k * 0.065);
        const dx = x + [-2, 2, 7, 11, 15][i] - sx,
          dy = y + [10, 1, 5, 7, 9][i] - sy;
        const length = Math.hypot(dx, dy) || 1;
        const nx = -dy / length,
          ny = dx / length;
        const bend = (k * 9 + Math.sin(t * 0.006 + i * 2) * 10) * reach;
        const r = Math.min(
          1,
          Math.max(0, reach + Math.sin(i + t * 0.007) * 0.045 * (1 - target)),
        );
        function pt(a: number, b: number) {
          return [sx + dx * a * r + nx * b, sy + dy * a * r + ny * b].join(" ");
        }
        const base = h * 0.26;
        path.setAttribute(
          "d",
          `M${pt(0, base)} Q${pt(0.24, bend + 3)} ${pt(0.56, bend + 2)} T${pt(1, 2)} Q${pt(1.08, 0)} ${pt(1, -2)} Q${pt(0.82, -bend * 0.35 - 4)} ${pt(0.56, bend - 3)} Q${pt(0.28, bend - 5)} ${pt(0, -base)}Z`,
        );
      });
      if (target || reach > 0.01 || Math.abs(speed) > 0.01)
        frame = requestAnimationFrame(draw);
      else {
        frame = 0;
        paths.forEach((p) => p.removeAttribute("d"));
      }
    }
    function leave() {
      if (attached) returning = true;
      target = 0;
      el.classList.remove("hunting");
      attached = false;
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left,
        py = e.clientY - rect.top;
      const d = Math.hypot(
        Math.max(0, -px, px - rect.width),
        Math.max(0, -py, py - rect.height),
      );
      if (d > (attached ? 158 : 136)) {
        leave();
        return;
      }
      returning = false;
      el.classList.remove("impact");
      x = px;
      y = py;
      if (d < 52) attached = true;
      target = attached ? 1 : (136 - d) / 118;
      el.classList.add("hunting");
      glove.style.transform = "translate(" + (x - 5) + "px," + (y - 2) + "px)";
      if (!frame) frame = requestAnimationFrame(draw);
    }
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("scroll", leave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("scroll", leave);
    };
  }, []);
  return (
    <Link ref={link} href="/contact" className="hire">
      <svg aria-hidden className="ink">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} />
        ))}
      </svg>
      <b>
        Hire Srinivas <u aria-hidden />
      </b>
      <svg
        className="glove"
        aria-hidden
        width="26"
        height="28"
        viewBox="0 0 58 63"
      >
        <g
          stroke="#0a0909"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="white"
        >
          <path d="M15 47C11 44 0 32 3 27Q6 22 14 30L7 10C4 1 15 0 18 8L23 21C22 11 32 11 34 19Q41 13 45 23Q54 20 54 32Q54 43 47 49L18 54Z" />
          <path d="M19 48L46 44Q53 43 52 53L22 59Q15 60 16 52Z" />
          <path
            d="M23 20L25 26M34 19L35 25M45 23L45 28M15 30Q22 30 24 37"
            fill="none"
          />
        </g>
      </svg>
    </Link>
  );
}
