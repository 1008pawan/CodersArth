import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import mediaRecords from "../data/media.json";
import { SiteLink } from "./site-shell";
import { Spot } from "./fx";

const media = mediaRecords;
const MONTHS =
  "January|February|March|April|May|June|July|August|September|October|November|December";

const CONTACT_SERVICES = [
  "Custom Software Development",
  "Web Application Development",
  "Mobile App Development",
  "AI and Workflow Automation",
  "CRM, ERP or MIS Platform",
  "Cloud and DevOps Services",
  "Government and E-Governance Solution",
  "Existing Application Support",
  "Technical Consultation",
  "General Business Enquiry",
];

const CONSULT_SERVICES = [
  "Web Application Development",
  "Mobile App Development",
  "UI/UX Design",
  "Custom Software Development",
  "CRM Development",
  "Digital Marketing",
  "Other",
];

function cleanText(value) {
  return value
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(body) {
  return body
    .replace(/\\+[ \t]*\r?\n/g, " ")
    .replace(/\r\n/g, "\n")
    .replace(
      new RegExp(`([a-z])(?=(?:${MONTHS})\\s+\\d{1,2},\\s+20\\d{2})`, "g"),
      "$1 ",
    )
    .replace(/(\d+[A-Za-z]*\+?)(?=[A-Z][a-z])/g, "$1 ")
    .replace(/Weekly(?=New\b)/g, "Weekly ")
    .replace(/([a-z])Most Popular/g, "$1 Most Popular")
    .replace(/([a-z])(?=No commitment|Response within)/g, "$1 ")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

function isEyebrow(text) {
  if (!text || text.length > 40) return false;
  if (/[.?!]$/.test(text) || /\d/.test(text) || /[[\]]/.test(text)) return false;
  return text.split(/\s+/).length <= 5;
}

function takeLinks(line) {
  const items = [];
  const rest = line
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => {
      items.push({ text: cleanText(text), href });
      return "";
    })
    .trim();
  return items.length && !rest ? items : null;
}

function tokenize(body) {
  const lines = normalize(body).split("\n");
  const tokens = [];

  for (let index = 0; index < lines.length; index += 1) {
    const raw = lines[index].trim();
    if (!raw) continue;

    const heading = raw.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      let text = cleanText(heading[2]);
      const next = lines[index + 1]?.trim() ?? "";
      if (
        next &&
        !/^[#>\-*!]/.test(next) &&
        !next.startsWith("[") &&
        next.length < 80 &&
        (next.startsWith("&") ||
          /^[a-z]/.test(next) ||
          /^(That|And|With)\b/.test(next))
      ) {
        text = cleanText(`${text} ${next}`);
        index += 1;
      }
      tokens.push({ type: "h", level: heading[1].length, text });
      continue;
    }

    const image = raw.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      tokens.push({ type: "img", alt: cleanText(image[1]), src: image[2] });
      continue;
    }

    const links = takeLinks(raw);
    if (links) {
      tokens.push({ type: "links", items: links });
      continue;
    }

    if (raw.startsWith(">")) {
      tokens.push({ type: "quote", text: cleanText(raw.replace(/^>\s?/, "")) });
      continue;
    }

    if (/^[-*]\s+/.test(raw)) {
      tokens.push({ type: "li", text: cleanText(raw.replace(/^[-*]\s+/, "")) });
      continue;
    }

    tokens.push({ type: "text", text: cleanText(raw) });
  }

  return tokens;
}

function parsePage(body) {
  const tokens = tokenize(body);
  let index = 0;
  let eyebrow = "";

  if (
    tokens[0]?.type === "text" &&
    isEyebrow(tokens[0].text) &&
    tokens[1]?.type === "h"
  ) {
    eyebrow = tokens[0].text;
    index = 1;
  }

  let title = "";
  if (tokens[index]?.type === "h" && tokens[index].level === 1) {
    title = tokens[index].text;
    index += 1;
  }

  const hero = [];
  while (
    index < tokens.length &&
    !(tokens[index].type === "h" && tokens[index].level <= 3)
  ) {
    hero.push(tokens[index]);
    index += 1;
  }

  const sections = [];
  while (index < tokens.length) {
    let sectionEyebrow = "";
    if (
      tokens[index]?.type === "text" &&
      isEyebrow(tokens[index].text) &&
      tokens[index + 1]?.type === "h"
    ) {
      sectionEyebrow = tokens[index].text;
      index += 1;
    }

    if (tokens[index]?.type !== "h") {
      const stray = [];
      while (index < tokens.length && tokens[index].type !== "h") {
        stray.push(tokens[index]);
        index += 1;
      }
      if (stray.length) {
        sections.push({ eyebrow: sectionEyebrow, title: "", nodes: stray });
      }
      continue;
    }

    const heading = tokens[index];
    index += 1;
    const nodes = [];
    while (index < tokens.length) {
      const token = tokens[index];
      if (token.type === "h" && token.level <= 3) break;
      if (
        token.type === "text" &&
        isEyebrow(token.text) &&
        tokens[index + 1]?.type === "h" &&
        tokens[index + 1].level <= 3
      ) {
        break;
      }
      nodes.push(token);
      index += 1;
    }
    sections.push({
      eyebrow: sectionEyebrow,
      title: heading.text,
      nodes,
    });
  }

  return { eyebrow, title, hero, sections };
}

function imageSrc(src) {
  if (!src) return "";
  return media[src] || src;
}

function Rich({ text, gradient = false }) {
  const nodes = [];
  const pattern =
    /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|_([^_]+)_|\*([^*]+)\*/g;
  let last = 0;
  let match = pattern.exec(text);
  let key = 0;

  while (match) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1]) {
      nodes.push(
        <SiteLink
          key={key}
          href={match[2]}
          className="text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-accent"
        >
          {match[1]}
        </SiteLink>,
      );
    } else {
      const value = match[3] || match[4] || match[5];
      nodes.push(
        gradient ? (
          <span key={key} className="text-gradient">
            {value}
          </span>
        ) : (
          <strong key={key} className="font-semibold text-foreground">
            {value}
          </strong>
        ),
      );
    }
    key += 1;
    last = match.index + match[0].length;
    match = pattern.exec(text);
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
      {children}
    </span>
  );
}

function ActionLink({ item, primary = false, className = "" }) {
  const style = primary
    ? "group inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
    : "glass inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition-colors hover:bg-secondary";

  return (
    <SiteLink href={item.href} className={`${style} ${className}`}>
      <Rich text={item.text} />
      {primary ? (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      ) : null}
    </SiteLink>
  );
}

function isButtonLink(item) {
  return item.text.length <= 48 && !item.text.includes("**");
}

function isChip(text) {
  if (/^★+$/.test(text)) return true;
  if (text.length > 34 || /[.?!]$/.test(text)) return false;
  return text.split(/\s+/).length <= 5;
}

function articleFromLink(item) {
  const text = item.text.replace(/\s+/g, " ").trim();
  const titled = text.match(/^(.*?)\*\*([^*]+)\*\*\s*(.*)$/);
  if (!titled) return null;
  const before = titled[1].trim();
  const dateMatch = before.match(
    new RegExp(`^(.*?)((?:${MONTHS})\\s+\\d{1,2},\\s+20\\d{2})$`),
  );
  const after = titled[3].trim();
  const tail = after.match(/^(.*)\s([A-Z]{2})\s(.+)$/);
  const whoAndTime = (tail?.[3] ?? "").match(/^(.*?)\s+(\d+\s+min\b.*)$/);
  const who = whoAndTime?.[1] || tail?.[3] || "";
  const words = who.split(/\s+/).filter(Boolean);
  const name = words.length > 2 ? words.slice(0, 2).join(" ") : who;
  const role = words.length > 2 ? words.slice(2).join(" ") : "";

  return {
    href: item.href,
    category: dateMatch ? dateMatch[1].trim() : before,
    date: dateMatch ? dateMatch[2] : "",
    title: titled[2].trim(),
    excerpt: (tail?.[1] || after).trim(),
    initials: tail?.[2] || "",
    name,
    role,
    time: whoAndTime?.[2] || "",
  };
}

function ArticleCard({ article, featured = false }) {
  const move = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <SiteLink
      href={article.href}
      onMouseMove={move}
      className={`spot glass flex h-full flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 ${featured ? "md:p-8" : ""}`}
    >
      <div className="relative flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
        {article.category ? <span>{article.category}</span> : null}
        {article.date ? (
          <span className="text-muted-foreground">{article.date}</span>
        ) : null}
      </div>
      <h3 className="relative mt-4 font-display text-2xl font-semibold tracking-tight">
        {article.title}
      </h3>
      {article.excerpt ? (
        <p className="relative mt-3 flex-1 leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
      ) : null}
      <div className="relative mt-6 flex items-center gap-3 border-t border-border pt-4">
        {article.initials ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-primary-foreground">
            {article.initials}
          </span>
        ) : null}
        <span className="min-w-0 flex-1">
          {article.name ? <span className="block font-semibold">{article.name}</span> : null}
          {article.role ? (
            <span className="block text-sm text-muted-foreground">{article.role}</span>
          ) : null}
        </span>
        {article.time ? (
          <span className="text-xs text-muted-foreground">{article.time}</span>
        ) : (
          <ArrowUpRight className="size-4 text-accent" />
        )}
      </div>
    </SiteLink>
  );
}

function linkButtons(items) {
  const buttons = items.filter(isButtonLink);
  const articles = items.map(articleFromLink).filter(Boolean);
  return { buttons, articles };
}

function Prose({ nodes }) {
  const blocks = [];
  let list = [];

  const flush = () => {
    if (!list.length) return;
    const items = list;
    list = [];
    blocks.push(
      <ul key={`list-${blocks.length}`} className="grid gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 rounded-xl border border-border bg-card/40 px-4 py-3 text-sm leading-relaxed text-muted-foreground"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              <Rich text={item} />
            </span>
          </li>
        ))}
      </ul>,
    );
  };

  nodes.forEach((node, index) => {
    if (node.type === "li") {
      list.push(node.text);
      return;
    }
    flush();
    if (node.type === "text") {
      if (/^★+$/.test(node.text)) {
        blocks.push(
          <p key={index} className="text-lg tracking-[0.3em] text-chart-4">
            {node.text}
          </p>,
        );
        return;
      }
      blocks.push(
        <p key={index} className="leading-relaxed text-muted-foreground">
          <Rich text={node.text} />
        </p>,
      );
      return;
    }
    if (node.type === "quote") {
      blocks.push(
        <blockquote
          key={index}
          className="rounded-2xl border-l-2 border-accent bg-card/70 px-5 py-4 text-lg leading-relaxed"
        >
          <Rich text={node.text} />
        </blockquote>,
      );
      return;
    }
    if (node.type === "img") {
      const src = imageSrc(node.src);
      if (!src) return;
      blocks.push(
        <img
          key={index}
          src={src}
          alt={node.alt}
          loading="lazy"
          className="max-h-[32rem] w-full rounded-3xl border border-border bg-card object-contain p-2"
        />,
      );
      return;
    }
    if (node.type === "links") {
      const { buttons, articles } = linkButtons(node.items);
      if (articles.length) {
        blocks.push(
          <div key={index} className="grid gap-5 md:grid-cols-2">
            {articles.map((article) => (
              <ArticleCard key={article.href} article={article} />
            ))}
          </div>,
        );
      }
      if (buttons.length) {
        blocks.push(
          <div key={`${index}-links`} className="flex flex-wrap gap-3">
            {buttons.map((item, buttonIndex) => (
              <ActionLink key={item.href} item={item} primary={buttonIndex === 0} />
            ))}
          </div>,
        );
      }
    }
  });
  flush();
  return <div className="grid gap-4">{blocks}</div>;
}

function pullCards(nodes) {
  const before = [];
  const cards = [];
  let card = null;
  let badge = null;

  const parkBadge = () => {
    if (!badge) return;
    (card ? card.nodes : before).push({ type: "text", text: badge });
    badge = null;
  };

  nodes.forEach((node) => {
    if (
      node.type === "text" &&
      /^(\d{1,2}|step\s+\d+|[A-Z]{2})$/i.test(node.text)
    ) {
      parkBadge();
      badge = node.text;
      return;
    }
    if (node.type === "h") {
      if (card) cards.push(card);
      card = { badge, title: node.text, nodes: [] };
      badge = null;
      return;
    }
    if (card) card.nodes.push(node);
    else {
      parkBadge();
      before.push(node);
    }
  });
  parkBadge();
  if (card) cards.push(card);
  if (cards.length < 2) return null;
  return { before, cards };
}

function pricingFrom(nodes) {
  const intro = [];
  const groups = [];
  let current = [];
  let started = false;

  nodes.forEach((node) => {
    if (node.type === "links") {
      groups.push({ lines: current, links: node.items });
      current = [];
      started = true;
      return;
    }
    const longText = node.type === "text" && node.text.length > 90;
    if (!started && longText && current.length === 0) {
      intro.push(node);
      return;
    }
    started = true;
    current.push(node);
  });

  if (groups.length < 2) return null;
  if (current.length) intro.push(...current);

  const cards = groups.map(({ lines, links }) => {
    const texts = lines.filter((line) => line.type === "text").map((line) => line.text);
    const popular = /Most Popular/i.test(texts[0] || "");
    const name = (texts[0] || "Package").replace(/\s+Most Popular/i, "");
    let cursor = 1;
    let subtitle = "";
    if (texts[cursor] && texts[cursor].length < 72) {
      subtitle = texts[cursor];
      cursor += 1;
    }
    let description = "";
    if (texts[cursor] && texts[cursor].length > 60) {
      description = texts[cursor];
      cursor += 1;
    }
    return {
      name,
      popular,
      subtitle,
      description,
      features: texts.slice(cursor),
      links,
    };
  });

  return { intro, cards };
}

function faqFrom(nodes) {
  const intro = [];
  let index = 0;
  while (
    index < nodes.length &&
    !(nodes[index].type === "text" && nodes[index].text.endsWith("?"))
  ) {
    intro.push(nodes[index]);
    index += 1;
  }

  const pairs = [];
  while (index < nodes.length) {
    const node = nodes[index];
    if (node.type !== "text" || !node.text.endsWith("?")) return null;
    const answer = [];
    index += 1;
    while (
      index < nodes.length &&
      !(nodes[index].type === "text" && nodes[index].text.endsWith("?"))
    ) {
      answer.push(nodes[index]);
      index += 1;
    }
    if (!answer.length) return null;
    pairs.push({ q: node.text, a: answer });
  }
  return pairs.length >= 3 ? { intro, pairs } : null;
}

const FIELD_LABELS = [
  ["First Name", "text"],
  ["Last Name", "text"],
  ["Business Email", "email"],
  ["Phone Number", "tel"],
  ["Contact Number", "tel"],
  ["Company or Organization", "text"],
  ["Company Name", "text"],
  ["Service Required", "select"],
  ["Service Interested In", "select"],
  ["Project Details", "textarea"],
  ["Project Description", "textarea"],
];

function fieldFrom(text) {
  const found = FIELD_LABELS.find(([label]) => text.startsWith(label));
  if (!found) return null;
  const [label, kind] = found;
  const options =
    label === "Service Required"
      ? CONTACT_SERVICES
      : label === "Service Interested In"
        ? CONSULT_SERVICES
        : [];
  return {
    label,
    kind,
    required: /\*/.test(text) || kind === "select" || kind === "textarea",
    options,
  };
}

function formFrom(nodes) {
  const fields = [];
  const notes = [];
  const rest = [];
  nodes.forEach((node) => {
    if (node.type === "text") {
      const field = fieldFrom(node.text);
      if (field) {
        fields.push(field);
        return;
      }
      if (
        /^(I agree that|Send on WhatsApp|Send Request on WhatsApp|This opens WhatsApp)/.test(
          node.text,
        )
      ) {
        notes.push(node.text);
        return;
      }
    }
    rest.push(node);
  });
  return fields.length >= 2 ? { fields, notes, rest } : null;
}

function EnquiryForm({ fields, notes, formId }) {
  const [values, setValues] = useState({});

  function update(label, value) {
    setValues((current) => ({ ...current, [label]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const message = [
      "New Contact Enquiry — CodersArth Technologies.",
      "",
      ...fields.map((field) => `${field.label}: ${values[field.label] || ""}`),
    ].join("\n");
    window.open(
      `https://wa.me/918081924217?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setValues({});
  }

  return (
    <form id={formId} onSubmit={submit} className="glass rounded-3xl p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label
            key={field.label}
            className={`grid gap-2 text-sm font-medium ${field.kind === "textarea" ? "sm:col-span-2" : ""}`}
          >
            <span>
              {field.label}
              {field.required ? " *" : ""}
            </span>
            {field.kind === "select" ? (
              <select
                required={field.required}
                value={values[field.label] || ""}
                onChange={(event) => update(field.label, event.target.value)}
                className="rounded-xl border border-border bg-background/70 px-4 py-3 text-sm outline-none focus:border-primary"
              >
                <option value="">Select a service</option>
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.kind === "textarea" ? (
              <textarea
                required={field.required}
                rows={5}
                value={values[field.label] || ""}
                onChange={(event) => update(field.label, event.target.value)}
                className="resize-y rounded-xl border border-border bg-background/70 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            ) : (
              <input
                required={field.required}
                type={field.kind}
                value={values[field.label] || ""}
                onChange={(event) => update(field.label, event.target.value)}
                className="rounded-xl border border-border bg-background/70 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            )}
          </label>
        ))}
      </div>
      {notes.map((note) => (
        <p key={note} className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {note}
        </p>
      ))}
      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-primary-foreground shadow-glow"
      >
        Send on WhatsApp
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}

function FaqList({ pairs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {pairs.map((pair, index) => (
        <div
          key={pair.q}
          className={`glass rounded-2xl ${open === index ? "border-primary/50" : ""}`}
        >
          <button
            type="button"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
          >
            <span>{pair.q}</span>
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-full text-lg ${open === index ? "bg-brand text-primary-foreground" : "bg-secondary"}`}
            >
              {open === index ? "–" : "+"}
            </span>
          </button>
          {open === index ? (
            <div className="px-5 pb-5">
              <Prose nodes={pair.a} />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function isCta(section) {
  return /ready|let's build|lets build|build your|transform your business|next digital solution/i.test(
    section.title,
  );
}

function SectionHeading({ eyebrow, title }) {
  if (!eyebrow && !title) return null;
  return (
    <div className="max-w-3xl">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {title ? (
        <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">
          <Rich text={title} gradient />
        </h2>
      ) : null}
    </div>
  );
}

function PageSection({ section, formId }) {
  const form = formFrom(section.nodes);
  const nodes = form ? form.rest : section.nodes;
  const pricing =
    section.eyebrow === "Pricing" || /package/i.test(section.title)
      ? pricingFrom(nodes)
      : null;
  const cards = pricing ? null : pullCards(nodes);
  const faqs =
    /question|faq|answer/i.test(`${section.eyebrow} ${section.title}`)
      ? faqFrom(cards ? cards.before : nodes)
      : null;
  const cta = isCta(section) && !pricing && !cards;

  if (cta) {
    const linkNode = nodes.find((node) => node.type === "links");
    const copy = nodes.filter((node) => node.type === "text" || node.type === "quote");
    return (
      <section id={section.id} className="page-section px-6 py-10">
        <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand p-10 text-center md:p-16">
          <div className="grid-lines absolute inset-0 opacity-40" />
          {section.eyebrow ? (
            <p className="relative text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">
              {section.eyebrow}
            </p>
          ) : null}
          <h2 className="relative mx-auto mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
            {section.title}
          </h2>
          <div className="relative mx-auto mt-5 max-w-2xl space-y-3 text-primary-foreground/85">
            {copy.map((node) => (
              <p key={node.text}>{node.text}</p>
            ))}
          </div>
          {linkNode ? (
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              {linkNode.items.filter(isButtonLink).map((item, index) => (
                <SiteLink
                  key={item.href}
                  href={item.href}
                  className={
                    index === 0
                      ? "rounded-xl bg-background px-6 py-3.5 font-semibold text-foreground"
                      : "rounded-xl border border-primary-foreground/40 px-6 py-3.5 font-semibold text-primary-foreground"
                  }
                >
                  {item.text}
                </SiteLink>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section id={section.id} className="page-section relative py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6">
        <div className="reveal">
          <SectionHeading eyebrow={section.eyebrow} title={section.title} />
        </div>
        {pricing ? (
          <>
            {pricing.intro.length ? (
              <div className="reveal max-w-3xl">
                <Prose nodes={pricing.intro} />
              </div>
            ) : null}
            <div className="grid gap-5 lg:grid-cols-3">
              {pricing.cards.map((card) => (
                <Spot
                  key={card.name}
                  className={`glass flex flex-col rounded-3xl p-7 ${card.popular ? "border-primary/60 shadow-glow" : ""}`}
                >
                  <div className="relative flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold">{card.name}</h3>
                    {card.popular ? (
                      <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-primary-foreground">
                        Most Popular
                      </span>
                    ) : null}
                  </div>
                  {card.subtitle ? (
                    <p className="relative mt-3 font-medium">{card.subtitle}</p>
                  ) : null}
                  {card.description ? (
                    <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                  ) : null}
                  <ul className="relative mt-5 grid flex-1 gap-2">
                    {card.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {card.links[0] ? (
                    <ActionLink item={card.links[0]} primary className="relative mt-6" />
                  ) : null}
                </Spot>
              ))}
            </div>
          </>
        ) : null}
        {!pricing && cards ? (
          <>
            {cards.before.length ? (
              <div className="reveal max-w-3xl">
                <Prose nodes={cards.before} />
              </div>
            ) : null}
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {cards.cards.map((card) => (
                <Spot key={card.title} className="glass flex flex-col rounded-3xl p-7">
                  {card.badge ? (
                    <span
                      className={`relative grid place-items-center rounded-full bg-brand font-bold text-primary-foreground ${/^[A-Z]{2}$/.test(card.badge) ? "size-12 text-sm" : "h-8 w-fit px-3 text-xs"}`}
                    >
                      {card.badge}
                    </span>
                  ) : null}
                  <h3 className="relative mt-4 font-display text-xl font-semibold">
                    <Rich text={card.title} gradient />
                  </h3>
                  <div className="relative mt-3">
                    <Prose nodes={card.nodes} />
                  </div>
                </Spot>
              ))}
            </div>
          </>
        ) : null}
        {!pricing && !cards && faqs ? (
          <>
            {faqs.intro.length ? (
              <div className="reveal max-w-3xl">
                <Prose nodes={faqs.intro} />
              </div>
            ) : null}
            <FaqList pairs={faqs.pairs} />
          </>
        ) : null}
        {!pricing && !cards && !faqs ? (
          <div className="reveal max-w-4xl">
            <Prose nodes={nodes} />
          </div>
        ) : null}
        {form ? (
          <EnquiryForm fields={form.fields} notes={form.notes} formId={formId} />
        ) : null}
      </div>
    </section>
  );
}

function Hero({ model, fallbackTitle }) {
  const title = model.title || fallbackTitle;
  const paragraphs = [];
  const metrics = [];
  const avatars = [];
  const images = [];
  const buttons = [];
  const articles = [];

  model.hero.forEach((node) => {
    if (node.type === "text") {
      if (/^[A-Z]{2}$/.test(node.text)) avatars.push(node.text);
      else if (isChip(node.text)) metrics.push(node.text);
      else paragraphs.push(node.text);
      return;
    }
    if (node.type === "img") images.push(node);
    if (node.type === "quote") paragraphs.push(node.text);
    if (node.type === "links") {
      const grouped = linkButtons(node.items);
      buttons.push(...grouped.buttons);
      articles.push(...grouped.articles);
    }
  });

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden pt-32 pb-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0" />
        <div className="blob left-[-10%] top-[8%] size-[520px] bg-primary" />
        <div className="blob right-[-8%] top-[28%] size-[420px] bg-accent [animation-delay:-5s]" />
      </div>
      <div
        className={`relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 ${images.length || articles.length ? "lg:grid-cols-[1.15fr_.85fr]" : ""}`}
      >
        <div>
          {model.eyebrow ? (
            <div className="reveal">
              <Eyebrow>{model.eyebrow}</Eyebrow>
            </div>
          ) : null}
          <h1 className="reveal mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            <Rich text={title} gradient />
          </h1>
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              <Rich text={paragraph} />
            </p>
          ))}
          {buttons.length ? (
            <div className="reveal mt-8 flex flex-wrap gap-3">
              {buttons.map((item, index) => (
                <ActionLink key={`${item.href}-${item.text}`} item={item} primary={index === 0} />
              ))}
            </div>
          ) : null}
          {avatars.length ? (
            <div className="reveal mt-8 flex -space-x-3">
              {avatars.map((avatar, index) => (
                <span
                  key={avatar}
                  className="grid size-10 place-items-center rounded-full border-2 border-background bg-brand text-xs font-bold text-primary-foreground"
                  style={{ filter: `hue-rotate(${index * 25}deg)` }}
                >
                  {avatar}
                </span>
              ))}
            </div>
          ) : null}
          {metrics.length ? (
            <div className="reveal mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric} className="glass rounded-2xl px-4 py-3 text-sm font-semibold">
                  {/^★+$/.test(metric) ? (
                    <span className="tracking-[0.2em] text-chart-4">{metric}</span>
                  ) : (
                    metric
                  )}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        {images.length || articles.length ? (
        <div className="reveal grid gap-5">
          {images.map((image) => (
            <div key={image.src} className="glass overflow-hidden rounded-[2rem] p-3">
              <img
                src={imageSrc(image.src)}
                alt={image.alt}
                className="max-h-[28rem] w-full rounded-[1.4rem] object-contain"
              />
            </div>
          ))}
          {articles.map((article) => (
            <ArticleCard key={article.href} article={article} featured />
          ))}
        </div>
        ) : null}
      </div>
    </section>
  );
}

export function DesignedPage({ page, slug }) {
  const model = parsePage(page.body || "");
  const formId = slug === "contact" ? "project-enquiry" : "form";
  const sections = model.sections.map((section, index) => ({
    ...section,
    id: `page-section-${index + 1}`,
  }));

  return (
    <main className="relative overflow-x-clip bg-background text-foreground">
      <Hero model={model} fallbackTitle={page.title} />
      {sections.some((section) => section.title) ? (
        <nav className="page-tabs-wrap" aria-label="On this page">
          <div className="page-tabs mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3">
            {sections.map((section) =>
              section.title ? (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="page-tab shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {section.title}
                </a>
              ) : null,
            )}
          </div>
        </nav>
      ) : null}
      {sections.map((section) => (
        <PageSection key={section.id} section={section} formId={formId} />
      ))}
    </main>
  );
}
