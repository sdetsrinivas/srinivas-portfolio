"use client";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import Nav from "./Nav";
import Hire from "./Hire";
const Spiral = dynamic(() => import("./Spiral"), { ssr: false });
const history = [
  [
    "Jun 2019 — Dec 2026",
    "Sedin Technologies",
    "QA Analyst & Senior SDET",
    "Fredericton, Canada",
  ],
  [
    "Aug 2018 — May 2019",
    "Centennial College",
    "PGDM in Project Management",
    "Toronto, Canada",
  ],
  [
    "Jun 2015 — Aug 2018",
    "Accenture",
    "Software Analyst & QA Engineer",
    "Bangalore, India",
  ],
  [
    "May 2011 — Aug 2015",
    "Thiagarajar College of Engineering",
    "BE in Electronics and Communication Engineering",
    "Madurai, India",
  ],
];
const topics = [
  [
    "Coverage over counts.",
    "Across healthcare, e-commerce and music, I start with what could go wrong for the person using the product. I introduced in-sprint automation and a review checklist to keep the team focused on those risks.",
  ],
  [
    "Build it to grow.",
    "I design scalable UI and API frameworks in Playwright and TypeScript. I use APIs to set up test data and keep browser tests focused on what the user sees. My toolkit also includes WebdriverIO, Selenium WebDriver, Postman, REST Assured, Java and Python.",
  ],
  [
    "A retry isn’t a fix.",
    "I set clear ownership for CI failures and built custom Allure reports. When a test fails only in CI, I compare traces, timing and test data. I reduced flaky tests by 80% and brought smoke test flakiness close to zero.",
  ],
  [
    "Who tests the chatbot?",
    "I built a demo app to test an AI chatbot. In my development work I use GitHub Copilot, Claude Code and Codex alongside Playwright MCP, CLI and agents. I review generated tests with the same question I ask a teammate. What would make this test fail?",
  ],
];
export default function Home() {
  const [fixed, set] = useState(false);
  return (
    <main>
      <section className="intro">
        <Nav />
        <div className="hero">
          <div className="lead">
            <strong>
              Srinivas Viswanathan <i>/</i> Quality Engineering Architect
            </strong>
            <h1>
              I question
              <br />
              everything.
              <br />
              <em>Professionally.</em>
            </h1>
            <p>
              10+ years in quality engineering. I review code and build test
              automation with Playwright and TypeScript.
            </p>
          </div>
          <Link className="art" href="/contact" aria-label="Play with my tools">
            <Image
              priority
              src="/hero.png"
              alt="Orange mascot balanced on TypeScript and Playwright toys"
              width="1280"
              height="1280"
              sizes="(max-width:760px) 85vw, 45vw"
            />
          </Link>
        </div>
        <a href="#review" className="down" aria-label="Scroll to code review">
          ↓
        </a>
        <div className="stats">
          {[
            ["<20 min", "CI feedback per PR"],
            ["30%", "less UI regression time"],
            ["80%", "fewer flaky tests"],
          ].map(([v, l]) => (
            <div key={v}>
              <b>{v}</b>
              {l}
            </div>
          ))}
        </div>
      </section>
      <section id="review">
        <div>
          <small>Code review</small>
          <h2>
            LGTM is
            <br />
            earned<span>.</span>
          </h2>
          <p>
            This checkout test passes even when the payment fails. Can you spot
            why?
          </p>
        </div>
        <article>
          <strong>checkout.spec.ts</strong>
          <pre>
            {'await page.getByRole("button", {\n  name: "Pay"\n}).click();\n\n'}
            <mark className={fixed ? "good" : ""}>
              {fixed
                ? 'await expect(\n  page.getByText("Payment successful")\n).toBeVisible();'
                : "await page.waitForTimeout(3000);"}
            </mark>
          </pre>
          <p aria-live="polite">
            {fixed
              ? "Now the test waits for confirmation and fails if it never appears."
              : "Three seconds passed. Did the payment go through?"}
          </p>
          <button onClick={() => set(!fixed)}>
            {fixed ? "Show original" : "Reveal my fix"}
          </button>
        </article>
      </section>
      <section className="topics">
        <small>How I work</small>
        {topics.map(([title, copy]) => (
          <details key={title}>
            <summary>{title}</summary>
            <p>{copy}</p>
          </details>
        ))}
      </section>
      <section className="journey">
        <div>
          <small>Experience & education</small>
          <h2>Rewind a little.</h2>
          {history.map(([date, title, role, city]) => (
            <div key={date} className="job">
              <strong>{date}</strong>
              <h3>{title}</h3>
              {role}
              <br />
              {city}
            </div>
          ))}
          <small>Credentials</small>
          <p>
            ISTQB Certified Tester
            <br />
            AWS Cloud Foundations certificate
          </p>
        </div>
        <aside>
          <Spiral />
        </aside>
      </section>
      <footer id="hire">
        <h2>
          What are we shipping <em>next?</em>
        </h2>
        <Hire />
      </footer>
    </main>
  );
}
