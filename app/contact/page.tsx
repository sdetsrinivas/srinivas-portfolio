"use client";
import { useEffect, useState, useRef } from "react";
import Actions from "./Actions";
import Nav from "../Nav";
import { play } from "./play";
const lines = [
  "Let’s talk business",
  "Your QA search ends here",
  "Got a challenge?",
  "Let’s build it right",
];
export default function Contact() {
  const [index, next] = useState(0),
    [paused, set] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => play(box.current!), []);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = setInterval(() => next((i) => (i + 1) % lines.length), 6000);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <main className="contact">
      <Nav contact />
      <div className="copy">
        <strong>
          Srinivas Viswanathan <i>/</i> Quality Engineering Architect
        </strong>
        <h1 key={index} style={{ fontSize: index === 1 ? "6.6vw" : undefined }}>
          {lines[index]}
          {index !== 2 && <span>.</span>}
        </h1>
        <p>
          Based in Fredericton, NB. Remote preferred. Open to roles across
          Canada and the US.
        </p>
        <Actions />
      </div>
      <div className="pit" ref={box} aria-label="Technology playground" />
      <div className="controls">
        <button
          onClick={() => box.current?.dispatchEvent(new Event("shuffle"))}
        >
          Shuffle
        </button>
        <button
          onClick={() => {
            box.current?.dispatchEvent(new Event("toggle"));
            set(!paused);
          }}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <em className="hint">Go on, throw one</em>
    </main>
  );
}
