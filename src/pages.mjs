// Every page of the site, as the path it is served at and its HTML.
import { esc, layout } from "./layout.mjs";
import { featured, games } from "./games.mjs";
import { SITE_TITLE, ref } from "./site.mjs";

const longDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

// A Playdate screen: 400 x 240, shown at its 2x size, pixels kept square.
function screen({ src, alt, caption, kind }) {
  return `<figure class="shot shot--${kind}">
  <div class="shot__screen"><img src="${src}" alt="${esc(alt)}" width="800" height="480" loading="lazy" decoding="async"></div>
  <figcaption><span class="tag${kind === "design" ? " tag--design" : ""}">${kind === "design" ? "Design mock-up" : "Simulator capture"}</span> ${esc(caption)}</figcaption>
</figure>`;
}

const ARROW_DOWN = `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v10M3 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg>`;
const ARROW_RIGHT = `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h10M8 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg>`;
const CRANK = `<svg class="plaque__crank" viewBox="0 0 22 22" width="22" height="22" aria-hidden="true"><circle cx="11" cy="11" r="3" fill="currentColor"/><path d="M11 11h8" stroke="currentColor" stroke-width="3"/><rect x="16" y="8" width="5" height="6" fill="currentColor"/></svg>`;

// A 1-bit screen in a black bezel, with a crank on its right.
function device({ src, alt, caption }) {
  return `<figure class="device">
      <div class="device__bezel"><div class="device__screen"><img src="${src}" alt="${esc(alt)}" width="800" height="480"></div></div>
      <svg class="device__crank" width="56" height="120" viewBox="0 0 56 120" aria-hidden="true"><rect x="0" y="44" width="16" height="32" fill="#000"/><g class="device__crank-arm"><rect x="14" y="56" width="34" height="8" fill="#000"/><rect x="40" y="46" width="14" height="28" rx="3" fill="#000"/></g></svg>
      ${caption ? `<figcaption class="label">${esc(caption)}</figcaption>` : ""}
    </figure>`;
}

// The gameplay reel: 800 x 480 H.264 with no sound, its first frame as the
// poster, and a 400 x 240 two-colour GIF for browsers without video.
const REEL_VERSION = "3.2.0"; // the build it was captured from
const REEL = `/throwing-wood/reel/throwing-wood-${REEL_VERSION}`;

const SCREENS = [
  {
    file: "title",
    alt: "The crowned king and two kubbs flank the Throwing Wood logo above four menu options.",
    caption:
      "Play against the Playdate, pass it around, practice or pick your players.",
  },
  {
    file: "wind-up",
    alt: "Aiming at the middle kubb with the prompt PRESS ON THE MARK beside the timing bar.",
    caption: "Press again when the bar crosses the solid mark.",
  },
  {
    file: "flight",
    alt: "A baton turns in the air on its way to the far baseline.",
    caption: "The camera follows the baton across the pitch.",
  },
  {
    file: "hit",
    alt: "A burst reading TOK! marks the instant a baton hits a kubb.",
    caption: "The game slows down at the moment of impact.",
  },
  {
    file: "result",
    alt: "One kubb down. The throw reads POWER ON, ON TIME, STEADY and STRAIGHT.",
    caption: "Check your power and release timing after each throw.",
  },
  {
    file: "drill",
    alt: "A kubb in the air with a target circle to the right of the king.",
    caption: "Throw a fallen kubb back into play.",
  },
  {
    file: "hand-off",
    alt: "Team B takes the Playdate to throw two kubbs followed by four batons.",
    caption: "The handoff shows what fell and what to throw next.",
  },
  {
    file: "baseball",
    alt: "Baseball Kubb in the bottom of the first. The Playdate leads 1 to 0, with six batons left to throw.",
    caption: "Baseball Kubb: six batons or three strikes, then swap.",
  },
  {
    file: "winner",
    alt: "Team B wins by toppling the king in six turns with a 79% baton hit rate.",
    caption: "The game saves the score sheet. Press A for a rematch.",
  },
];

const DESIGNS = [
  {
    file: "aim",
    alt: "Design board: aiming, with a black rail on top, the king on the centerline, the minimap bottom left and the swing gauge bottom right.",
    caption:
      "Aiming: a black rail on top, the minimap and the gauge at the bottom, and nothing in the middle.",
  },
  {
    file: "flight",
    alt: "Design board: a baton in the air, white with two black bands and speed lines behind it.",
    caption:
      "In flight: a white baton with two black bands and three speed lines.",
  },
  {
    file: "hit",
    alt: "Design board: a burst reading TOK! as a baton tips a kubb.",
    caption: "The hit, with a TOK! burst.",
  },
  {
    file: "king",
    alt: "Design board: a baton gone past the king, and a flag reading KING STANDS.",
    caption:
      "The king: four points on the crown, a black collar, a ring and one diamond.",
  },
  {
    file: "hand-off",
    alt: "Design board: the hand-off card, pass the Playdate to BIRCH, with a map of the pitch.",
    caption: "The hand-off card. ASH and BIRCH stand in for team names.",
  },
  {
    file: "winner",
    alt: "Design board: ASH WINS, with turns, minutes and hit rate, and a broken king in a burst.",
    caption: "The winner card.",
  },
];

function home({ tinylytics }) {
  const others = games.filter((game) => game !== featured);
  const inDev = games.filter((game) => game.status === "In development").length;
  const kicker =
    inDev === 1 ? "One game in development" : `${inDev} games in development`;
  const body = `<section class="hero">
  <div class="hero__inner frame">
    <div>
      <p class="label kicker">${kicker}</p>
      <h1 class="display">Playdate<br>games</h1>
      <p class="lede">Games Jamie Thingelstad is making for the Playdate, the small handheld with a black-and-white screen and a crank on its side.</p>
      <p><a class="button button--paper" href="#featured-title">See the game${ARROW_DOWN}</a></p>
    </div>
    ${device({ src: "/throwing-wood/title.png", alt: "The crowned king and two kubbs flank the Throwing Wood logo above four menu options.", caption: "The title screen. Hover to invert." })}
  </div>
</section>
<div class="strip" aria-hidden="true"></div>
<section class="frame" aria-labelledby="featured-title">
  <p class="label">Featured</p>
  <article class="feature">
    <a class="feature__art" href="/${featured.slug}/" tabindex="-1" aria-hidden="true"><img src="${featured.card.src}" alt="" width="${featured.card.width * 2}" height="${featured.card.height * 2}"><span class="sticker">${esc(featured.status)}</span></a>
    <div class="feature__text">
      <h2 class="display" id="featured-title"><a href="/${featured.slug}/">${esc(featured.title)}</a></h2>
      <p>${esc(featured.summary)}</p>
      <p class="meta"><span class="dot" aria-hidden="true"></span>Started ${longDate(featured.started)}. Not released; a test build is on its page for friends to try.</p>
      <p><a class="button" href="/${featured.slug}/">About the game${ARROW_RIGHT}</a></p>
    </div>
  </article>
</section>
<section class="frame facts" aria-label="About the Playdate games">
  <div class="facts__grid">
    <div class="fact"><h3 class="label">The screen</h3><p>400 by 240 pixels, one bit. Everything on it is black or white; grey is a checker.</p></div>
    <div class="fact"><h3 class="label">The crank</h3><p>Wind the crank for power. Press to start the swing, then press again on the mark to throw.</p></div>
    <div class="fact"><h3 class="label">The build</h3><p>Lua and the Playdate SDK. Jamie plays each build on his own Playdate.</p></div>
  </div>
</section>
${
  others.length
    ? `<section class="frame" aria-labelledby="games-title"><h2 class="display" id="games-title">More games</h2><ul class="games">${others
        .map(
          (game) =>
            `<li><a href="/${game.slug}/">${esc(game.title)}</a> <span class="tag">${esc(game.status)}</span></li>`,
        )
        .join("")}</ul></section>`
    : ""
}`;
  return layout({
    path: "/",
    title: SITE_TITLE,
    description:
      "Games Jamie Thingelstad is making for the Playdate. First up: Kubb: Throwing Wood, a game of Kubb thrown with the crank, in development.",
    body,
    tinylytics,
  });
}

function throwingWood({ tinylytics }) {
  const game = games.find((g) => g.slug === "throwing-wood");
  const body = `<article class="game">
<section class="hero hero--game">
  <div class="hero__inner frame">
    ${device({ src: "/throwing-wood/title.png", alt: "The crowned king and two kubbs flank the Throwing Wood logo above four menu options." })}
    <div class="game__intro">
      <p class="label kicker">${esc(game.status)}</p>
      <h1 class="display">${esc(game.title).replace(": ", ":<br>")}</h1>
      <p class="lede">A game of Kubb for the Playdate. The crank is the throwing arm.</p>
    </div>
  </div>
</section>
<div class="strip" aria-hidden="true"></div>

<section class="frame reel" aria-labelledby="play">
  <h2 class="display" id="play">See it play</h2>
  <figure class="shot shot--screen">
    <div class="shot__screen"><video src="${REEL}.mp4" poster="${REEL}-poster.png" width="800" height="480" autoplay muted loop playsinline controls preload="metadata" aria-label="Kubb: Throwing Wood in play, 21 seconds with no sound.">
      <img src="${REEL}.gif" alt="Kubb: Throwing Wood in play, a 21-second reel." width="800" height="480">
    </video></div>
    <figcaption><span class="tag">Simulator capture</span> Test build ${esc(REEL_VERSION)} in the Playdate Simulator. Team A takes the Playdate, throws two batons and passes it to Team B. 21 seconds, no sound.</figcaption>
  </figure>
  <p><a class="button" href="#try">Try the test build${ARROW_DOWN}</a></p>
</section>
<script>if (matchMedia("(prefers-reduced-motion: reduce)").matches) for (const v of document.querySelectorAll(".reel video")) { v.removeAttribute("autoplay"); v.pause(); }</script>

<section class="frame prose" aria-labelledby="what">
  <h2 class="display" id="what">What it is</h2>
  <p>Kubb is a lawn game played with wooden blocks. Each side throws batons at the other side’s kubbs, the kubbs knocked down are tossed back into play, and the side that clears every kubb and then topples the king wins.</p>
  <p>Throwing Wood plays it on the Playdate’s 400 by 240 pixel black-and-white screen. The pitch is five meters by eight, drawn from behind the thrower. Batons, kubbs and the king are solid bodies in a physics simulation at their real sizes, so what falls is worked out, not chosen: a baton can tumble, skid, glance off a stake or knock one kubb into the next. A baton thrown side-on spins like a helicopter, and it does not count.</p>
  <p>Play offline against the computer or pass one Playdate between two teams. Matches follow the U.S. National Kubb Championship rules with a 2-4-6 opening. Each finished match is written as a game file in <a href="${ref("https://thingelstad.xyz/things/planet-kubb-score/", "game")}">Planet Kubb Notation</a>.</p>
  <p>No Playdate? The same game plays in a browser at <a href="${ref("https://throwingwood.com/", "game")}">throwingwood.com</a>. It runs this game’s own rules and physics, in color, with the same timed throw on a touch screen, and friends can join one pitch from their own browsers by opening a link.</p>
</section>

<section class="frame" aria-labelledby="status">
  <div class="plaque">
    <div class="plaque__head"><h2 class="display" id="status">Where it stands</h2>${CRANK}</div>
    <div class="plaque__body">
    <p>Started ${longDate(game.started)} and in development. It is not released and there is no release date. A test build, ${esc(game.build.version)} of ${longDate(game.build.date)}, is <a href="#try">here to try</a>. It may still change, and it may break.</p>
    <div class="plaque__cols">
      <div>
        <h3 class="label"><span class="swatch swatch--now" aria-hidden="true"></span>Playable now</h3>
        <ul>
          <li>Play against the computer at Beginner, Club or Pro. Watch its throws from the side.</li>
          <li>Pass and play: a whole match for two teams of one to six, passing one Playdate.</li>
          <li>Saved players, each with their own history and their own throw level: EASY, STANDARD or HARD.</li>
          <li>HOW TO PLAY and HOW TO THROW: the rules of Kubb on six short cards, then the throw walked through on the practice pitch.</li>
          <li>Practice: seven drills, among them DOUBLES and THE WALL, and an open pitch to throw on.</li>
          <li>A grass pitch, with wind if you want it.</li>
          <li>The knock of wood on wood, recorded from a real set.</li>
          <li>A match left part way carries on later; finished games can be read back as score sheets.</li>
        </ul>
      </div>
      <div>
        <h3 class="label"><span class="swatch swatch--later" aria-hidden="true"></span>Not built yet</h3>
        <ul>
          <li>Sharing a finished game’s score sheet.</li>
          <li>An ice pitch.</li>
        </ul>
      </div>
    </div>
    </div>
  </div>
</section>

<section class="frame prose" aria-labelledby="crank">
  <h2 class="display" id="crank">Throwing with the crank</h2>
  <p>The crank is the throwing arm, and the throw is all timing. Turn the crank back to wind the arm: the further back, the further the throw, and the arm stays where you leave it. Press the d-pad (or <kbd class="key">A</kbd> or <kbd class="key">B</kbd>) to start the swing, then press again as it crosses the solid mark to let go. The bar at the right edge shows how far to wind and where the mark is. An early release flies low and a late one flies high. If you miss the timing window, try again. EASY slows the swing. HARD narrows the mark.</p>
  <p>You can just point and throw: the target circle starts on a kubb, you stand behind it, the arc is chosen for you, and you only wind and time the swing. The view is first person; while <kbd class="key">B</kbd> is held it swings out over your shoulder. A drilled kubb can be given spin, which rolls it sideways once it lands.</p>
  <p>The game teaches it too. In PRACTICE, HOW TO PLAY covers the rules of Kubb on six short cards, and HOW TO THROW walks through the throw on the practice pitch with the real crank and buttons.</p>
  <table class="controls">
    <caption class="label">Before the throw</caption>
    <tbody>
      <tr><th scope="row">D-pad</th><td>Move the target circle (before the crank is wound). It does not lock onto a kubb, so you can aim off one for the wind.</td></tr>
      <tr><th scope="row">Hold <kbd class="key">A</kbd>, d-pad</th><td>Walk along the throwing line, step back, or come forward to the advantage line</td></tr>
      <tr><th scope="row">Hold <kbd class="key">B</kbd>, d-pad <kbd class="key" aria-label="up">▲</kbd><kbd class="key" aria-label="down">▼</kbd></th><td>Plan the arc</td></tr>
      <tr><th scope="row">Hold <kbd class="key">B</kbd>, d-pad <kbd class="key" aria-label="left">◀</kbd><kbd class="key" aria-label="right">▶</kbd></th><td>Tilt the baton, or spin a drilled kubb</td></tr>
      <tr><th scope="row">Crank back</th><td>Wind the arm for distance</td></tr>
      <tr><th scope="row">D-pad, <kbd class="key">A</kbd> or <kbd class="key">B</kbd></th><td>Start the swing; press again on the solid mark to let go</td></tr>
    </tbody>
  </table>
  <p class="meta">The feel of the throw is tuned on a real Playdate as the game is built, so the controls may still change.</p>
</section>

<section class="frame prose" aria-labelledby="try">
  <h2 class="display" id="try">Try the test build</h2>
  <p>Version ${esc(game.build.version)} was built on ${longDate(game.build.date)}. This test build may still change or break.</p>
  <h3>New in ${esc(game.build.version)}</h3>
  <ul>
    <li>Play Baseball Kubb against the Playdate, for 6 to 9 innings. Andy Terveer created Baseball Kubb.</li>
    <li>Turn on Stacking, and kubbs that touch stand as one stack.</li>
    <li>Throws run smoother, with no long pause at the end.</li>
    <li>A dot shows where your drilled kubb will land.</li>
  </ul>
  <p><strong>Finish your match before updating.</strong> You can’t resume a match started in 3.2.0. Your players, histories, finished games and drill records carry over.</p>
  <p><a class="button" href="${game.build.url}" download>${esc(game.build.file)} (${esc(game.build.size)})${ARROW_DOWN}</a></p>
  <ol>
    <li>Download the file above and keep it zipped.</li>
    <li>Sign in at <a href="https://play.date/account/sideload/">play.date</a>, open your account’s Sideload page and upload it. Your Playdate must be registered to your account.</li>
    <li>On the Playdate, open the Game Library (Settings, then Games, on older system versions), refresh the list if it has not, and download Kubb: Throwing Wood.</li>
  </ol>
  <p class="meta">A newer build goes the same way and replaces this one.</p>
</section>

<section class="frame" aria-labelledby="screens">
  <h2 class="display" id="screens">Screens</h2>
  <p class="section-note">Captured in the Playdate Simulator from build ${esc(game.build.version)} at twice the Playdate’s size.</p>
  <div class="shots">
${SCREENS.map((s) => screen({ ...s, src: `/throwing-wood/screens/${game.build.version}/${s.file}.png`, kind: "screen" })).join("\n")}
  </div>
</section>

<section class="frame" aria-labelledby="look">
  <h2 class="display" id="look">The look: Woodcut</h2>
  <p class="section-note">A design session on November 13, 2026 settled the look: three tones, hard shadows and a white pitch. White is wood still standing, grey is wood that is down, and black is outline, shadow and anything spent. These are design boards, not screenshots, and parts of them are not in the game yet.</p>
  <div class="shots">
${DESIGNS.map((s) => screen({ ...s, src: `/throwing-wood/design/${s.file}.png`, kind: "design" })).join("\n")}
  </div>
</section>

<section class="frame prose" aria-labelledby="built">
  <h2 class="display" id="built">How it is being built</h2>
  <p>Jamie began it on ${longDate(game.started)}. Claude writes the code, in Lua with the Playdate SDK, and Jamie plays each build on his own Playdate and says what is wrong with it.</p>
  <p>The physics, the rules and the notation are plain Lua with tests that run on a computer. Scripted runs in the Playdate Simulator wind up and throw on their own and save frames along the way; the screens above come from those runs. Every game file the tests produce has to pass the Planet Kubb Notation parser.</p>
  <p>The fuller record, with more screens, the design brief and the first match played on a Playdate, is on <a href="${ref(game.record, "game")}">Things I’ve built</a>.</p>
</section>
</article>`;
  return layout({
    path: "/throwing-wood/",
    title: `${game.title}: a Kubb game for the Playdate`,
    description:
      "A game of Kubb for the Playdate, thrown with the crank, in development. Pass-and-play matches in a physics simulation at real size, saved in Planet Kubb Notation.",
    body,
    tinylytics,
  });
}

function notFound({ tinylytics }) {
  return layout({
    path: "/404.html",
    nav: "",
    title: `Not found: ${SITE_TITLE}`,
    description: "There is no page at this address.",
    noindex: true,
    tinylytics,
    body: `<section class="intro frame">
  <h1 class="display">Missed</h1>
  <p class="lede">There is no page at this address. The baton went wide.</p>
  <p><a class="button" href="/">Back to the games</a></p>
</section>`,
  });
}

// Each page, with the files it is made from (for the sitemap's lastmod).
export const PAGES = [
  {
    path: "/",
    file: "index.html",
    render: home,
    sources: [
      "src/pages.mjs",
      "src/games.mjs",
      "src/layout.mjs",
      "public/style.css",
    ],
  },
  {
    path: "/throwing-wood/",
    file: "throwing-wood/index.html",
    render: throwingWood,
    sources: [
      "src/pages.mjs",
      "src/games.mjs",
      "src/layout.mjs",
      "public/style.css",
      "public/throwing-wood",
    ],
  },
  {
    path: "/404.html",
    file: "404.html",
    render: notFound,
    sources: [],
    noindex: true,
  },
];
