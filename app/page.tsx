"use client";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import Nav from "./Nav";
import { VisitTotal } from "./Visits";
import { profile } from "./seo";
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
    "I’ve tested healthcare, e-commerce, music and enterprise applications. Before adding a test, I ask what risk we’d miss without it. I introduced in-sprint automation and a code review checklist so we could catch fragile assumptions early. I invest that time up front so each test stays reliable and earns its place in the suite.",
  ],
  [
    "Build it to grow.",
    "I design scalable UI and API frameworks in Playwright and TypeScript. I use APIs to set up test data and keep browser tests focused on what the user sees. My toolkit also includes WebdriverIO, Selenium WebDriver, Postman, REST Assured, Java and Python.",
  ],
  [
    "A retry isn’t a fix.",
    "When a test passes on retry, I still want to know why it failed the first time. I compare traces, timing and test data across CI runs. I also built custom Allure reports and made sure each failure had an owner. I cut the number of flaky tests in the regression suite by 80% and brought smoke test flakiness close to zero.",
  ],
  [
    "Who tests the chatbot?",
    "A chatbot can say the same thing a dozen ways. In the demo app I built, I tested whether the answer was accurate even when the wording changed. I used an LLM as a judge to automatically compare responses with reference answers, check whether the source material supported each claim and flag possible hallucinations.",
  ],
];
export default function Home() {
  const [fixed, set] = useState(false);
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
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
            ["80%", "fewer flaky regression tests"],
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
            {title === "Who tests the chatbot?" && (
              <p>
                For AI-assisted development, I use GitHub Copilot, Claude Code
                and Codex alongside Playwright MCP, CLI and agents.
              </p>
            )}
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
        <p className="availability">
          I’m based in Fredericton, New Brunswick, Canada. I’m open to Senior
          SDET and Quality Engineering Architect roles across Canada and the US,
          with a preference for remote work.
        </p>
        <Hire />
        <VisitTotal />
      </footer>
    </main>
  );
}
