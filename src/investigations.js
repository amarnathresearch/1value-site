/* Investigation tab: open questions 1value is pursuing on a story.
   Rules: every question rests on a sourced fact ("why"); it names where the answer must come from;
   it implies no motive the record does not support. A question changes status only with a source.
   status: "open" | "partial" | "answered"   (answer + answerSource required for partial/answered) */
const INVESTIGATIONS = {
  "TN-2026-039": {
    reviewed: "2026-12-14",
    groups: [
      ["escape", "How did it get out?"],
      ["wall", "Why did the outer wall fail?"],
      ["decisions", "Decisions and timing"],
      ["account", "Accountability"]
    ],
    questions: [
      { g: "escape", status: "open",
        q: "Which barrier failed, and how?",
        why: "The State says the tiger damaged the latch while the lock stayed intact. Unnamed sources say one of two locks was badly damaged and the other in poor condition. The accounts do not fit together.",
        from: "Inquiry report; RTI for the 5 December incident report",
        src: [["The Federal", "https://thefederal.com/category/states/south/tamil-nadu/vandalur-tiger-reserve-central-body-security-audit-possible-lapses-265759"], ["Indian Masterminds", "https://indianmasterminds.com/news/vandalur-tiger-escape-t37-search-operation-256507/"]] },
      { g: "escape", status: "open",
        q: "When were the two locks last inspected and repaired?",
        why: "The second lock exists for when the first fails. If both were weak, the cause is maintenance, not chance.",
        from: "RTI: maintenance and inspection logs, Sept–Dec 2026",
        src: [["Indian Masterminds", "https://indianmasterminds.com/news/vandalur-tiger-escape-t37-search-operation-256507/"]] },
      { g: "escape", status: "open",
        q: "Who checked the tiger after its last feed on Friday night?",
        why: "It was last seen at feeding on 4 December and found missing the next morning.",
        from: "RTI: night-duty roster and keeper log, 4–5 December",
        src: [["The Week (PTI)", "https://www.theweek.in/wire-updates/national/2026/12/05/tiger-escapes-from-vandalur-zoo-in-chennai-search-on-to-recapture.html"]] },
      { g: "escape", status: "open",
        q: "What does the CCTV footage show?",
        why: "Officials said footage was being examined to find how it got out. No finding has been released.",
        from: "Inquiry report; request to release the footage",
        src: [["Madhyamam", "https://madhyamamonline.com/amp/india/maneater-tiger-escapes-from-vandalur-zoo-rescue-centre-search-operation-launched-1579035"]] },
      { g: "wall", status: "open",
        q: "How high was the wall where it crossed, and was it flagged before?",
        why: "Footprints were found where the ground was higher and the wall shorter. The wall is now being raised to 12 feet.",
        from: "RTI: wall specifications and past inspection remarks",
        src: [["DT Next", "https://www.dtnext.in/news/chennai/vandalur-tiger-escape-administrative-inquiry-ordered-compound-wall-height-to-be-raised-to-12-feet"]] },
      { g: "wall", status: "open",
        q: "Was this enclosure approved for a tiger that had killed two people?",
        why: "A conflict tiger needs a higher standard of containment. The Central Zoo Authority has sought a security audit.",
        from: "Central Zoo Authority approval records and audit",
        src: [["The Federal", "https://thefederal.com/category/states/south/tamil-nadu/vandalur-tiger-reserve-central-body-security-audit-possible-lapses-265759"]] },
      { g: "decisions", status: "open",
        q: "Who sought the kill order on day 3, and on what basis?",
        why: "The High Court said the authorisation appeared to be passed mechanically, and later cautioned against external pressure on the Forest Department.",
        from: "Court record; RTI for the director's request and file notings",
        upd: [8, 11] },
      { g: "decisions", status: "open",
        q: "Were enough officials free to handle it?",
        why: "The same week, the Chief Secretary and DGP told the Supreme Court they had to stay in Tamil Nadu for the President's visit, while the Thiruparankundram contempt case and the Karur chargesheet were also due.",
        from: "Deployment orders; government statements",
        story: [["TN-2026-004", 17], ["TN-2026-002", 17]] },
      { g: "decisions", status: "open",
        q: "Which other stories lost attention during the tiger week?",
        why: "From 1 to 14 December this story had more 1value updates than any other. Coverage of Karur and Thiruparankundram in the same days is being measured against earlier weeks.",
        from: "1value coverage analysis (in progress)" },
      { g: "account", status: "open",
        q: "Will the State inquiry and the CZA audit be published, and when?",
        why: "Both were announced. Neither has a public deadline.",
        from: "Forest Department; Central Zoo Authority",
        upd: [13] },
      { g: "account", status: "open",
        q: "Has anyone been held responsible?",
        why: "No disciplinary action had been announced as of 8 December.",
        from: "Government orders",
        src: [["Indian Masterminds", "https://indianmasterminds.com/news/vandalur-tiger-escape-t37-search-operation-256507/"]] }
    ]
  }
};
STORIES.forEach(s => { if (INVESTIGATIONS[s.uid]) s.investigation = INVESTIGATIONS[s.uid]; });
