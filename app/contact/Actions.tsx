import { useState, useEffect, type MouseEvent } from "react";
import "./actions.css";

export default function Actions() {
  const [style, choose] = useState("sticker");
  useEffect(() => {
    const option = new URLSearchParams(location.search).get("style");
    if (option === "glass" || option === "ink") choose(option);
  }, []);
  function send(e: MouseEvent<HTMLAnchorElement>) {
    if (
      e.shiftKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const a = e.currentTarget;
    if (a.classList.contains("launch")) {
      e.preventDefault();
      return;
    }
    // Keep the native mailto action inside the trusted click on mobile.
    a.classList.add("launch");
    window.setTimeout(() => a.classList.remove("launch"), 950);
    if (matchMedia("(pointer:fine)").matches) {
      e.preventDefault();
      window.setTimeout(() => {
        if (a.isConnected) window.location.href = a.href;
      }, 450);
    }
  }
  return (
    <div className={"actions " + style}>
      <a className="mail" href="mailto:contact@hiresrinivas.com" onClick={send}>
        <svg
          aria-hidden
          viewBox="0 0 40 40"
          className="plane"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        >
          <path fill="#fff9ef" d="M3 17 37 4 26 36l-9-11-6 6 1-10Z" />
          <path fill="#ff9565" d="m12 21 25-17-20 21-6 6Z" />
          <path fill="#ff571c" d="M17 25 37 4 26 36Z" />
        </svg>
        Email
      </a>
      <a
        className="network"
        href="https://www.linkedin.com/in/srinivas-viswanathan/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg aria-hidden viewBox="0 0 32 32" className="badge">
          <rect width="32" height="32" rx="6" fill="#0a66c2" />
          <g fill="white">
            <circle cx="8" cy="8" r="2.6" />
            <path d="M6 12h4v14H6zm7 0h4v2q1.5-2.5 4.7-2.5 5.3 0 5.3 6.5v8h-4.4v-7.5q0-3-2.4-3-3 0-3 3.5v7H13Z" />
          </g>
        </svg>
        LinkedIn
      </a>
    </div>
  );
}
