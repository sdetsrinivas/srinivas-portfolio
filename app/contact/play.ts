import {
  Engine,
  Bodies,
  Body,
  Sleeping,
  Composite,
  Query,
  Vector,
} from "matter-js";
const stack = [
  "Playwright",
  "TypeScript",
  "Java",
  "Python",
  "Postman",
  "Selenium",
  "WebdriverIO",
  "Jenkins",
  "GitHub Actions",
  "CircleCI",
  "Docker",
  "AWS",
  "Jira",
  "Confluence",
  "Claude Code",
  "GitHub Copilot",
  "MCP",
  "Sauce Labs",
  "SQL",
  "REST Assured",
  "Allure",
  "Codex",
  "Xray",
  "PhraseApp",
];
const aliases: Record<string, string> = {
  AWS: "amazonwebservices",
  "Claude Code": "claude",
  MCP: "modelcontextprotocol",
  SQL: "mysql",
};
export function play(box: HTMLElement) {
  const engine = Engine.create({ enableSleeping: true });
  let items: Body[] = [],
    drag: Body | undefined,
    offset: Vector,
    last = 0,
    velocity = { x: 0, y: 0 },
    paused = false,
    frame = 0;
  const nodes = stack.map((name) => {
    const el = document.createElement("button");
    el.className = "toy";
    const key = aliases[name] || name.toLowerCase().replaceAll(" ", "");
    if (
      !["Allure", "REST Assured", "Codex", "Xray", "PhraseApp", "SQL"].includes(
        name,
      )
    ) {
      const img = new Image();
      img.alt = "";
      img.src = "/" + key + ".svg";
      el.append(img);
    } else {
      const logo = document.createElement("b");
      logo.textContent =
        {
          Allure: "◉",
          "REST Assured": "{ }",
          Codex: ">_",
          Xray: "X",
          PhraseApp: "P",
          SQL: "⛁",
        }[name] || "";
      el.append(logo);
    }
    el.append(name);
    box.append(el);
    return el;
  });
  function layout() {
    drag = undefined;
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    const w = box.clientWidth,
      h = box.clientHeight;
    const size = Math.min(148, Math.sqrt((w * h * 0.175) / stack.length));
    const cols = Math.max(2, Math.floor(w / (size * 1.54)));
    const wall = (x: number, y: number, a: number, b: number) =>
      Bodies.rectangle(x, y, a, b, { isStatic: true });
    items = nodes.map((el, i) => {
      const s = size * (i < 2 ? 1.48 : 1);
      el.style.width = el.style.height = s + "px";
      el.style.fontSize = s * 0.119 + "px";
      const lane = i % cols;
      const row = Math.floor(i / cols);
      const body = Bodies.rectangle(
        ((lane + 0.5) * w) / cols,
        -size * (1 + row * 2.35 + Math.random() * 0.72),
        s,
        s,
        {
          chamfer: { radius: s * 0.22 },
          restitution: 0.59,
          frictionAir: 0.009,
          angle: (Math.random() - 0.5) * 0.8,
        },
      );
      Body.setVelocity(body, { x: Math.random() * 2 - 1, y: 1 });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.06);
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          Sleeping.set(body, false);
          Body.setVelocity(body, { x: 3, y: -13 });
        }
      };
      return body;
    });
    Composite.add(engine.world, [
      ...items,
      wall(w / 2, h + 50, w + 200, 100),
      wall(-50, 0, 100, h * 8),
      wall(w + 50, 0, 100, h * 8),
    ]);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let i = 0; i < 200; i++) Engine.update(engine, 1000 / 60);
    paint();
  }
  function paint() {
    items.forEach(
      ({ position: { x, y }, angle }, i) =>
        (nodes[i].style.transform =
          "translate(" +
          x +
          "px," +
          y +
          "px) translate(-50%,-50%) rotate(" +
          angle +
          "rad)"),
    );
  }
  let carry = 0;
  const step = 1000 / 60;
  function tick(t: number) {
    carry += paused ? 0 : Math.min(t - last, 65);
    last = t;
    while (carry >= step) {
      Engine.update(engine, step);
      carry -= step;
      for (const b of items) {
        if (b.isStatic) continue;
        if (b.bounds.min.y < 0 && b.velocity.y < 0) {
          Body.setVelocity(b, { x: b.velocity.x, y: -b.velocity.y * 0.65 });
        }
      }
    }
    if (!paused) paint();
    frame = requestAnimationFrame(tick);
  }
  function point(e: PointerEvent) {
    const r = box.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  let pointer: number | undefined,
    movedAt = 0;
  box.onpointerdown = (e) => {
    if (paused || pointer !== undefined) return;
    pointer = e.pointerId;
    box.setPointerCapture(pointer);
    box.classList.add("gripping");
    const p = point(e);
    drag =
      items[nodes.indexOf((e.target as HTMLElement).closest("button")!)] ||
      Query.point(items, p)[0];
    if (!drag) return;
    offset = Vector.sub(drag.position, p);
    velocity = { x: 0, y: 0 };
    movedAt = e.timeStamp;
    Sleeping.set(drag, false);
    Body.setStatic(drag, true);
  };
  box.onpointermove = (e) => {
    if (e.pointerId !== pointer) return;
    const p = point(e);
    if (drag) {
      const dest = Vector.add(p, offset);
      const margin = (drag.bounds.max.x - drag.bounds.min.x) / 2;
      dest.x = Math.min(box.clientWidth - margin, Math.max(margin, dest.x));
      dest.y = Math.min(box.clientHeight - margin, Math.max(margin, dest.y));
      const delta = Vector.sub(dest, drag.position);
      velocity = Vector.add(
        Vector.mult(velocity, 0.35),
        Vector.mult(delta, 10 / Math.max(6, e.timeStamp - movedAt)),
      );
      movedAt = e.timeStamp;
      Body.setPosition(drag, dest);
      paint();
    } else {
      for (const b of items) {
        if (
          Vector.magnitude(Vector.sub(b.position, p)) >
          nodes[0].offsetWidth * 0.86
        )
          continue;
        Sleeping.set(b, false);
        Body.setVelocity(b, {
          x: Math.max(-13, Math.min(13, e.movementX)),
          y: -10,
        });
        Body.setAngularVelocity(b, e.movementX > 0 ? 0.12 : -0.12);
      }
    }
  };
  function release(e?: PointerEvent) {
    if (e && pointer !== e.pointerId) return;
    box.classList.remove("gripping");
    pointer = undefined;
    if (!drag) return;
    Body.setStatic(drag, false);
    Sleeping.set(drag, false);
    const speed = Vector.magnitude(velocity);
    const impulse =
      e && e.timeStamp - movedAt > 100
        ? { x: 0, y: 0 }
        : speed < 1
          ? { x: 2, y: -12 }
          : Vector.mult(velocity, Math.min(1, 24 / speed));
    Body.setVelocity(drag, impulse);
    Body.setAngularVelocity(drag, impulse.x * 0.012);
    drag = undefined;
  }
  box.onlostpointercapture = box.onpointerup = box.onpointercancel = release;
  function shuffle() {
    for (const b of items) {
      Sleeping.set(b, false);
      Body.setVelocity(b, {
        x: Math.random() * 16 - 8,
        y: -8 - Math.random() * 11,
      });
      Body.setAngularVelocity(b, Math.random() * 0.25 - 0.125);
    }
  }
  function toggle() {
    release();
    paused = !paused;
  }
  box.addEventListener("toggle", toggle);
  box.addEventListener("shuffle", shuffle);
  const obs = new ResizeObserver(layout);
  obs.observe(box);
  tick(0);
  return () => {
    obs.disconnect();
    cancelAnimationFrame(frame);
    box.removeEventListener("shuffle", shuffle);
    box.removeEventListener("toggle", toggle);
    box.replaceChildren();
  };
}
