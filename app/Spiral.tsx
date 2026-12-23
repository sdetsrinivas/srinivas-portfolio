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
    const phone = matchMedia("(max-width: 760px)");
    function draw() {
      const { top, height, bottom } = section.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const mobile = phone.matches;
      const bounds = el.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      // Fit extra turns into the timeline while keeping the ball circular.
      const width = mobile ? Math.round(bounds.width * 2) : 1200;
      const pixels = mobile ? Math.round(bounds.height * 2) : 1800;
      if (el.width !== width || el.height !== pixels) {
        el.width = width;
        el.height = pixels;
      }
      const scale = width / 600;
      const trackHeight = pixels / scale;
      const lastRail = mobile ? 2 * Math.round(trackHeight / 730) : 6;
      const pitch = mobile
        ? (trackHeight - 175) / ((lastRail + 1) * Math.PI)
        : 48;
      const depth = mobile ? pitch * 1.45 : 69;
      const origin = mobile ? 110 + (pitch * Math.PI) / 2 : 135;
      const progress = mobile
        ? (innerHeight * 0.5 - bounds.top) / bounds.height
        : (innerHeight * 0.45 - top) / (height - innerHeight * 0.1);
      const p = motion.matches ? 0.45 : Math.min(1, Math.max(0, progress));
      const angle = mobile
        ? (p * (lastRail + 1) - 0.5) * Math.PI
        : p * 4 * Math.PI - 1;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, 600, trackHeight);
      const point = (t: number) =>
        [
          300 + 230 * Math.sin(t),
          origin + pitch * t + depth * Math.cos(t),
        ] as const;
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
      for (let i = mobile ? 1 : -1; i < lastRail; i += 2) rail(i);
      if (Math.cos(angle) < 0) ball();
      for (let i = 0; i <= lastRail; i += 2) rail(i);
      if (Math.cos(angle) >= 0) ball();
    }
    const observer = new ResizeObserver(draw);
    observer.observe(el);
    draw();
    window.addEventListener("scroll", draw);
    window.addEventListener("resize", draw);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", draw);
    };
  }, []);
  return <canvas ref={ref} width={1200} height={1800} aria-hidden />;
}
