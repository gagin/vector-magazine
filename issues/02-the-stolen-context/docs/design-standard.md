# Designing a Screen-Native Digital Vignette

**Technical and editorial memo**

**Status:** Working design standard tested through two implemented Vector issues: *The Stolen Context* and *Everyone Has to Do Bad Things*
**Purpose:** Capture the failures, corrections, implementation patterns, and acceptance criteria needed to build future magazine vignettes efficiently.

## Executive summary

A digital vignette is not a small website, a slide deck, or an article split into screens. It is a controlled sequence of attention.

The successful form has seven defining properties:

1. Each pane makes one perceptual promise and has an explicit order of discovery.
2. Navigation advances the argument rather than merely changing the page.
3. Progress is represented spatially, without conventional slideshow chrome.
4. Images and symbols carry meaning; they are not decoration or stock atmosphere.
5. The issue ends deliberately, including its engagement request, rather than dissolving into an infinite feed.
6. The Vector identity carries issue number and reading position without becoming separate interface chrome.
7. The reusable interaction system stays stable while each topic receives its own visual world.

The central implementation consequence is simple: design the story as data, but design each pane as a composition. Reusable machinery should control progression, accessibility, timing, and responsive behavior. It should not force every pane into the same visual card template.

## 0. Current magazine-level contract

The following requirements were accepted after the full *Everyone Has to Do Bad Things* iteration and should be treated as the baseline for subsequent issues.

### Publication identity

- The logo is a single recognizable `V` plus `ector`; `ector` is never used without the `V`.
- The `V` is the stable cross-issue mark. Its right stroke ends in a square-angle arrowhead aligned with the stroke, not displaced from it.
- The letters `ector` may change texture, weight, distortion or material to match the subject. This is where topic-specific identity enters the common mark.
- The logo appears on every pane.
- The issue number is part of the mark (`№ 3`, `№ 2`, and so on), without a decorative divider line before it.
- Reading position is part of the identity rather than a separate slideshow counter. The left stroke of the `V` separates current pane from total panes; both digits must be large enough to read on a phone and visually centred on the slant.
- The logo is interactive. From a normal pane it opens the final colophon and unfolded issue map; from there the reader can restart or return to any beat.

### Perceptual composition

- A pane is an asymmetrical spatial composition, not a stack of text boxes.
- Use one display size and one reading size. Important qualification text stays at reading size; it must not be demoted into tiny metadata.
- The image, symbol or diagram is normally perceived first. The proposition names it second. Supporting prose deepens it third.
- Whitespace creates topology. Cards, borders and colored boxes are reserved for real interface structure, not used to organize every thought.
- Every pane contains meaningful visual material: a scene, mechanism drawing, physical metaphor, or memorable symbol. Stock atmosphere is insufficient.
- Overlay text receives deterministic contrast protection: an optical halo, fogged field, controlled fade or reserved negative space. Never trust the accidental color beneath the text.

### Story and navigation

- The opening is a recognizable reader experience and may ask, directly, whether this happened to them.
- The issue follows a controlled linear argument, but the whole shape remains spatially visible.
- Every beat has its own jumbo symbol. Do not crop the pane image into a thumbnail.
- The trail has one continuous connector line. Segments must be long enough to read as a path rather than a row of dots.
- Future beats appear in fog of war: greyed, blurred and lower contrast, but still visible and clickable. Fog indicates unread territory; it does not lock navigation.
- Visited beats resolve, and the current beat is the strongest node.
- Transition controls contain an editorial bridge, not the word `Next`. The sentence explains why the next thought follows.
- Horizontal and vertical swipes share the same progression model. Left or up goes back; right or down advances. Buttons, keys, path nodes and gestures must all call the same transition function.

### Magazine closure

- A colophon link is available on the opening pane and jumps to the closing pane.
- The closing pane explains Vector in plain language: a screen-native magazine experiment for snack-sized ideas, hidden mechanisms and paradoxes.
- The connected trail is unfolded on the closing pane. Each node carries a short factual description, not poetic recap copy.
- The trail remains clickable on the closing pane and on all ordinary panes.
- Distribution and discovery are separate sections. `THIS ISSUE, IN OTHER FORMS — SUBSCRIBE AND FOLLOW` introduces medium-specific versions of the current issue on larger screens; phones may reduce this label to `FOLLOW`.
- Each distribution channel says what changes: Reels are the visual under-a-minute treatment; X is one example plus the core claim and response prompt; YouTube is longer and more contextual; Substack or email is the detailed analytical version with evidence and caveats.
- `OTHER VECTOR ISSUES` means different topics using the same vignette form. Do not label the visible selection `popular`, `related`, `recent` or explain the internal selection logic.
- Show a finite set of three other issues. Live issues are links; undeveloped issues are clearly marked as such.
- On short phones, preserve readable follow and issue labels, reserve a safe zone for the forward control, and collapse the unfolded path into a compact connected strip rather than letting it overlap the colophon.

## 1. The product is attention, not pages

The first versions treated content as a set of sections that a reader could scroll or choose from. This produced correct information but weak editorial direction. The reader was given a menu when the intended experience was a journey.

For every pane, write an attention plan before writing CSS:

1. **Immediate:** what is recognized before the reader consciously reads?
2. **Primary:** what sentence names the thing they just recognized?
3. **Explanatory:** what changes their understanding?
4. **Settled:** what qualification or implication appears only after they stop skimming?
5. **Forward:** what unanswered thought makes the next pane necessary?

If these five roles cannot be stated, the pane is not ready to design.

Animation may stage this order, but animation is not the order itself. The composition must still work with reduced motion enabled.

## 2. Begin with recognition, not the thesis

An abstract claim is a weak opening. A specialized anecdote is also weak when most readers cannot inhabit it.

The original creator-centered opening—“You made the honest thumbnail, then replaced it”—assumed that the reader published videos. The corrected opening begins with the feed everyone sees: screaming faces, arrows, and screaming type.

The recommended narrative sequence is:

```text
recognizable experience
    → mechanism
    → ordinary recurrences
    → socially consequential recurrence
    → governing principle
    → finite editorial closure
```

The opening should make the reader think “I know this” before asking them to think “I understand this.”

## 3. Use two semantic text levels

An early version used a very large headline, medium explanatory text, and a tiny delayed qualification. The qualification was semantically as important as the explanation but visually resembled a footnote. This accidentally told the reader that nuance was optional.

Default to two text levels:

- **Display:** the proposition or perceptual reframe.
- **Reading:** explanation, qualification, labels, transitions, and closing material.

Use weight, placement, color, indentation, and timing to distinguish roles inside the reading level. Do not reduce important ideas to metadata size.

Small text remains acceptable for genuine interface metadata, but it should be rare and never carry an essential claim.

## 4. A transition is part of the argument

“Next” is wasted editorial space. A transition control should state why the reader is moving.

Examples:

- “Why does everyone join in?”
- “And it’s everywhere you look.”
- “Now scale the same pressure up.”
- “So what can actually change?”

This technique repairs conceptual jumps. In particular, the move from aggressive thumbnails to hidden tax becomes coherent because the transition explicitly widens the claim from one medium to a recurring competitive pattern.

The transition message belongs in the slide data, not in component conditionals.

## 5. The path should reveal structure, not behave like a menu

Top breadcrumbs, slide counts, and bottom progress bars made the experience feel like a presentation. Literal footprints were also too illustrative: they represented the word “steps” instead of the content of each step.

The more effective model is a connected visual trail:

- Every beat has a dedicated, content-specific symbol.
- Future beats exist as blurred, desaturated “fog-of-war” objects.
- The current beat is largest and fully resolved.
- Visited beats remain visible and clickable.
- Unseen beats remain clickable. The visual treatment communicates unread territory without turning the story into a locked wizard.
- A continuous line establishes topology between beats.

The trail answers three questions without using conventional navigation chrome:

- Where am I?
- What path have I taken?
- Is there more shape ahead?

Do not shrink the main pane illustration into a navigation thumbnail. At small sizes, complex scenes collapse into dark ovals. Generate or draw dedicated symbols with one dominant object and a strong silhouette.

## 6. Images must perform editorial work

“An image on every pane” does not mean stock photography on every pane.

Use three visual roles:

- **Scene:** a recognizable human situation that establishes relevance.
- **Metaphor:** a mechanism made physical, such as a muddy shortcut swallowing a clean lane.
- **Symbol:** one isolated object used in the story trail, such as hooked nines or a megaphone on a staircase.

Every image should answer at least one of these questions:

- What happened?
- What force is operating?
- What should be remembered?

If it answers none, it is decoration.

### Asset rules

- Keep one illustration language across the issue.
- Use a limited palette tied to the publication identity.
- Give pane art a composition with deliberate negative space for copy.
- Give trail symbols one object, strong contrast, and generous internal margin.
- Do not put critical copy inside generated images.
- Inspect generated text and numerals; image models can invent labels and totals.
- Export pane art and symbols separately.

## 7. Contrast must survive arbitrary art

A teaser that is readable on one pane may disappear when it lands over a black region in the next illustration.

Never rely on the sampled color beneath overlaid text. Use one of these deterministic treatments:

- a paper-colored optical halo;
- a controlled gradient fade in the art;
- a solid high-contrast reading field;
- automatic placement into a reserved negative-space region.

The optical halo is useful when a hard card would damage the composition. It should be large enough to protect the entire transition sentence and control, not only the arrow.

Contrast QA must be performed on the darkest and lightest panes, not only the first pane.

## 8. Preserve asymmetry without losing a system

The visual system should be consistent in behavior, not identical in geometry.

Keep stable:

- progression state;
- reading hierarchy;
- transition behavior;
- trail position;
- animation timing;
- accessibility semantics;
- publication palette and illustration language.

Allow to vary:

- image scale and crop;
- copy width and vertical position;
- direction of visual movement;
- presence of a delayed aside;
- density of the final pane;
- relationship between copy and image.

This avoids both extremes: a pile of unrelated artboards and a repetitive deck of cards.

## 9. End as a magazine issue

The closing pane should not simply say “the end,” and it should not become an infinite recommendation feed.

A useful closing pane contains:

1. A direct question about whether the reader learned something or gained a new view.
2. A brief explanation of what Vector Magazine is.
3. A self-aware follow or subscription request.
4. Annotated channels describing how the current issue changes in each medium.
5. A deliberately finite selection of three other topics in the same format.
6. An unfolded, clickable and factually annotated map of the issue just completed.

The engagement request may acknowledge its own mechanics. In an issue about competitive attention, labeling the closing request as “engagement farming” strengthens rather than breaks the editorial voice. On larger screens, the section label can preserve both explanation and action: `THIS ISSUE, IN OTHER FORMS — SUBSCRIBE AND FOLLOW`. On small screens, `FOLLOW` is enough.

Do not make channel names appear interactive until real destination URLs exist.

## 10. Recommended component and data model

Use one progression component with content-driven panes.

```ts
type VignetteBeat = {
  trace: string;       // Short accessible name for the path
  image: string;       // Full-pane art
  icon: string;        // Dedicated trail symbol
  alt: string;         // Description of pane art
  title: string;       // Display-level proposition
  lead: string;        // Primary explanation
  slow: string;        // Delayed implication or qualification
  aside?: string;      // Optional opening prompt or boundary
  next: string;        // Narrative transition to the next beat
  outro?: boolean;     // Enables finite issue closure
};
```

Recommended state:

```ts
current: number   // Currently visible beat
furthest: number  // Furthest beat reached; used only for fog-of-war treatment
```

Rules:

- `current` may jump to any beat from the connected path.
- `furthest` only increases.
- Future beats render in the trail as fog of war but remain clickable.
- Advancing from the final beat restarts or exits explicitly.
- Keyboard, pointer, horizontal swipe and vertical swipe navigation call the same state transition.

Avoid storing “seen” as a separate array unless the story can branch. For a linear vignette, `furthest` is sufficient and prevents contradictory state.

## 11. Pane implementation pattern

Recommended DOM order:

```text
main story
  visually hidden publication title
  story trail navigation
  current pane
    meaningful image
    copy
      optional aside
      title
      lead
      delayed text
      optional issue closure
    narrative transition button
```

Implementation notes:

- Use `100dvh`, not only `100vh`, for mobile browser chrome.
- Keep the normal vignette viewport scroll-free.
- Remount the pane by beat key when entrance sequencing must restart.
- Respect `prefers-reduced-motion` and make all content immediately visible.
- Use real buttons for every path node and the forward control.
- Keep fog-of-war nodes operable and give every path button a complete accessible name.
- Keep meaningful pane-image alt text; trail symbols may use empty alt text because their buttons already have accessible names.
- Test long localized strings in titles and transitions.

## 12. Responsive behavior is a separate composition

Desktop geometry cannot simply be scaled down.

On narrow screens:

- reduce art height and let it occupy the upper field;
- place copy in the lower field;
- retain the story trail at the edge;
- preserve transition text instead of hiding it;
- shorten line lengths before shrinking body text;
- simplify dense closing recommendations carefully.
- accept both horizontal and vertical swipe gestures; use `touch-action` and pointer handling that work in Android Chrome.
- keep a dedicated bottom safe zone large enough for the complete transition message and circular control.
- switch the final unfolded path to a compact horizontal connected strip on short screens when a vertical map would collide with the colophon.

If a closing pane cannot fit without unreadably small text, allow that pane to scroll or split it into a closure beat and a recommendations beat. Breaking the no-scroll rule once is better than breaking legibility.

## 13. Performance and asset delivery

The prototype accumulated many large PNGs and produced a deployment archive above 50 MB. This is acceptable for exploration but not a publication standard.

Before production:

- convert photographic or full-pane raster art to AVIF or WebP;
- preserve PNG only where lossless edges or alpha are required;
- generate desktop and mobile sizes;
- use `srcset` and `sizes` or an image component with equivalent output;
- preload only the current and next pane;
- lazy-load later panes and recommendation art;
- give trail symbols small dedicated files rather than loading full pane art;
- measure total transferred bytes on a cold mobile load.

Suggested budgets:

- initial HTML, CSS, and JavaScript: under 250 KB compressed;
- first pane art: under 400 KB;
- each later pane art: under 500 KB;
- each trail symbol: under 30 KB;
- initial transferred payload: under 1 MB where practical.

## 14. Failure log and corresponding rule

| Failure | Why it failed | Rule |
|---|---|---|
| Long scroll of sparse sections | Reader controlled sequence but not attention | Use deliberate panes with explicit progression |
| Header, breadcrumb, and bottom index | Felt like a slide deck or product UI | Let the story path carry orientation |
| Many boxes and colors | Created menu semantics and visual noise | Use whitespace, asymmetry, and one active accent |
| Tiny qualification text | Important nuance looked optional | Use two semantic text levels |
| Bullet-like fact rows | Produced scanning without synthesis | Write causal prose and stage its appearance |
| Stock-style scene on every pane | Added atmosphere but little meaning | Mix scenes, metaphors, and dedicated symbols |
| Main art reused as trail thumbnails | Complex images collapsed into black ovals | Create separate jumbo symbols |
| Only visited icon visible initially | First symbol lacked context | Render future beats as fog of war |
| Literal footprints | Illustrated the word “steps,” not the story | Represent each beat with its own content symbol |
| Very short connector segments | Read as dots, not a path | Reserve visible distance between symbols |
| Generic “Next” control | Failed to bridge conceptual jumps | Make the transition a sentence in the argument |
| Teaser over uncontrolled art | Became black-on-black or white-on-white | Add deterministic contrast protection |
| Creator-specific opening | Excluded most readers | Begin with the shared viewer experience |
| Final thesis as final pane | Ended the argument but not the issue | Add Vector colophon, annotated distribution, an unfolded issue map and three other topics |
| Separate logo, issue number and slide counter | Added visual noise and presentation chrome | Make issue identity and position one responsive Vector mark |
| Small or bottom-aligned counter digits | Failed on phone screens and did not read as current/total | Enlarge both digits and centre them against the `V` slant |
| Unseen trail nodes disabled | Made the path a locked wizard rather than a reader-controlled magazine | Keep fog-of-war styling but allow direct navigation |
| Vertical path on a short closing pane | Collided with colophon and forward control | Use a compact connected horizontal strip below 620px height |
| Platform names without explanation | Mixed distribution with recommendations | Annotate how the same issue changes by medium, then separate other topics |

## 15. Pre-publish acceptance checklist

### Editorial

- [ ] The first pane begins with a broadly recognizable experience.
- [ ] Every pane advances one causal or conceptual step.
- [ ] The transition sentence makes the next pane feel necessary.
- [ ] Important qualifications are not visually demoted.
- [ ] The conclusion states the topic’s actual evidence boundary and does not overclaim certainty or a solution.
- [ ] The issue has a deliberate closing state.

### Perception

- [ ] Each pane has a documented immediate, primary, explanatory, settled, and forward layer.
- [ ] The first three seconds of every pane have one dominant visual event.
- [ ] Pane art remains meaningful without the copy.
- [ ] Trail symbols remain recognizable at rendered size.
- [ ] Future, current, and visited trail states are distinguishable without labels.
- [ ] Connecting lines read as lines, not dots.
- [ ] Overlay text remains legible over the darkest and lightest art.

### Interaction

- [ ] Forward, backward, keyboard, touch, and trail navigation agree.
- [ ] Future trail nodes are visually fogged but remain openable.
- [ ] Visited trail nodes remain reachable.
- [ ] Horizontal and vertical swipe directions match button and keyboard navigation.
- [ ] Reduced-motion mode exposes all content immediately.
- [ ] Focus states are visible.
- [ ] The final control has an unambiguous action.

### Responsive and performance

- [ ] The composition works at desktop, tablet, and narrow mobile widths.
- [ ] No essential sentence is hidden on mobile.
- [ ] Body text never shrinks merely to preserve a no-scroll claim.
- [ ] The transition control has enough bottom safe space and overlaps no copy.
- [ ] The final pane uses a compact path treatment on short screens when necessary.
- [ ] Images use appropriate dimensions and modern compression.
- [ ] Initial network payload meets the publication budget.
- [ ] Social-preview text has been visually checked for generation errors.

## 16. Issue-specific record: *Everyone Has to Do Bad Things* (Vector № 3)

This issue established the current magazine shell, but its argument and visual language are not universal defaults.

### Editorial arc

1. Open with the reader’s feed: screaming faces and screaming type, not with a creator making a thumbnail.
2. Name the rule: a tactic that wins creates pressure for competitors to copy it.
3. Widen the claim through recognizable recurrences: tax excluded from shelf prices, mailing-list interruptions and prices ending in `.99`.
4. Scale the same pressure into politics without claiming that every politician is dishonest.
5. Reject a false solution. Honest actors probably exist; the visibility and engagement filters make them harder to see.
6. End with the reader question: is honesty virtue, luxury, or both?

### Topic-specific thesis boundaries

- `Has to` describes competitive pressure; it does not erase responsibility.
- Do not claim that nobody behaves honestly.
- Do not invent an easy individual solution where the issue is a selection equilibrium.
- Explain the moat: money, reputation, monopoly, loyal community or protective rules can let honest actors survive the visibility filter.
- The free-will digression belongs only if it helps explain unpredictability and prior context; it is not part of the reusable magazine shell.

### Topic-specific visual language

- Warm paper, black ink, signal red and muted yellow.
- Rough editorial collage and woodcut-like scenes.
- Jumbo symbols: screaming feed, race/shortcut, tax receipt, popup hook, hooked nines, political megaphone and shared floor.
- Asymmetrical compositions with art entering from the right and a paper halo around reading copy.
- A short-screen closing pane converts the vertical unfolded path into a seven-node horizontal strip.

## 17. Issue-specific record: *The Stolen Context* (Vector № 2)

The migration of *The Stolen Context* tested whether the magazine shell could survive a different epistemic task and a different visual style. It could: the interaction system remained stable while the issue changed from a social-equilibrium argument to a causal-inference argument.

### Editorial arc

1. Open with the uncanny reader anecdote: an unusual subject is discussed and a precise ad follows.
2. Separate the observed match from the missing causal route.
3. Present the microphone story fairly as intuitive and technically possible, then name the extra assumptions it requires.
4. Restore the context before the thought: season, place, bodies, media, life stage and recent events influence what people discuss.
5. Explain group context and collaborative filtering without reducing it to `your partner searched for it`.
6. Add the perceptual layer: selective attention, frequency illusion, memory and coincidence make matching impressions disproportionately visible.
7. Treat free will as unpredictability rather than a causeless exception. A hard-to-predict thought may still have prior context.
8. Apply Occam’s razor: known context, inference and attention are sufficient for the default explanation, while leaving bounded room for permission abuse or targeted surveillance.

### Topic-specific thesis boundaries

- Do not say that phone listening has been universally disproven.
- Do not treat temporal proximity as a demonstrated causal route.
- Do not use one documented inference case as proof of the mechanism behind every uncanny ad.
- `Sufficient to explain the phenomenon` is weaker and more defensible than `the alternative never occurs`.
- Group context is a statistical relation across cohorts, places, devices and behavior sequences. It is not merely a hidden search performed by a known partner.
- A recommendation can feel personal because the model predicts a cohort well, not because it possesses a transcript of the reader’s sentence.
- The philosophical free-will pane is specific to this issue’s claim about supposedly spontaneous ideas; it is not mandatory Vector doctrine.

### Topic-specific visual language

- Near-black navy, icy cyan, ultraviolet violet, hot magenta and pale signal-white.
- Screenprint grain combined with radar grids, phosphorescent traces, constellations and instrument-like diagrams.
- Documentary case images are cooled and partially abstracted; mechanism panes use large spatial drawings rather than explanatory cards.
- `ECTOR` changes for this issue: the `E` becomes outlined signal type and the `O` becomes a luminous radar ring. The fixed `V`, arrow geometry, counter and issue-number placement remain unchanged.
- Dedicated trail imagery is a coherent eight-symbol sprite: uncanny phone match, missing bridge, listening pipeline, prior-context orbit, cohort network, attention spotlight, unpredictable person and Occam razor.
- The trail sprite and case imagery are served as WebP. The generated sprite fell from roughly 1.9 MB as PNG to under 100 KB as WebP without losing icon-scale detail.

### Migration lessons

- Port the behavior, not the CSS theme. Copying the warm paper palette or woodcut treatment would have made Vector look like one issue rather than a magazine.
- A common shell can support both photographic scenes and code-native diagrams when they share a deliberate illustration language.
- The opening pane can contain a small dotted example selector because examples are sibling evidence inside one beat; it should not turn the main issue path into a carousel.
- Keep the topic’s evidence discipline inside the prose. The shared visual machinery must not make an uncertain causal claim feel more certain than it is.
- A sprite sheet is an efficient way to obtain coherent dedicated path symbols, provided the source grid is regular and CSS positions are deterministic.

## 18. What is common and what is issue-specific

After two issues, the boundary is clearer.

### Common Vector system

- The attention contract and five-stage discovery plan for each pane.
- One dominant image or diagram, one display size, one reading size and deterministic text contrast.
- The fixed `V`/arrow geometry, integrated current/total counter, `№` issue marker and logo presence on every pane.
- A connected content-symbol trail with clickable fog-of-war future beats.
- Argument-bearing transitions, keyboard control, horizontal and vertical swipes, and a bottom safe zone.
- An opening colophon link and a finite final pane with publication explanation, annotated formats, other topics and the factually unfolded path.
- Responsive recomposition rather than proportional scaling, including the short-phone path strip.
- Accessible names, reduced-motion behavior and image performance budgets.

### Issue-specific layer

- The opening anecdote, causal sequence, number of beats and evidence boundary.
- Palette, texture, image medium, motion character and the styling of `ECTOR`.
- The balance of scene, metaphor, documentary image and code-native diagram.
- The content and silhouette of every trail symbol.
- Inner controls that belong to one beat, such as a case selector.
- The closing reader question and any philosophical or moral qualification.
- Channel annotations, which should describe the actual treatment of that issue rather than reuse generic copy.

The test for a future decision is: if changing it would make every issue easier to recognize and navigate, it probably belongs to the shared system. If changing it would make one argument clearer or give one topic its own atmosphere, it probably belongs to the issue layer.

## 19. Working principle

The reusable unit is not the slide. It is the **attention contract**:

> Show one thing clearly, name what it means, deepen it without demoting it, and make the next thought irresistible.

Everything else—the data model, image system, trail state, animation, and responsive layout—exists to preserve that contract.
