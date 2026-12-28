import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  loadSchedule,
  releaseState,
  validate,
  workspaceRoot,
} from "./release.mjs";

/**
 * Writes public/llms.txt (https://llmstxt.org): a short map of the site for AI
 * assistants. Like the sitemap, it lists only English pages that are live on
 * this build's release date, so it never points at a page that answers 404.
 */
const siteUrl = "https://miraathguide.com";
const outPath = resolve(workspaceRoot, "public/llms.txt");

const schedule = loadSchedule();
validate(schedule);
const release = releaseState(undefined, schedule);
const gated = new Set(release.gated);
const released = new Set(release.released);
const isLive = (path) => !gated.has(path) || released.has(path);

const unquote = (raw) => raw.replace(/\\(['"\\])/g, "$1");
const field = (block, name) => {
  const match = block.match(
    new RegExp(`^\\s{4}${name}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1,`, "ms"),
  );
  return match ? unquote(match[2]) : null;
};

/** Title and one-line description of every entry in a data file, in file order. */
const entries = (relativePath, hub) => {
  const source = readFileSync(resolve(workspaceRoot, relativePath), "utf8");
  const blocks = source.split(/^\s{4}slug:/m).slice(1);
  return blocks.map((rest) => {
    const block = `    slug:${rest}`;
    const slug = field(block, "slug");
    return {
      path: `${hub}/${slug}`,
      title: field(block, "metaTitle") ?? field(block, "title"),
      description: field(block, "metaDescription") ?? field(block, "summary"),
    };
  });
};

const line = ({ path, title, description }) =>
  `- [${title.replace(/\s*\|\s*Miraath Guide$/, "")}](${siteUrl}${path})${description ? `: ${description}` : ""}`;

const section = (heading, items) => {
  const live = items.filter((item) => isLive(item.path));
  return live.length ? `## ${heading}\n\n${live.map(line).join("\n")}\n` : "";
};

const core = [
  {
    path: "/calculator",
    title: "Islamic inheritance calculator",
    description:
      "Free step-by-step calculator that divides an estate among Muslim heirs by Hanafi rules and shows each share as a fraction, a percentage and an amount.",
  },
  {
    path: "/",
    title: "Home",
    description:
      "What Miraath Guide does, the main shares at a glance and common questions.",
  },
  {
    path: "/learn",
    title: "Faraid lessons",
    description:
      "Lessons on Islamic inheritance, from the basic rules to awl and radd.",
  },
  {
    path: "/guides",
    title: "Guides",
    description:
      "Guides to one heir's share at a time: wife, husband, daughter, siblings.",
  },
  {
    path: "/common-cases",
    title: "Worked family cases",
    description: "Real family situations worked through share by share.",
  },
  {
    path: "/inheritance-guide",
    title: "Islamic inheritance starter kit",
    description:
      "Free 36-page Islamic inheritance guide PDF (Hanafi): 7 worked examples, 9 fillable worksheets and an estate checklist.",
  },
];

const reference = [
  {
    path: "/glossary",
    title: "Glossary",
    description:
      "Islamic inheritance terms in plain English with the Arabic: asabah, ashab al-furud, hajb, kalalah, awl, radd and more.",
  },
  {
    path: "/sources",
    title: "Sources",
    description:
      "The Qur'an verses (4:11, 4:12, 4:176) and hadith behind each rule.",
  },
  {
    path: "/methodology",
    title: "Methodology",
    description:
      "The Hanafi rules behind the calculator: blocking, fixed shares, the residue, awl, radd and 20 classical test cases.",
  },
  {
    path: "/about",
    title: "About",
    description:
      "Who builds Miraath Guide, how its rules are sourced and tested, and how to report an error.",
  },
];

const text = `# Miraath Guide

> Miraath Guide is a free educational Islamic inheritance (Faraid) calculator and guide based on the Hanafi school. It explains who inherits, each heir's Qur'anic share, and how blocking (hajb), awl and radd work, with worked examples. It is not a fatwa service: complex or disputed estates should be checked with a qualified scholar.

${[
  section("Start here", core),
  section("Guides", entries("src/app/data/guides/guides.data.ts", "/guides")),
  section("Lessons", entries("src/app/data/lessons/lessons.data.ts", "/learn")),
  section(
    "Worked cases",
    entries("src/app/data/common-cases/common-cases.data.ts", "/common-cases"),
  ),
  section("Reference", reference),
]
  .filter(Boolean)
  .join("\n")}`;

writeFileSync(outPath, text, "utf8");
console.log(`Wrote ${outPath} for ${release.date}`);
