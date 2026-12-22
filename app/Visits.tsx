"use client";
import { createContext, useEffect, useState, useContext } from "react";
const Count = createContext<number | null>(null);
let request: Promise<number | null> | undefined;
function source() {
  const tag = new URLSearchParams(location.search)
    .get("utm_source")
    ?.trim()
    .toLowerCase();
  if (tag)
    return ["linkedin", "google", "github", "bing", "email", "resume"].includes(
      tag,
    )
      ? tag
      : "other";
  if (!document.referrer) return "direct";
  const host = new URL(document.referrer).hostname;
  if (host === location.hostname) return "direct";
  if (/(^|\.)google\.(com|ca|co\.uk|co\.in)$/.test(host)) return "google";
  if (/(^|\.)linkedin\.com$|^lnkd\.in$/.test(host)) return "linkedin";
  if (/(^|\.)github\.com$/.test(host)) return "github";
  if (/(^|\.)bing\.com$/.test(host)) return "bing";
  return "other";
}
export function Visits({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    function record() {
      if (document.visibilityState !== "visible") return;
      document.removeEventListener("visibilitychange", record);
      request ??= fetch("/api/visits", {
        method: "POST",
        referrerPolicy: "no-referrer",
        headers: { "X-Visit-Source": source() },
      })
        .then(async (r) => (r.ok ? (await r.json()).total : null))
        .catch(() => null);
      request.then(setCount);
    }
    document.addEventListener("visibilitychange", record);
    record();
    return () => document.removeEventListener("visibilitychange", record);
  }, []);
  return <Count.Provider value={count}>{children}</Count.Provider>;
}
export function VisitTotal() {
  const count = useContext(Count);
  if (count === null) return null;
  return (
    <div className="visit-total">
      {count.toLocaleString("en-CA")} site {count === 1 ? "visit" : "visits"}
    </div>
  );
}
