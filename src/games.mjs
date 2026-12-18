// The games. The home page lists every game here; the first with
// `featured: true` gets the big card. A new game is a new entry plus its
// page in src/pages.mjs and its images under public/<slug>/.
//
// Say only what is true of the build today: no release date, price, Catalog
// listing or feature that is not built (tests/honesty.test.mjs holds this).

export const games = [
  {
    slug: "throwing-wood",
    title: "Kubb: Throwing Wood",
    featured: true,
    status: "In development",
    started: "2026-11-13",
    summary:
      "A game of Kubb for the Playdate, thrown with the crank. Batons, kubbs and the king are solid bodies in a physics simulation at real size, so what falls is worked out, not chosen.",
    card: {
      src: "/throwing-wood/card.png",
      width: 350,
      height: 155,
      alt: "The crowned king and two kubbs flank the Throwing Wood logo.",
    },
    record: "https://thingelstad.xyz/things/kubb-throwing-wood/",
    // A test build for friends to sideload: not a release. Built with
    // `make release` in the game's repository and published with the site under downloads/.
    build: {
      version: "3.2.0",
      date: "2026-12-17",
      url: "https://playdate.thingelstad.xyz/throwing-wood/downloads/ThrowingWood-3.2.0.pdx.zip",
      file: "ThrowingWood-3.2.0.pdx.zip",
      size: "999 KB",
      sha256:
        "f463aca08e6f4d1ae7619385b47eefe96e710a8cd65cd1f42a572a2b3f482792",
    },
  },
];

export const featured = games.find((game) => game.featured);
