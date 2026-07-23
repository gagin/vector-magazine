"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

const cases = [
  {
    image: "/case-iceland.webp",
    label: "THE DINNER",
    quote: "Iceland was a joke at dinner. The fare ad arrived that evening.",
  },
  {
    image: "/case-conversation.webp",
    label: "THE SHOE",
    quote: "A friend named an obscure trail shoe. The category followed hours later.",
  },
  {
    image: "/case-inference.webp",
    label: "THE INFERENCE",
    quote: "The coupons arrived before the family knew what the retailer had inferred.",
  },
];

const slides = [
  {
    trace: "The match",
    mapNote: "An unusual conversation is followed by a precisely relevant ad.",
    visual: "case",
    aside: "DID THIS HAPPEN TO YOU?",
    title: "You said Iceland. Then Iceland found you.",
    lead: "No search. No itinerary. Just a joke at dinner—and, that evening, a cheap-flight ad with snow and blue lagoons.",
    slow: "The timing is not imaginary. It is the reason the story feels like evidence.",
    next: "Before we accuse the microphone, name what actually happened.",
  },
  {
    trace: "The gap",
    mapNote: "The conversation and ad are observed; the causal bridge is not.",
    visual: "gap",
    title: "The match is real. The route is missing.",
    lead: "A conversation happened. A relevant ad followed. That sequence establishes a match in time—not the mechanism that connected the two events.",
    slow: "“After” is the observation. “Because the microphone heard me” is already one candidate bridge.",
    next: "The obvious bridge is powerful because it is so clean.",
  },
  {
    trace: "The microphone",
    mapNote: "The intuitive theory adds covert capture, processing and identity transfer.",
    visual: "listening",
    title: "The phone heard the phrase and sold the intent.",
    lead: "It is linear, personal and technically possible: capture speech, extract meaning, connect it to an advertising identity, deliver the matching campaign.",
    slow: "As a default explanation it is expensive. It adds persistent access, reliable processing, transfer and silence where ordinary ad systems already operate at scale.",
    next: "But the microphone story steals everything that happened before the sentence.",
  },
  {
    trace: "Prior context",
    mapNote: "Seasons, media, bodies and recent events influence both people and predictions.",
    visual: "orbit",
    title: "Your “spontaneous” thought had a history too.",
    lead: "Weather, fatigue, a photograph, a friend’s new hobby, a life-stage change or a half-seen video can make an unusual subject suddenly discussable.",
    slow: "The same prior world can cause the conversation and independently raise the probability of the ad.",
    next: "And your context does not stop at the edge of your skull.",
  },
  {
    trace: "Group context",
    mapNote: "Collaborative filtering predicts from cohorts without reproducing one person’s search.",
    visual: "network",
    title: "The model does not need your secret. It needs people shaped like you.",
    lead: "This is not the trivial story that your partner searched for it. Collaborative filtering learns from overlapping patterns across households, places, devices, ages, purchases and peer groups.",
    slow: "A cohort can make your next move predictable even when nobody close to you typed the phrase and no single data point explains the result.",
    next: "Prediction is only half the trick. The other half happens inside your attention.",
  },
  {
    trace: "Attention",
    mapNote: "A newly salient phrase makes matching impressions easier to notice and remember.",
    visual: "attention",
    title: "The ad may not be new. Your noticing is.",
    lead: "Once Iceland, trail shoes or baby products matter, matching impressions emerge from the background. The many irrelevant ads seen before and after leave almost no memory.",
    slow: "Selective attention, frequency illusion, memory and coincidence do not identify one route. Together they make uncanny matches common enough to expect.",
    next: "This leaves a stranger question: where did your “unusual” idea come from?",
  },
  {
    trace: "Unpredictability",
    mapNote: "A thought can be hard to predict without being causeless or context-free.",
    visual: "particles",
    title: "Free will may be the wrong place to hide the mystery.",
    lead: "Whether you picture minds as matter following probable outcomes or as systems containing irreducible randomness, neither gives you a chooser floating outside prior causes.",
    slow: "What we call free will may be practical unpredictability: nobody can forecast you perfectly—not proof that your thought arrived without context.",
    next: "So which story explains the match with the least invented machinery?",
  },
  {
    trace: "Occam",
    mapNote: "Known context, inference, attention and coincidence form the better default.",
    visual: "razor",
    title: "Context is cheaper than a secret microphone.",
    lead: "Prior context, group inference, collaborative filtering, selective attention and coincidence already exist—and together are sufficient to produce the feeling of being overheard.",
    slow: "Sufficient does not mean surveillance is impossible. Apps can abuse permissions and targeted eavesdropping can exist. It means covert mass listening is not the best default explanation.",
    next: "The stolen context is the part of the story you did not see.",
  },
  {
    trace: "Colophon",
    mapNote: "Vector closes the issue with its path, formats and other topics.",
    visual: "outro",
    title: "Like this kind of vignette?",
    lead: "Vector is a magazine for ideas too small for an essay—and too consequential for a post.",
    slow: "An experiment in screen-native publishing. Each issue exposes one hidden mechanism, contradiction or paradox shaping ordinary life.",
    next: "Read this one again.",
    outro: true,
  },
];

const channelForms = [
  { name: "Reels", platforms: "Instagram · TikTok", note: "The uncanny match and its hidden context, told visually in under a minute." },
  { name: "X post", platforms: "X", note: "One familiar anecdote, the missing causal bridge and a prompt to respond." },
  { name: "Video", platforms: "YouTube", note: "A longer reconstruction with cases, mechanisms and competing explanations." },
  { name: "Analysis", platforms: "Substack · email", note: "The detailed version, with evidence boundaries, caveats and implications." },
];

const recommendations = [
  {
    title: "Free returns. Private welfare.",
    note: "How generous return policies pool costs, change shopping behaviour and classify customers.",
    href: "https://gagin.github.io/vector-magazine/issues/00-pilot/issue.html",
  },
  {
    title: "Everyone has to do bad things",
    note: "Why competitive systems reward tactics that each participant may dislike.",
    href: "https://everyone-does-bad-things.edgerre.chatgpt.site/",
  },
  {
    title: "Incentivism: govern the slope",
    note: "Realign incentives so society moves toward better outcomes without commanding them directly.",
  },
];

function SignalVisual({ kind, caseIndex, setCaseIndex }: { kind: string; caseIndex: number; setCaseIndex: (index: number) => void }) {
  if (kind === "case") {
    const item = cases[caseIndex];
    return (
      <figure className="signal-visual case-visual" data-local-control onPointerDown={(event) => event.stopPropagation()}>
        <img src={item.image} alt="A face-down phone near a conversation whose subject later appears in advertising" />
        <figcaption><small>{item.label}</small><span>{item.quote}</span></figcaption>
        <div className="case-dots" aria-label="Choose another example">
          {cases.map((entry, index) => (
            <button key={entry.label} className={index === caseIndex ? "active" : ""} onClick={() => setCaseIndex(index)} aria-label={`Show ${entry.label.toLowerCase()} example`} />
          ))}
        </div>
      </figure>
    );
  }

  if (kind === "gap") return (
    <div className="signal-visual gap-visual" role="img" aria-label="A conversation and an advertisement separated by a broken unknown route">
      <div className="event-orb talk-orb"><i /><b>TALK</b></div>
      <div className="broken-route"><span>?</span></div>
      <div className="event-orb ad-orb"><i /><b>AD</b></div>
    </div>
  );

  if (kind === "listening") return (
    <div className="signal-visual listening-visual" role="img" aria-label="A long covert pipeline from microphone to speech processing to advertising identity">
      <div className="mic-core"><i /><span /></div>
      <div className="wave-lines"><i /><i /><i /><i /><i /></div>
      <div className="identity-ring"><i /><b>?</b></div>
      <div className="pipeline-labels"><span>capture</span><span>interpret</span><span>transfer</span></div>
    </div>
  );

  if (kind === "orbit") return (
    <div className="signal-visual orbit-visual" role="img" aria-label="A person surrounded by season, map, shoe, receipt and media cues that predate a thought">
      <div className="orbit-person" />
      <i className="orbit-ring ring-one" /><i className="orbit-ring ring-two" />
      <span className="cue cue-map">⌁</span><span className="cue cue-season">✳</span><span className="cue cue-shoe">⌒</span><span className="cue cue-receipt">▤</span><span className="cue cue-media">▶</span>
    </div>
  );

  if (kind === "network") return (
    <div className="signal-visual network-visual" role="img" aria-label="Signals from many people converge into a cohort prediction for one person">
      <div className="people-field">{Array.from({ length: 9 }, (_, index) => <i key={index} style={{ "--n": index } as CSSProperties} />)}</div>
      <div className="network-lines">{Array.from({ length: 7 }, (_, index) => <i key={index} style={{ "--n": index } as CSSProperties} />)}</div>
      <div className="predicted-person"><i /><span>next?</span></div>
    </div>
  );

  if (kind === "attention") return (
    <div className="signal-visual attention-visual" role="img" aria-label="One relevant advertisement is illuminated among many dim impressions">
      <div className="impression-field">{Array.from({ length: 21 }, (_, index) => <i key={index} className={index === 11 ? "noticed" : ""} />)}</div>
      <div className="eye-beam"><i /></div>
    </div>
  );

  if (kind === "particles") return (
    <div className="signal-visual particles-visual" role="img" aria-label="A human silhouette emerges unpredictably from a cloud of probable and random particles">
      <div className="particle-cloud">{Array.from({ length: 42 }, (_, index) => <i key={index} style={{ "--n": index } as CSSProperties} />)}</div>
      <div className="particle-person" />
      <span className="probability-mark">≈</span><span className="random-mark">?</span>
    </div>
  );

  if (kind === "razor") return (
    <div className="signal-visual razor-visual" role="img" aria-label="A razor cuts a tangle of speculative causes into four known explanatory strands">
      <div className="causal-tangle">{Array.from({ length: 9 }, (_, index) => <i key={index} style={{ "--n": index } as CSSProperties} />)}</div>
      <div className="razor"><i /><span /></div>
      <div className="clean-causes"><i /><i /><i /><i /></div>
    </div>
  );

  return (
    <div className="signal-visual outro-visual" role="img" aria-label="The issue path becomes a bright constellation of connected context signals">
      {slides.slice(0, -1).map((slide, index) => <span key={slide.trace} className={`sprite-icon sprite-${index}`} />)}
    </div>
  );
}

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [caseIndex, setCaseIndex] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[current];

  const go = (index: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    setCurrent(next);
    setFurthest((seen) => Math.max(seen, next));
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown"].includes(event.key)) go(current + 1);
      if (["ArrowLeft", "ArrowUp"].includes(event.key)) go(current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current]);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("[data-local-control]")) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (!pointerStart.current) return;
    const dx = event.clientX - pointerStart.current.x;
    const dy = event.clientY - pointerStart.current.y;
    pointerStart.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 44) return;
    if (Math.abs(dx) > Math.abs(dy)) go(current + (dx > 0 ? 1 : -1));
    else go(current + (dy > 0 ? 1 : -1));
  };

  return (
    <main className="story" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <h1 className="sr-only">The Stolen Context</h1>

      <button className="vector-progress" onClick={() => go(current === slides.length - 1 ? 0 : slides.length - 1)} aria-label={`Vector Magazine issue 2, part ${current + 1} of ${slides.length}. Open the issue map.`}>
        <span className="progress-v" aria-hidden="true">
          <i className="v-left" /><i className="v-right" />
          <b className="counter-current">{current + 1}</b><b className="counter-total">{slides.length}</b>
        </span>
        <span className="progress-ector" aria-hidden="true"><i>E</i>CT<span>O</span>R</span>
        <span className="issue-number" aria-hidden="true">№ 2</span>
      </button>

      {!slide.outro && (
        <nav className="story-trail" aria-label="Path through this issue">
          {slides.slice(0, -1).map((item, index) => (
            <button
              key={item.trace}
              className={`trace-node ${index === current ? "active" : ""} ${index < current || index <= furthest ? "seen" : "future"}`}
              onClick={() => go(index)}
              aria-current={index === current ? "step" : undefined}
              aria-label={`${index < current ? "Return" : index === current ? "Current" : "Jump ahead"} to ${item.trace}`}
            >
              <span className={`sprite-icon sprite-${index}`} aria-hidden="true" />
            </button>
          ))}
        </nav>
      )}

      <article key={current} className={`pane step-${current + 1} ${slide.outro ? "outro-pane" : ""}`}>
        <SignalVisual kind={slide.visual} caseIndex={caseIndex} setCaseIndex={setCaseIndex} />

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
                  <article key={form.name}><h3>{form.name} <small>{form.platforms}</small></h3><p>{form.note}</p></article>
                ))}
              </div>
              <p className="section-label more-issues-label">OTHER VECTOR ISSUES</p>
              <div className="recommendations" aria-label="Three other Vector issues">
                {recommendations.map((item) => item.href ? (
                  <a key={item.title} href={item.href} target="_blank" rel="noreferrer"><h3>{item.title}</h3><p>{item.note}</p><span>Read issue ↗</span></a>
                ) : (
                  <article key={item.title}><h3>{item.title}</h3><p>{item.note}</p><span>In development</span></article>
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
                    <span className={`sprite-icon sprite-${index}`} aria-hidden="true" />
                    <span><b>{item.trace}</b><small>{item.mapNote}</small></span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {!slide.outro && current === 0 && <button className="colophon-link" onClick={() => go(slides.length - 1)}>ABOUT VECTOR / COLOPHON ↗</button>}

        <button className="forward" onClick={() => current === slides.length - 1 ? go(0) : go(current + 1)} aria-label={current === slides.length - 1 ? "Begin again" : "Continue the story"}>
          <span>{slide.next}</span><i>{current === slides.length - 1 ? "↺" : "→"}</i>
        </button>
      </article>
    </main>
  );
}
