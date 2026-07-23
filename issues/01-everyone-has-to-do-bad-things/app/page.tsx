"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";

const slides = [
  {
    trace: "The feed",
    image: "/01-feed-v2.png",
    icon: "/icon-feed.png",
    alt: "A feed crowded with screaming faces, arrows and aggressive video previews",
    title: "Why is every thumbnail in your feed a screaming face—or screaming type?",
    lead: "Because the quiet one is not merely quieter. In the feed, it loses the comparison before you decide what to watch.",
    slow: "Nobody asked for this visual language. Each publisher adopted it because somebody else’s louder thumbnail won.",
    aside: "Look at your feed.",
    next: "Why does everyone join in?",
    mapNote: "Loud thumbnails earn more clicks in competitive feeds.",
  },
  {
    trace: "The rule",
    image: "/02-race.png",
    icon: "/icon-race.png",
    alt: "Reluctant runners abandon a clean path for a muddy shortcut to the finish",
    title: "Everyone has to do bad things.",
    lead: "Not because everyone is secretly bad. Because the first person who accepts the uglier tactic changes what everyone else must do to remain visible.",
    slow: "A private compromise becomes the price of admission.",
    next: "And it’s everywhere you look.",
    mapNote: "A winning tactic pressures competitors to copy it.",
  },
  {
    trace: "The price",
    image: "/03-tax.png",
    icon: "/icon-tax.png",
    alt: "A hidden amount emerges from beneath a store price tag at checkout",
    title: "The tax isn’t in the price.",
    lead: "A store that shows the final total looks more expensive beside a store that postpones the tax until checkout.",
    slow: "The honest number loses the comparison before honesty can be noticed.",
    next: "The pressure gets smaller, not kinder.",
    mapNote: "Excluding tax makes the displayed price look lower.",
  },
  {
    trace: "The popup",
    image: "/04-hooks.png",
    icon: "/icon-popup.png",
    alt: "A hand tries to close a mailing list window while hooks catch its sleeve",
    title: "The page is interrupted before it is read.",
    lead: "One publisher asks politely. Another blocks the article with a demand for your email. The interruption converts better.",
    slow: "Soon, restraint looks like incompetence on the dashboard.",
    next: "Sometimes the trick is only two digits.",
    mapNote: "Blocking popups prioritize email conversion over reading.",
  },
  {
    trace: "The nines",
    image: "/05-price99.png",
    icon: "/icon-99.png",
    alt: "Tiny red nines on a price tag hook a shopper’s gaze",
    title: "Eight dollars becomes $7.99.",
    lead: "Nobody is deceived exactly. Yet removing the trick can make one price feel higher than the identical price beside it.",
    slow: "The tactic survives not because anyone believes the fiction—but because enough people react to it.",
    next: "Now scale the same pressure up.",
    mapNote: "$7.99 is perceived as lower than $8.00 often enough to persist.",
  },
  {
    trace: "The president",
    image: "/05-politics.png",
    icon: "/icon-politics.png",
    alt: "Political podiums rise on a staircase reshaped by louder candidates",
    title: "Now ask for an honest president.",
    lead: "A candidate who refuses simplification, attack, impossible certainty and donor theatre may be honest. They may also be outcompeted before governing.",
    slow: "The system does not need every politician to be corrupt. It only needs to reward the behaviours honesty forbids.",
    next: "So what can actually change?",
    mapNote: "Campaigns reward simple claims, attacks and fundraising.",
  },
  {
    trace: "The ground",
    image: "/06-floor.png",
    icon: "/icon-floor.png",
    alt: "Many hands lift a crooked shared floor until the paths above become level",
    title: "Honesty is often a luxury.",
    lead: "There are probably many people doing it honestly. You do not see most of them: the visibility filter removes them before they reach the feed, the shelf or the ballot.",
    slow: "The honest survivors usually have another moat—money, reputation, monopoly, a loyal community or rules that protect them from the race.",
    aside: "There may be no individual solution.",
    next: "What do you think: virtue, luxury—or both?",
    mapNote: "Money, reputation, loyal audiences or rules reduce the pressure.",
  },
  {
    trace: "More vignettes",
    image: "/08-engagement.png",
    icon: "/icon-engagement.png",
    alt: "A hand plants attention signals that grow into messages, videos and printed pages",
    title: "Like this kind of vignette?",
    lead: "Vector is a magazine for ideas too small for an essay—and too consequential for a post.",
    slow: "An experiment in screen-native publishing. Each issue exposes one hidden mechanism, contradiction or paradox shaping ordinary life.",
    next: "Read this one again.",
    outro: true,
  },
];

const channelForms = [
  {
    name: "Reels",
    platforms: "Instagram · TikTok",
    note: "The same mechanism told visually in under a minute.",
  },
  {
    name: "X post",
    platforms: "X",
    note: "One example, the core argument and a prompt to respond.",
  },
  {
    name: "Video",
    platforms: "YouTube",
    note: "A longer explanation with more examples and context.",
  },
  {
    name: "Analysis",
    platforms: "Substack · email",
    note: "The detailed version, with evidence, caveats and implications.",
  },
];
const issueNumber = 3;

const recommendations = [
  {
    title: "Free returns. Private welfare.",
    note: "How generous return policies pool costs, change shopping behaviour and classify customers.",
    href: "https://gagin.github.io/vector-magazine/issues/00-pilot/issue.html",
  },
  {
    title: "The Stolen Context",
    note: "Why an eerily relevant ad does not require your phone to have heard the conversation.",
    href: "https://the-stolen-context.edgerre.chatgpt.site/",
  },
  {
    title: "Incentivism: govern the slope",
    note: "Realign incentives so society moves toward better outcomes without commanding them directly.",
  },
];

function VectorProgress({ current, total, onOpenMap }: { current: number; total: number; onOpenMap: () => void }) {
  return (
    <button
      className="vector-progress"
      onClick={onOpenMap}
      aria-label={`Vector Magazine issue ${issueNumber}, part ${current} of ${total}. Open the issue map.`}
    >
      <span className="progress-v" aria-hidden="true">
        <i className="v-left" />
        <i className="v-right" />
        <b className="counter-current">{current}</b>
        <b className="counter-total">{total}</b>
      </span>
      <span className="progress-ector" aria-hidden="true">ECT<span>O</span>R</span>
      <span className="issue-number" aria-hidden="true">№ {issueNumber}</span>
    </button>
  );
}

function swipeStep(dx: number, dy: number) {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 48) return 0;
  const dominantDelta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
  return dominantDelta < 0 ? 1 : -1;
}

function StoryTrail({ current, furthest, onGo }: { current: number; furthest: number; onGo: (index: number) => void }) {
  return (
    <nav className="story-trail" aria-label="Path through this issue">
      {slides.slice(0, -1).map((item, index) => (
        <button
          key={item.trace}
          className={`trace-node ${index === current ? "active" : index > furthest ? "future" : "seen"}`}
          onClick={() => onGo(index)}
          aria-label={index > furthest ? `Jump ahead to ${item.trace}` : `Return to ${item.trace}`}
          aria-current={index === current ? "step" : undefined}
        >
          <img src={item.icon} alt="" />
        </button>
      ))}
    </nav>
  );
}

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const swipeStart = useRef<{ x: number; y: number; at: number } | null>(null);

  const go = useCallback((next: number) => {
    const destination = Math.max(0, Math.min(slides.length - 1, next));
    setCurrent(destination);
    setFurthest((seen) => Math.max(seen, Math.min(destination, slides.length - 2)));
  }, []);

  const beginSwipe = useCallback((event: PointerEvent<HTMLElement>) => {
    if (!event.isPrimary) return;
    swipeStart.current = { x: event.clientX, y: event.clientY, at: Date.now() };
  }, []);

  const finishSwipe = useCallback((event: PointerEvent<HTMLElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || Date.now() - start.at > 800) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const step = swipeStep(dx, dy);
    if (step) go(current + step);
  }, [current, go]);

  const beginTouchSwipe = useCallback((event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (touch) swipeStart.current = { x: touch.clientX, y: touch.clientY, at: Date.now() };
  }, []);

  const finishTouchSwipe = useCallback((event: TouchEvent<HTMLElement>) => {
    const start = swipeStart.current;
    const touch = event.changedTouches[0];
    swipeStart.current = null;
    if (!start || !touch || Date.now() - start.at > 800) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const step = swipeStep(dx, dy);
    if (step) go(current + step);
  }, [current, go]);

  const beginMouseSwipe = useCallback((event: ReactMouseEvent<HTMLElement>) => {
    swipeStart.current = { x: event.clientX, y: event.clientY, at: Date.now() };
  }, []);

  const finishMouseSwipe = useCallback((event: ReactMouseEvent<HTMLElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || Date.now() - start.at > 800) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const step = swipeStep(dx, dy);
    if (step) go(current + step);
  }, [current, go]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " ", "Enter"].includes(event.key)) {
        event.preventDefault();
        go(current + 1);
      }
      if (["ArrowLeft", "ArrowUp", "Backspace"].includes(event.key)) {
        event.preventDefault();
        go(current - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go]);

  const slide = slides[current];

  return (
    <main
      className={`story step-${current + 1}`}
      onPointerDown={beginSwipe}
      onPointerUp={finishSwipe}
      onPointerCancel={() => { swipeStart.current = null; }}
      onTouchStart={beginTouchSwipe}
      onTouchEnd={finishTouchSwipe}
      onMouseDown={beginMouseSwipe}
      onMouseUp={finishMouseSwipe}
    >
      <h1 className="sr-only">Everyone has to do bad things</h1>

      <VectorProgress
        current={current + 1}
        total={slides.length}
        onOpenMap={() => go(slides.length - 1)}
      />

      {!slide.outro && <StoryTrail current={current} furthest={furthest} onGo={go} />}

      <article className={slide.outro ? "pane outro-pane" : "pane"} key={current}>
        <div className="art">
          <img src={slide.image} alt={slide.alt} />
        </div>

        <div className="copy">
          {slide.aside && <p className="aside">{slide.aside}</p>}
          <h2>{slide.title}</h2>
          <p className="lead">{slide.lead}</p>
          <p className="slow">{slide.slow}</p>
          {slide.outro && (
            <div className="issue-close">
              <p className="section-label subscribe-label" aria-label="This issue, in other forms — subscribe and follow">
                <span className="subscribe-label-long" aria-hidden="true">THIS ISSUE, IN OTHER FORMS — SUBSCRIBE AND FOLLOW</span>
                <span className="subscribe-label-short" aria-hidden="true">FOLLOW</span>
              </p>
              <div className="channels" aria-label="This issue in other media formats">
                {channelForms.map((form) => (
                  <article key={form.name}>
                    <h3>{form.name} <small>{form.platforms}</small></h3>
                    <p>{form.note}</p>
                  </article>
                ))}
              </div>
              <p className="section-label more-issues-label">OTHER VECTOR ISSUES</p>
              <div className="recommendations" aria-label="Three other Vector issues">
                {recommendations.map((item) => (
                  item.href ? (
                    <a key={item.title} href={item.href} target="_blank" rel="noreferrer">
                      <h3>{item.title}</h3>
                      <p>{item.note}</p>
                      <span>Read issue ↗</span>
                    </a>
                  ) : (
                    <article key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.note}</p>
                      <span>In development</span>
                    </article>
                  )
                ))}
              </div>
            </div>
          )}
        </div>

        {slide.outro && (
          <nav className="issue-map" aria-label="Map of this issue">
            <p>THE PATH, UNFOLDED</p>
            <ol>
              {slides.slice(0, -1).map((item, index) => (
                <li key={item.trace}>
                  <button onClick={() => go(index)} aria-label={`Return to ${item.trace}: ${item.mapNote}`}>
                    <img src={item.icon} alt="" />
                    <span><b>{item.trace}</b><small>{item.mapNote}</small></span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <button
          className="forward"
          onClick={() => current === slides.length - 1 ? go(0) : go(current + 1)}
          aria-label={current === slides.length - 1 ? "Begin again" : "Continue the story"}
        >
          <span>{slide.next}</span>
          <i>{current === slides.length - 1 ? "↺" : "→"}</i>
        </button>
      </article>
    </main>
  );
}
