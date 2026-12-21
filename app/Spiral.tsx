import { useEffect, useRef } from "react";
// Project a helix into the viewport. Paint the far half first so the ball
// passes behind the near rail on every revolution.
export default function Spiral() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d")!,
      section = el.closest("section")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      const { top, height, bottom } = section.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const p = motion.matches
        ? 0.45
        : Math.min(
            1,
            Math.max(
              0,
              (innerHeight * 0.45 - top) / (height - innerHeight * 0.1),
            ),
          );
      const angle = p * 4 * Math.PI - 1;
      const scale = el.width / 600;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, 600, 900);
      const point = (t: number) =>
        [300 + 230 * Math.sin(t), 135 + 48 * t + 69 * Math.cos(t)] as const;
      function rail(i: number) {
        const start = (i - 0.5) * Math.PI;
        const path = new Path2D();
        for (let k = 0; k <= 100; k++)
          path.lineTo(...point(start + (k * Math.PI) / 100));
        const g = ctx.createLinearGradient(40, 0, 560, 0);
        [
          "#001373",
          "#0044ff",
          "#628fff",
          "#073ffb",
          "#0024ba",
          "#001683",
          "#105fff",
        ].forEach((c, j) => g.addColorStop(j / 6, c));
        ctx.lineCap = "round";
        for (const [y, w, color] of [
          [21, 57, g],
          [0, 57, "#406eff"],
          [-2, 49, "#082bc1"],
          [-2, 38, "#001885"],
        ] as const) {
          ctx.save();
          ctx.translate(0, y);
          ctx.strokeStyle = color;
          ctx.lineWidth = w;
          ctx.stroke(path);
          ctx.restore();
        }
      }
      function ball() {
        let [x, y] = point(angle);
        ctx.save();
        ctx.translate(x, y - 40);
        function orb(a: number, b: number, r: number, colors: string[]) {
          const g = ctx.createRadialGradient(
            a - r * 0.37,
            b - r * 0.6,
            0,
            a,
            b,
            r,
          );
          colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(a, b, r, 0, 7);
          ctx.fill();
        }
        orb(0, 0, 56, ["#fff3bd", "#ff8400", "#ff4500", "#d52700", "#9c1b00"]);
        for (let x of [-26, 11]) {
          orb(x, -7, 20, ["white", "white", "#b4a9a0"]);
          orb(x - 6, -4, 10, ["white", "#171212", "black"]);
        }
        ctx.restore();
      }
      for (let i = -1; i < 7; i += 2) rail(i);
      if (Math.cos(angle) < 0) ball();
      for (let i = 0; i <= 6; i += 2) rail(i);
      if (Math.cos(angle) >= 0) ball();
    }
    draw();
    window.addEventListener("scroll", draw);
    window.addEventListener("resize", draw);
    return () => {
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", draw);
    };
  }, []);
  return <canvas ref={ref} width={1200} height={1800} aria-hidden />;
}
