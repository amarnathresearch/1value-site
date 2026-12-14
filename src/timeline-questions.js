/* Timeline questions: why did each step take as long as it did, and who was responsible for the wait?
   Rules: every date comes from a sourced update on the story (gap[].upd). A question names the office that
   must explain the delay; it does not say anyone caused it on purpose. Durations are computed, not typed. */
const TIMELINE_QUESTIONS = {
 "TN-2026-002": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the CBI need 14 months for its chargesheet, and why is it still not in court?",
    "ta": "CBI-க்குக் குற்றப்பத்திரிகை தயாரிக்க 14 மாதங்கள் ஏன் தேவைப்பட்டன, அது ஏன் இன்னும் நீதிமன்றத்தை அடையவில்லை?"
   },
   "why": {
    "en": "The Supreme Court ordered the probe on 13 October 2025. The chargesheet reached its supervisory committee in December 2026; filing in court was expected but not confirmed.",
    "ta": "2025 அக்டோபர் 13 அன்று உச்ச நீதிமன்றம் விசாரணைக்கு உத்தரவிட்டது. 2026 டிசம்பரில் குற்றப்பத்திரிகை கண்காணிப்புக் குழுவை அடைந்தது; நீதிமன்றத்தில் தாக்கல் உறுதிப்படுத்தப்படவில்லை."
   },
   "who": {
    "en": "CBI; Supreme Court supervisory committee (Justice Ajay Rastogi)",
    "ta": "CBI; உச்ச நீதிமன்றக் கண்காணிப்புக் குழு (நீதிபதி அஜய் ரஸ்தோகி)"
   },
   "from": {
    "en": "Committee review dates; court filing record",
    "ta": "குழு மறுஆய்வுத் தேதிகள்; நீதிமன்றத் தாக்கல் பதிவு"
   },
   "upd": [
    5,
    17
   ],
   "gap": [
    {
     "label": {
      "en": "Probe ordered",
      "ta": "விசாரணை உத்தரவு"
     },
     "d": "2025-10-13",
     "upd": 5
    },
    {
     "label": {
      "en": "Chargesheet to committee",
      "ta": "குழுவுக்குக் குற்றப்பத்திரிகை"
     },
     "d": "2026-12-03",
     "upd": 17
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why was the rally allowed at a venue where another party had been refused?",
    "ta": "மற்றொரு கட்சிக்கு அனுமதி மறுக்கப்பட்ட இடத்தில் இந்தப் பேரணிக்கு ஏன் அனுமதி வழங்கப்பட்டது?"
   },
   "why": {
    "en": "The Supreme Court asked this when it ordered the CBI probe. No answer is on record.",
    "ta": "CBI விசாரணைக்கு உத்தரவிட்டபோது உச்ச நீதிமன்றம் இதைக் கேட்டது. பதில் பதிவில் இல்லை."
   },
   "who": {
    "en": "Karur district police; District Collector",
    "ta": "கரூர் மாவட்டக் காவல்துறை; மாவட்ட ஆட்சியர்"
   },
   "from": {
    "en": "Permission files for both rallies (RTI)",
    "ta": "இரு பேரணிகளுக்குமான அனுமதிக் கோப்புகள் (RTI)"
   },
   "upd": [
    1,
    5
   ],
   "gap": [
    {
     "label": {
      "en": "Crush",
      "ta": "கூட்ட நெரிசல்"
     },
     "d": "2025-09-27",
     "upd": 1
    },
    {
     "label": {
      "en": "Supreme Court asks",
      "ta": "உச்ச நீதிமன்றம் கேள்வி"
     },
     "d": "2025-10-13",
     "upd": 5
    }
   ]
  }
 ],
 "TN-2026-003": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did it take almost 11 months to arrest the main accused?",
    "ta": "முக்கியக் குற்றம் சாட்டப்பட்டவரைக் கைது செய்ய ஏறக்குறைய 11 மாதங்கள் ஏன் ஆனது?"
   },
   "why": {
    "en": "Police had a complaint and a pen drive in October 2025. A fresh FIR now names seven officers over lapses in that first probe.",
    "ta": "2025 அக்டோபரிலேயே காவல்துறையிடம் புகாரும் பென் டிரைவும் இருந்தன. அந்த முதல் விசாரணையின் குறைபாடுகளுக்காக இப்போது ஏழு அதிகாரிகள் மீது புதிய FIR."
   },
   "who": {
    "en": "Greater Chennai Police (Anti-Vice Squad); SIT",
    "ta": "பெருநகர சென்னை காவல்துறை (விபச்சாரத் தடுப்புப் பிரிவு); SIT"
   },
   "from": {
    "en": "First case diary; SIT report on the lapses",
    "ta": "முதல் வழக்கு நாட்குறிப்பு; குறைபாடுகள் குறித்த SIT அறிக்கை"
   },
   "upd": [
    1,
    3
   ],
   "gap": [
    {
     "label": {
      "en": "Case registered",
      "ta": "வழக்குப் பதிவு"
     },
     "d": "2025-10-07",
     "upd": 1
    },
    {
     "label": {
      "en": "Arrest",
      "ta": "கைது"
     },
     "d": "2026-08-29",
     "upd": 3
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why was no chargesheet filed within 90 days in the first case, letting the accused get statutory bail?",
    "ta": "முதல் வழக்கில் 90 நாட்களுக்குள் குற்றப்பத்திரிகை ஏன் தாக்கல் செய்யப்படவில்லை, அதனால் குற்றம் சாட்டப்பட்டவர்கள் சட்டப்பூர்வ பிணை பெற்றனரே?"
   },
   "why": {
    "en": "The special court granted statutory bail on 30 November; the High Court asked the SIT why it had not filed despite recording statements.",
    "ta": "நவம்பர் 30 அன்று சிறப்பு நீதிமன்றம் சட்டப்பூர்வ பிணை வழங்கியது; வாக்குமூலங்களைப் பதிவு செய்தும் ஏன் தாக்கல் செய்யவில்லை என உயர் நீதிமன்றம் SIT-ஐக் கேட்டது."
   },
   "who": {
    "en": "Special Investigation Team; Special Public Prosecutor",
    "ta": "சிறப்புப் புலனாய்வுக் குழு; சிறப்பு அரசு வழக்கறிஞர்"
   },
   "from": {
    "en": "SIT's reply to the High Court",
    "ta": "உயர் நீதிமன்றத்துக்கு SIT அளித்த பதில்"
   },
   "upd": [
    3,
    19
   ],
   "gap": [
    {
     "label": {
      "en": "Arrest",
      "ta": "கைது"
     },
     "d": "2026-08-29",
     "upd": 3
    },
    {
     "label": {
      "en": "Statutory bail",
      "ta": "சட்டப்பூர்வ பிணை"
     },
     "d": "2026-11-30",
     "upd": 19
    }
   ]
  }
 ],
 "TN-2026-006": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the trial take nearly six years?",
    "ta": "விசாரணை ஏறக்குறைய ஆறு ஆண்டுகள் ஏன் நீடித்தது?"
   },
   "why": {
    "en": "The CBI took over within three weeks of the deaths; the conviction came in March 2026.",
    "ta": "இறப்புகளுக்குப் பின் மூன்று வாரங்களுக்குள் CBI பொறுப்பேற்றது; தண்டனை 2026 மார்ச்சில்தான் வந்தது."
   },
   "who": {
    "en": "CBI; trial court, Madurai",
    "ta": "CBI; விசாரணை நீதிமன்றம், மதுரை"
   },
   "from": {
    "en": "Trial record of hearings and adjournments",
    "ta": "விசாரணைகள், ஒத்திவைப்புகளின் நீதிமன்றப் பதிவு"
   },
   "upd": [
    5,
    6
   ],
   "gap": [
    {
     "label": {
      "en": "CBI takes over",
      "ta": "CBI பொறுப்பேற்பு"
     },
     "d": "2020-07-07",
     "upd": 5
    },
    {
     "label": {
      "en": "Conviction",
      "ta": "தண்டனை"
     },
     "d": "2026-03-23",
     "upd": 6
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why had two convicts still not filed appeals two months after the death sentences?",
    "ta": "மரண தண்டனைக்கு இரண்டு மாதங்களுக்குப் பிறகும் இரண்டு பேர் ஏன் மேல்முறையீடு செய்யவில்லை?"
   },
   "why": {
    "en": "The High Court adjourned the hearing because of this.",
    "ta": "இதனால் உயர் நீதிமன்றம் விசாரணையை ஒத்திவைத்தது."
   },
   "who": {
    "en": "Convicts' counsel; Madras High Court",
    "ta": "தண்டனைக் கைதிகளின் வழக்கறிஞர்கள்; சென்னை உயர் நீதிமன்றம்"
   },
   "from": {
    "en": "High Court order sheet",
    "ta": "உயர் நீதிமன்ற உத்தரவுக் குறிப்பு"
   },
   "upd": [
    7,
    10
   ],
   "gap": [
    {
     "label": {
      "en": "Death sentences",
      "ta": "மரண தண்டனைகள்"
     },
     "d": "2026-04-06",
     "upd": 7
    },
    {
     "label": {
      "en": "Two appeals still missing",
      "ta": "இரண்டு மேல்முறையீடுகள் இல்லை"
     },
     "d": "2026-06-04",
     "upd": 10
    }
   ]
  }
 ],
 "TN-2026-007": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why is the trial still waiting for forensic reports nine years after the killing?",
    "ta": "கொலை நடந்து ஒன்பது ஆண்டுகள் கழித்தும் விசாரணை ஏன் இன்னும் தடய அறிக்கைகளுக்காகக் காத்திருக்கிறது?"
   },
   "why": {
    "en": "In August 2026 the judge asked why the lab had not reported on 19 phones and 61 towers.",
    "ta": "19 கைபேசிகள், 61 கோபுரங்கள் குறித்து ஆய்வகம் ஏன் அறிக்கை தரவில்லை என 2026 ஆகஸ்டில் நீதிபதி கேட்டார்."
   },
   "who": {
    "en": "CB-CID; National Forensic Science Laboratory",
    "ta": "சிபிசிஐடி; தேசிய தடய அறிவியல் ஆய்வகம்"
   },
   "from": {
    "en": "Dates samples were sent and received (RTI)",
    "ta": "மாதிரிகள் அனுப்பிய, பெற்ற தேதிகள் (RTI)"
   },
   "upd": [
    1,
    6
   ],
   "gap": [
    {
     "label": {
      "en": "Break-in and killing",
      "ta": "கொள்ளையும் கொலையும்"
     },
     "d": "2017-04-24",
     "upd": 1
    },
    {
     "label": {
      "en": "Judge asks for lab report",
      "ta": "ஆய்வக அறிக்கை கோரல்"
     },
     "d": "2026-08-14",
     "upd": 6
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did it take five years to hand the case to the CB-CID?",
    "ta": "வழக்கைச் சிபிசிஐடியிடம் ஒப்படைக்க ஐந்து ஆண்டுகள் ஏன் ஆனது?"
   },
   "why": {
    "en": "A chargesheet was filed in 2017; the CB-CID took over only in 2022.",
    "ta": "2017-இல் குற்றப்பத்திரிகை தாக்கலானது; சிபிசிஐடி 2022-இல்தான் பொறுப்பேற்றது."
   },
   "who": {
    "en": "Home Department, Tamil Nadu",
    "ta": "உள்துறை, தமிழ்நாடு"
   },
   "from": {
    "en": "Transfer order and its reasons",
    "ta": "மாற்ற உத்தரவும் அதன் காரணங்களும்"
   },
   "upd": [
    1,
    2
   ],
   "gap": [
    {
     "label": {
      "en": "Chargesheet",
      "ta": "குற்றப்பத்திரிகை"
     },
     "d": "2017-04-24",
     "upd": 1
    },
    {
     "label": {
      "en": "CB-CID takes over",
      "ta": "சிபிசிஐடி பொறுப்பேற்பு"
     },
     "d": "2022-10-28",
     "upd": 2
    }
   ]
  }
 ],
 "TN-2026-013": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has no CBI chargesheet been reported two years after it took over?",
    "ta": "CBI பொறுப்பேற்று இரண்டு ஆண்டுகளாகியும் குற்றப்பத்திரிகை பற்றிய தகவல் ஏன் இல்லை?"
   },
   "why": {
    "en": "The High Court moved the probe to the CBI in November 2024. No chargesheet is reported in the sources checked.",
    "ta": "2024 நவம்பரில் உயர் நீதிமன்றம் விசாரணையை CBI-க்கு மாற்றியது. சரிபார்த்த ஆதாரங்களில் குற்றப்பத்திரிகை பற்றிய தகவல் இல்லை."
   },
   "who": {
    "en": "CBI",
    "ta": "CBI"
   },
   "from": {
    "en": "Status reports to the High Court",
    "ta": "உயர் நீதிமன்றத்துக்கான நிலை அறிக்கைகள்"
   },
   "upd": [
    7,
    12
   ],
   "gap": [
    {
     "label": {
      "en": "CBI takes over",
      "ta": "CBI பொறுப்பேற்பு"
     },
     "d": "2024-11-20",
     "upd": 7
    },
    {
     "label": {
      "en": "Still no chargesheet reported",
      "ta": "இன்னும் குற்றப்பத்திரிகை இல்லை"
     },
     "d": "2025-06-27",
     "upd": 12
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the Commission's report take over two years to reach the Assembly?",
    "ta": "ஆணைய அறிக்கை சட்டமன்றத்தை அடைய இரண்டு ஆண்டுகளுக்கு மேல் ஏன் ஆனது?"
   },
   "why": {
    "en": "It blamed police, prohibition and revenue officials for serious negligence.",
    "ta": "காவல், மதுவிலக்கு, வருவாய் அதிகாரிகளின் கடும் அலட்சியத்தை அது குற்றம் சாட்டியது."
   },
   "who": {
    "en": "Home Department, Tamil Nadu",
    "ta": "உள்துறை, தமிழ்நாடு"
   },
   "from": {
    "en": "Date the report was submitted to the government",
    "ta": "அறிக்கை அரசிடம் சமர்ப்பிக்கப்பட்ட தேதி"
   },
   "upd": [
    1,
    13
   ],
   "gap": [
    {
     "label": {
      "en": "Deaths",
      "ta": "இறப்புகள்"
     },
     "d": "2024-06-20",
     "upd": 1
    },
    {
     "label": {
      "en": "Report tabled",
      "ta": "அறிக்கை தாக்கல்"
     },
     "d": "2026-09-08",
     "upd": 13
    }
   ]
  }
 ],
 "TN-2026-014": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did it take more than two years to charge anyone?",
    "ta": "யார் மீதாவது குற்றம் சாட்ட இரண்டு ஆண்டுகளுக்கு மேல் ஏன் ஆனது?"
   },
   "why": {
    "en": "The CB-CID took over in January 2023; the villagers reject the men it charged.",
    "ta": "2023 ஜனவரியில் சிபிசிஐடி பொறுப்பேற்றது; அது குற்றம் சாட்டியவர்களை கிராமத்தினர் ஏற்கவில்லை."
   },
   "who": {
    "en": "CB-CID",
    "ta": "சிபிசிஐடி"
   },
   "from": {
    "en": "Case diary timeline",
    "ta": "வழக்கு நாட்குறிப்புக் காலவரிசை"
   },
   "upd": [
    1,
    4
   ],
   "gap": [
    {
     "label": {
      "en": "Excreta found",
      "ta": "மலம் கண்டெடுப்பு"
     },
     "d": "2022-12-24",
     "upd": 1
    },
    {
     "label": {
      "en": "Three men charged",
      "ta": "மூவர் மீது குற்றப்பத்திரிகை"
     },
     "d": "2025-01-24",
     "upd": 4
    }
   ]
  }
 ],
 "TN-2026-015": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the State fight the CBI transfer for ten months before dropping its appeal?",
    "ta": "மேல்முறையீட்டைக் கைவிடும் முன் CBI மாற்றத்தை அரசு பத்து மாதங்கள் ஏன் எதிர்த்தது?"
   },
   "why": {
    "en": "The family said the State was not handing records to the CBI; the new government withdrew the appeal in July 2026.",
    "ta": "அரசு ஆவணங்களை CBI-யிடம் ஒப்படைக்கவில்லை எனக் குடும்பம் கூறியது; 2026 ஜூலையில் புதிய அரசு மேல்முறையீட்டைத் திரும்பப் பெற்றது."
   },
   "who": {
    "en": "Home Department, Tamil Nadu",
    "ta": "உள்துறை, தமிழ்நாடு"
   },
   "from": {
    "en": "Appeal file and legal opinion (RTI)",
    "ta": "மேல்முறையீட்டுக் கோப்பும் சட்ட ஆலோசனையும் (RTI)"
   },
   "upd": [
    4,
    8
   ],
   "gap": [
    {
     "label": {
      "en": "High Court orders CBI probe",
      "ta": "CBI விசாரணைக்கு உத்தரவு"
     },
     "d": "2025-09-24",
     "upd": 4
    },
    {
     "label": {
      "en": "Appeal withdrawn",
      "ta": "மேல்முறையீடு வாபஸ்"
     },
     "d": "2026-07-15",
     "upd": 8
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did nine accused walk out on statutory bail?",
    "ta": "ஒன்பது பேர் ஏன் சட்டப்பூர்வ பிணையில் வெளியே வந்தனர்?"
   },
   "why": {
    "en": "No chargesheet was before the court within 90 days of the CBI re-registering the case.",
    "ta": "CBI வழக்கை மீண்டும் பதிவு செய்த 90 நாட்களுக்குள் நீதிமன்றத்தில் குற்றப்பத்திரிகை இல்லை."
   },
   "who": {
    "en": "CBI",
    "ta": "CBI"
   },
   "from": {
    "en": "Bail orders; CBI status report",
    "ta": "பிணை உத்தரவுகள்; CBI நிலை அறிக்கை"
   },
   "upd": [
    9,
    10
   ],
   "gap": [
    {
     "label": {
      "en": "CBI re-registers",
      "ta": "CBI மறுபதிவு"
     },
     "d": "2026-08-06",
     "upd": 9
    },
    {
     "label": {
      "en": "Statutory bail",
      "ta": "சட்டப்பூர்வ பிணை"
     },
     "d": "2026-09-08",
     "upd": 10
    }
   ]
  }
 ],
 "TN-2026-017": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has the family still not been given the CCTV footage?",
    "ta": "குடும்பத்துக்கு ஏன் இன்னும் கண்காணிப்புக் காட்சிகள் வழங்கப்படவில்லை?"
   },
   "why": {
    "en": "The mother asked in February 2023 and again in court in May 2024; the prosecution sought more time.",
    "ta": "2023 பிப்ரவரியிலும், மீண்டும் 2024 மேயில் நீதிமன்றத்திலும் தாய் கேட்டார்; அரசுத் தரப்பு மேலும் அவகாசம் கேட்டது."
   },
   "who": {
    "en": "CB-CID; prosecution",
    "ta": "சிபிசிஐடி; அரசுத் தரப்பு"
   },
   "from": {
    "en": "Court order on disclosure",
    "ta": "வெளிப்படுத்தல் குறித்த நீதிமன்ற உத்தரவு"
   },
   "upd": [
    7,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "First request",
      "ta": "முதல் கோரிக்கை"
     },
     "d": "2023-02-22",
     "upd": 7
    },
    {
     "label": {
      "en": "Still asking in court",
      "ta": "நீதிமன்றத்தில் மீண்டும் கோரிக்கை"
     },
     "d": "2024-05-14",
     "upd": 9
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the violence chargesheet take two and a half years?",
    "ta": "வன்முறை வழக்கின் குற்றப்பத்திரிகைக்கு இரண்டரை ஆண்டுகள் ஏன் ஆனது?"
   },
   "why": {
    "en": "It names 916 people, with the student's mother first.",
    "ta": "அது 916 பேரைக் குறிப்பிடுகிறது; மாணவியின் தாய் முதலிடத்தில்."
   },
   "who": {
    "en": "Special Investigation Team",
    "ta": "சிறப்புப் புலனாய்வுக் குழு"
   },
   "from": {
    "en": "Chargesheet; case diary",
    "ta": "குற்றப்பத்திரிகை; வழக்கு நாட்குறிப்பு"
   },
   "upd": [
    2,
    10
   ],
   "gap": [
    {
     "label": {
      "en": "Violence at school",
      "ta": "பள்ளியில் வன்முறை"
     },
     "d": "2022-07-17",
     "upd": 2
    },
    {
     "label": {
      "en": "Chargesheet",
      "ta": "குற்றப்பத்திரிகை"
     },
     "d": "2025-02-07",
     "upd": 10
    }
   ]
  }
 ],
 "TN-2026-018": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why are accused still awaiting a verdict nearly four years after arrest?",
    "ta": "கைதாகி ஏறக்குறைய நான்கு ஆண்டுகளாகியும் குற்றம் சாட்டப்பட்டவர்கள் ஏன் இன்னும் தீர்ப்புக்காகக் காத்திருக்கின்றனர்?"
   },
   "why": {
    "en": "The High Court noted the trial has run since 2023 and asked for courts that hear only NIA and UAPA cases.",
    "ta": "விசாரணை 2023 முதல் நடப்பதைக் குறிப்பிட்ட உயர் நீதிமன்றம், NIA, UAPA வழக்குகளுக்கு மட்டுமான நீதிமன்றங்களைக் கோரியது."
   },
   "who": {
    "en": "NIA; Union and State governments",
    "ta": "NIA; ஒன்றிய, மாநில அரசுகள்"
   },
   "from": {
    "en": "Trial schedule; reply on special courts",
    "ta": "விசாரணை அட்டவணை; சிறப்பு நீதிமன்றங்கள் குறித்த பதில்"
   },
   "upd": [
    2,
    12
   ],
   "gap": [
    {
     "label": {
      "en": "First arrests",
      "ta": "முதல் கைதுகள்"
     },
     "d": "2022-10-25",
     "upd": 2
    },
    {
     "label": {
      "en": "Bail refused, trial still on",
      "ta": "பிணை மறுப்பு, விசாரணை தொடர்கிறது"
     },
     "d": "2026-08-27",
     "upd": 12
    }
   ]
  }
 ],
 "TN-2026-001": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did no one act in the three years the purchase policy was ignored, until a writer's essay and a court order?",
    "ta": "வாங்குதல் கொள்கை மூன்று ஆண்டுகள் புறக்கணிக்கப்பட்டபோது, ஒரு எழுத்தாளரின் கட்டுரையும் நீதிமன்ற உத்தரவும் வரும் வரை யாரும் ஏன் நடவடிக்கை எடுக்கவில்லை?"
   },
   "why": {
    "en": "The State told the High Court the policy had not been followed for three years. The FIR came nine days after the essay, on the court's deadline.",
    "ta": "மூன்று ஆண்டுகளாகக் கொள்கை பின்பற்றப்படவில்லை என அரசு உயர் நீதிமன்றத்தில் கூறியது. கட்டுரை வெளியான ஒன்பது நாட்களில், நீதிமன்றக் கெடுவின்படி FIR வந்தது."
   },
   "who": {
    "en": "School Education Department; Directorate of Public Libraries; audit wing",
    "ta": "பள்ளிக் கல்வித் துறை; பொது நூலக இயக்ககம்; தணிக்கைப் பிரிவு"
   },
   "from": {
    "en": "Internal audit and inspection reports, 2023–26 (RTI)",
    "ta": "உள் தணிக்கை, ஆய்வு அறிக்கைகள், 2023–26 (RTI)"
   },
   "upd": [
    1,
    13
   ],
   "gap": [
    {
     "label": {
      "en": "Essay exposes books",
      "ta": "கட்டுரை அம்பலப்படுத்தல்"
     },
     "d": "2026-11-06",
     "upd": 1
    },
    {
     "label": {
      "en": "FIR on court's order",
      "ta": "நீதிமன்ற உத்தரவில் FIR"
     },
     "d": "2026-11-15",
     "upd": 13
    }
   ]
  }
 ],
 "TN-2026-009": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did police not act on the ED's material until a court ordered it, and why did the FIR take another three and a half months?",
    "ta": "நீதிமன்றம் உத்தரவிடும் வரை ED ஆவணங்கள் மீது காவல்துறை ஏன் நடவடிக்கை எடுக்கவில்லை, FIR-க்கு மேலும் மூன்றரை மாதங்கள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The ED sent 232 pages to the State police chief in October 2025. The High Court ordered a case on 20 February 2026; the FIR was registered on 5 June.",
    "ta": "2025 அக்டோபரில் ED 232 பக்கங்களை மாநிலக் காவல்துறைத் தலைவருக்கு அனுப்பியது. 2026 பிப்ரவரி 20 அன்று உயர் நீதிமன்றம் வழக்குப் பதிய உத்தரவிட்டது; FIR ஜூன் 5 அன்று பதிவானது."
   },
   "who": {
    "en": "Director General of Police; DVAC",
    "ta": "காவல்துறைத் தலைமை இயக்குநர்; DVAC"
   },
   "from": {
    "en": "File movement on the ED's letter (RTI)",
    "ta": "ED கடிதம் தொடர்பான கோப்பு நகர்வு (RTI)"
   },
   "upd": [
    1,
    2
   ],
   "gap": [
    {
     "label": {
      "en": "Court orders a case",
      "ta": "வழக்குப் பதிய உத்தரவு"
     },
     "d": "2026-02-20",
     "upd": 1
    },
    {
     "label": {
      "en": "FIR registered",
      "ta": "FIR பதிவு"
     },
     "d": "2026-06-05",
     "upd": 2
    }
   ]
  }
 ],
 "TN-2026-011": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did State agencies not open their own case on TASMAC tenders until July 2026?",
    "ta": "டாஸ்மாக் ஒப்பந்தங்கள் குறித்து 2026 ஜூலை வரை மாநில முகமைகள் ஏன் தனி வழக்கைத் தொடங்கவில்லை?"
   },
   "why": {
    "en": "The ED's searches were in March 2025; the State then fought the ED in court. The DVAC's FIR came under the new government.",
    "ta": "ED சோதனைகள் 2025 மார்ச்சில் நடந்தன; அதன் பின் அரசு நீதிமன்றத்தில் ED-ஐ எதிர்த்தது. DVAC FIR புதிய அரசின் கீழ் வந்தது."
   },
   "who": {
    "en": "Directorate of Vigilance and Anti-Corruption",
    "ta": "லஞ்ச ஒழிப்பு மற்றும் கண்காணிப்பு இயக்ககம் (DVAC)"
   },
   "from": {
    "en": "DVAC preliminary-enquiry file (RTI)",
    "ta": "DVAC முதல்நிலை விசாரணைக் கோப்பு (RTI)"
   },
   "upd": [
    1,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "ED searches",
      "ta": "ED சோதனைகள்"
     },
     "d": "2025-03-06",
     "upd": 1
    },
    {
     "label": {
      "en": "DVAC FIR",
      "ta": "DVAC FIR"
     },
     "d": "2026-07-30",
     "upd": 9
    }
   ]
  }
 ],
 "TN-2026-016": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the inquiry into 13 deaths take four years to report?",
    "ta": "13 பேரின் மரணம் குறித்த விசாரணை அறிக்கை தர நான்கு ஆண்டுகள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The commission was appointed the day after the firing; its final report found the firing unprovoked.",
    "ta": "துப்பாக்கிச் சூட்டுக்கு மறுநாளே ஆணையம் நியமிக்கப்பட்டது; துப்பாக்கிச் சூடு தூண்டுதலின்றி நடந்தது என அதன் இறுதி அறிக்கை கண்டது."
   },
   "who": {
    "en": "Government of Tamil Nadu",
    "ta": "தமிழ்நாடு அரசு"
   },
   "from": {
    "en": "Commission's extension orders",
    "ta": "ஆணையத்தின் கால நீட்டிப்பு உத்தரவுகள்"
   },
   "upd": [
    2,
    6
   ],
   "gap": [
    {
     "label": {
      "en": "Commission appointed",
      "ta": "ஆணையம் நியமனம்"
     },
     "d": "2018-05-23",
     "upd": 2
    },
    {
     "label": {
      "en": "Final report",
      "ta": "இறுதி அறிக்கை"
     },
     "d": "2022-10-19",
     "upd": 6
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the CBI clear the officials the commission blamed?",
    "ta": "ஆணையம் குற்றம் சாட்டிய அதிகாரிகளை CBI ஏன் விடுவித்தது?"
   },
   "why": {
    "en": "The High Court criticised the CBI's clean chit in 2024.",
    "ta": "CBI-இன் நற்சான்றை 2024-இல் உயர் நீதிமன்றம் விமர்சித்தது."
   },
   "who": {
    "en": "CBI",
    "ta": "CBI"
   },
   "from": {
    "en": "CBI closure report",
    "ta": "CBI முடித்துவைப்பு அறிக்கை"
   },
   "upd": [
    6,
    8
   ],
   "gap": [
    {
     "label": {
      "en": "Commission blames 17 police",
      "ta": "17 காவலர்கள் மீது குற்றச்சாட்டு"
     },
     "d": "2022-10-19",
     "upd": 6
    },
    {
     "label": {
      "en": "Court criticises clean chit",
      "ta": "நற்சான்றுக்கு நீதிமன்ற விமர்சனம்"
     },
     "d": "2024-07-15",
     "upd": 8
    }
   ]
  }
 ],
 "TN-2026-020": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did it take 15 months to demand damages for the oil spill?",
    "ta": "எண்ணெய்க் கசிவுக்கு இழப்பீடு கோர 15 மாதங்கள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The spill was in December 2023; the TNPCB's ₹73.68 crore demand came in March 2025 and was stayed within weeks.",
    "ta": "கசிவு 2023 டிசம்பரில் நடந்தது; மாசுக் கட்டுப்பாட்டு வாரியத்தின் ₹73.68 கோடி கோரிக்கை 2025 மார்ச்சில் வந்து, சில வாரங்களில் தடைபட்டது."
   },
   "who": {
    "en": "Tamil Nadu Pollution Control Board",
    "ta": "தமிழ்நாடு மாசுக் கட்டுப்பாட்டு வாரியம்"
   },
   "from": {
    "en": "Damage-assessment file (RTI)",
    "ta": "இழப்பு மதிப்பீட்டுக் கோப்பு (RTI)"
   },
   "upd": [
    1,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "Spill",
      "ta": "கசிவு"
     },
     "d": "2023-12-04",
     "upd": 1
    },
    {
     "label": {
      "en": "Damages demanded",
      "ta": "இழப்பீடு கோரல்"
     },
     "d": "2025-03-03",
     "upd": 9
    }
   ]
  }
 ],
 "TN-2026-022": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did Union approval for Phase 2 take so long, and who pays for the delay?",
    "ta": "இரண்டாம் கட்டத்துக்கு ஒன்றிய ஒப்புதல் ஏன் இவ்வளவு தாமதமானது, தாமதச் செலவை யார் ஏற்பது?"
   },
   "why": {
    "en": "In February 2024 the State said approval had been pending for over two years; it came in October 2024. Completion moved from 2027 to 2028.",
    "ta": "ஒப்புதல் இரண்டு ஆண்டுகளுக்கு மேலாக நிலுவையில் உள்ளதாக 2024 பிப்ரவரியில் மாநிலம் கூறியது; அது 2024 அக்டோபரில் வந்தது. நிறைவு 2027-இலிருந்து 2028-க்கு மாறியது."
   },
   "who": {
    "en": "Union Housing and Urban Affairs Ministry; CMRL",
    "ta": "ஒன்றிய வீட்டுவசதி, நகர்ப்புற விவகார அமைச்சகம்; CMRL"
   },
   "from": {
    "en": "Approval file; cost-escalation estimate",
    "ta": "ஒப்புதல் கோப்பு; செலவு உயர்வு மதிப்பீடு"
   },
   "upd": [
    1,
    4
   ],
   "gap": [
    {
     "label": {
      "en": "State says approval pending 2+ years",
      "ta": "2+ ஆண்டுகளாக ஒப்புதல் நிலுவை"
     },
     "d": "2024-02-10",
     "upd": 1
    },
    {
     "label": {
      "en": "Cabinet approval",
      "ta": "அமைச்சரவை ஒப்புதல்"
     },
     "d": "2024-10-03",
     "upd": 4
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did a line with safety approval sit unopened for months?",
    "ta": "பாதுகாப்பு ஒப்புதல் பெற்ற பாதை பல மாதங்கள் ஏன் திறக்கப்படாமல் இருந்தது?"
   },
   "why": {
    "en": "Poonamallee–Vadapalani had approval but no inauguration date in July; it opened on 11 October.",
    "ta": "பூந்தமல்லி–வடபழனி பாதைக்கு ஜூலையில் ஒப்புதல் இருந்தும் தொடக்கத் தேதி இல்லை; அது அக்டோபர் 11 அன்று திறக்கப்பட்டது."
   },
   "who": {
    "en": "CMRL; Union and State governments",
    "ta": "CMRL; ஒன்றிய, மாநில அரசுகள்"
   },
   "from": {
    "en": "Correspondence on the inauguration date (RTI)",
    "ta": "தொடக்கத் தேதி குறித்த கடிதப் போக்குவரத்து (RTI)"
   },
   "upd": [
    9,
    12
   ],
   "gap": [
    {
     "label": {
      "en": "Approved but not open",
      "ta": "ஒப்புதல், ஆனால் திறக்கவில்லை"
     },
     "d": "2026-07-27",
     "upd": 9
    },
    {
     "label": {
      "en": "Opened",
      "ta": "திறப்பு"
     },
     "d": "2026-10-11",
     "upd": 12
    }
   ]
  }
 ],
 "TN-2026-023": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has the ASI ignored a High Court deadline for two years?",
    "ta": "உயர் நீதிமன்றக் கெடுவை ASI இரண்டு ஆண்டுகளாக ஏன் புறக்கணிக்கிறது?"
   },
   "why": {
    "en": "The court gave nine months in February 2024. The report is still not published.",
    "ta": "2024 பிப்ரவரியில் நீதிமன்றம் ஒன்பது மாதங்கள் அவகாசம் தந்தது. அறிக்கை இன்னும் வெளியிடப்படவில்லை."
   },
   "who": {
    "en": "ASI Director General",
    "ta": "ASI தலைமை இயக்குநர்"
   },
   "from": {
    "en": "Compliance or extension petition in the High Court",
    "ta": "உயர் நீதிமன்றத்தில் இணக்க அல்லது கால நீட்டிப்பு மனு"
   },
   "upd": [
    1,
    14
   ],
   "gap": [
    {
     "label": {
      "en": "Court orders publication",
      "ta": "வெளியிட உத்தரவு"
     },
     "d": "2024-02-27",
     "upd": 1
    },
    {
     "label": {
      "en": "Still not published",
      "ta": "இன்னும் வெளியிடவில்லை"
     },
     "d": "2026-09-20",
     "upd": 14
    }
   ]
  }
 ],
 "TN-2026-038": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "The High Court gave six months; why did the trial take three and a half years more?",
    "ta": "உயர் நீதிமன்றம் ஆறு மாதங்கள் தந்தது; விசாரணைக்கு மேலும் மூன்றரை ஆண்டுகள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The court ordered completion within six months in August 2021; charges were framed that November; the trial ended in April 2025.",
    "ta": "2021 ஆகஸ்டில் ஆறு மாதங்களுக்குள் முடிக்க நீதிமன்றம் உத்தரவிட்டது; அந்த நவம்பரில் குற்றச்சாட்டுகள் பதிவாயின; விசாரணை 2025 ஏப்ரலில் முடிந்தது."
   },
   "who": {
    "en": "CBI; Special Public Prosecutor; Coimbatore Mahila Court",
    "ta": "CBI; சிறப்பு அரசு வழக்கறிஞர்; கோவை மகளிர் நீதிமன்றம்"
   },
   "from": {
    "en": "Trial record of hearings",
    "ta": "விசாரணைகளின் நீதிமன்றப் பதிவு"
   },
   "upd": [
    7,
    10
   ],
   "gap": [
    {
     "label": {
      "en": "Six-month deadline set",
      "ta": "ஆறு மாதக் கெடு"
     },
     "d": "2021-08-11",
     "upd": 7
    },
    {
     "label": {
      "en": "Trial ends",
      "ta": "விசாரணை நிறைவு"
     },
     "d": "2025-04-28",
     "upd": 10
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did it take nearly two years to arrest the last accused?",
    "ta": "கடைசிக் குற்றம் சாட்டப்பட்டவரைக் கைது செய்ய ஏறக்குறைய இரண்டு ஆண்டுகள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The first arrests were in February 2019; three more came in January 2021 on a survivor's statement, and the ninth in August 2021.",
    "ta": "முதல் கைதுகள் 2019 பிப்ரவரியில்; பாதிக்கப்பட்ட ஒருவரின் வாக்குமூலத்தின் பேரில் மேலும் மூவர் 2021 ஜனவரியில், ஒன்பதாவது நபர் 2021 ஆகஸ்டில்."
   },
   "who": {
    "en": "CBI",
    "ta": "CBI"
   },
   "from": {
    "en": "Case diary",
    "ta": "வழக்கு நாட்குறிப்பு"
   },
   "upd": [
    1,
    7
   ],
   "gap": [
    {
     "label": {
      "en": "FIR and first arrests",
      "ta": "FIR, முதல் கைதுகள்"
     },
     "d": "2019-02-24",
     "upd": 1
    },
    {
     "label": {
      "en": "Ninth accused arrested",
      "ta": "ஒன்பதாவது கைது"
     },
     "d": "2021-08-11",
     "upd": 7
    }
   ]
  }
 ],
 "IN-2026-002": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has the final report missed its own target?",
    "ta": "இறுதி அறிக்கை தன் சொந்த இலக்கையே ஏன் தவறவிட்டது?"
   },
   "why": {
    "en": "The AAIB told the Supreme Court a draft was due by October 2026; in November the Centre asked for more weeks.",
    "ta": "2026 அக்டோபருக்குள் வரைவு வரும் என AAIB உச்ச நீதிமன்றத்தில் கூறியது; நவம்பரில் ஒன்றியம் மேலும் சில வாரங்கள் கேட்டது."
   },
   "who": {
    "en": "Aircraft Accident Investigation Bureau",
    "ta": "விமான விபத்து விசாரணைப் பணியகம் (AAIB)"
   },
   "from": {
    "en": "AAIB affidavits; final report",
    "ta": "AAIB பிரமாணப் பத்திரங்கள்; இறுதி அறிக்கை"
   },
   "upd": [
    7,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "Draft promised for October",
      "ta": "அக்டோபருக்கு வரைவு வாக்குறுதி"
     },
     "d": "2026-07-15",
     "upd": 7
    },
    {
     "label": {
      "en": "Target missed",
      "ta": "இலக்கு தவறியது"
     },
     "d": "2026-11-18",
     "upd": 9
    }
   ]
  }
 ],
 "IN-2026-006": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why were suspended officers reinstated within eight weeks, and the inquiry dropped a year later?",
    "ta": "இடைநீக்கம் செய்யப்பட்ட அதிகாரிகள் எட்டு வாரங்களில் ஏன் மீண்டும் பணியில் அமர்த்தப்பட்டனர், ஒரு ஆண்டில் விசாரணை ஏன் கைவிடப்பட்டது?"
   },
   "why": {
    "en": "Suspensions were revoked 'pending' proceedings in July 2025; the inquiry was dropped on written defence in July 2026.",
    "ta": "2025 ஜூலையில் நடவடிக்கை 'நிலுவையில்' எனக் கூறி இடைநீக்கம் ரத்தானது; 2026 ஜூலையில் எழுத்துப்பூர்வ விளக்கத்தின் பேரில் விசாரணை கைவிடப்பட்டது."
   },
   "who": {
    "en": "Karnataka Home Department",
    "ta": "கர்நாடக உள்துறை"
   },
   "from": {
    "en": "Revocation and closure orders (RTI)",
    "ta": "ரத்து, முடித்துவைப்பு உத்தரவுகள் (RTI)"
   },
   "upd": [
    2,
    7
   ],
   "gap": [
    {
     "label": {
      "en": "Officers suspended",
      "ta": "அதிகாரிகள் இடைநீக்கம்"
     },
     "d": "2025-06-05",
     "upd": 2
    },
    {
     "label": {
      "en": "Suspensions revoked",
      "ta": "இடைநீக்கம் ரத்து"
     },
     "d": "2025-07-28",
     "upd": 7
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has the chargesheet been on hold for more than a year?",
    "ta": "குற்றப்பத்திரிகை ஒரு ஆண்டுக்கு மேல் ஏன் நிறுத்திவைக்கப்பட்டுள்ளது?"
   },
   "why": {
    "en": "The High Court barred filing in July 2025 until it decides pleas to quash the FIRs; the CID says it is ready.",
    "ta": "FIR-களை ரத்து செய்யும் மனுக்களை முடிவு செய்யும் வரை 2025 ஜூலையில் உயர் நீதிமன்றம் தாக்கலுக்குத் தடை விதித்தது; தயார் என்கிறது CID."
   },
   "who": {
    "en": "Karnataka High Court",
    "ta": "கர்நாடக உயர் நீதிமன்றம்"
   },
   "from": {
    "en": "Cause list and orders",
    "ta": "வழக்குப் பட்டியல், உத்தரவுகள்"
   },
   "upd": [
    5,
    10
   ],
   "gap": [
    {
     "label": {
      "en": "Filing barred",
      "ta": "தாக்கலுக்குத் தடை"
     },
     "d": "2025-07-08",
     "upd": 5
    },
    {
     "label": {
      "en": "Still barred",
      "ta": "இன்னும் தடை"
     },
     "d": "2026-03-03",
     "upd": 10
    }
   ]
  }
 ],
 "IN-2026-007": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did police take 15 hours to confirm the deaths?",
    "ta": "இறப்புகளை உறுதிப்படுத்தக் காவல்துறைக்கு 15 மணி நேரம் ஏன் ஆனது?"
   },
   "why": {
    "en": "The crush happened between 1 and 2 am; the first toll came nearly 15 hours later.",
    "ta": "நெரிசல் அதிகாலை 1–2 மணிக்கு நடந்தது; முதல் எண்ணிக்கை ஏறக்குறைய 15 மணி நேரம் கழித்து வந்தது."
   },
   "who": {
    "en": "Prayagraj police; Mela administration",
    "ta": "பிரயாக்ராஜ் காவல்துறை; மேளா நிர்வாகம்"
   },
   "from": {
    "en": "Control-room logs (RTI)",
    "ta": "கட்டுப்பாட்டு அறைப் பதிவுகள் (RTI)"
   },
   "upd": [
    1,
    6
   ],
   "gap": [
    {
     "label": {
      "en": "Crush, 1–2 am",
      "ta": "நெரிசல், அதிகாலை 1–2"
     },
     "d": "2025-01-29",
     "upd": 1
    },
    {
     "label": {
      "en": "Commission remit widened",
      "ta": "ஆணைய வரம்பு விரிவாக்கம்"
     },
     "d": "2025-02-24",
     "upd": 6
    }
   ]
  }
 ],
 "TN-2026-010": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the State file its appeal against the acquittal 166 days late?",
    "ta": "விடுதலைக்கு எதிரான மேல்முறையீட்டை அரசு 166 நாட்கள் தாமதமாக ஏன் தாக்கல் செய்தது?"
   },
   "why": {
    "en": "The State now has to ask the High Court to excuse the delay before the appeal can even be heard.",
    "ta": "மேல்முறையீடு விசாரணைக்கு வரும் முன்பே, தாமதத்தை மன்னிக்க அரசு உயர் நீதிமன்றத்திடம் கோர வேண்டியுள்ளது."
   },
   "who": {
    "en": "Public Prosecutor; Villupuram police; Law Department",
    "ta": "அரசு வழக்கறிஞர்; விழுப்புரம் காவல்துறை; சட்டத் துறை"
   },
   "from": {
    "en": "Delay-condonation petition and its reasons",
    "ta": "தாமத மன்னிப்பு மனுவும் அதன் காரணங்களும்"
   },
   "upd": [
    4,
    7
   ],
   "gap": [
    {
     "label": {
      "en": "Acquittal",
      "ta": "விடுதலை"
     },
     "d": "2026-04-02",
     "upd": 4
    },
    {
     "label": {
      "en": "Late appeal reported",
      "ta": "தாமத மேல்முறையீடு"
     },
     "d": "2026-11-25",
     "upd": 7
    }
   ]
  }
 ],
 "TN-2026-057": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did it take a year after the chargesheet to frame charges?",
    "ta": "குற்றப்பத்திரிகைக்குப் பின் குற்றச்சாட்டுகளைப் பதிவு செய்ய ஒரு ஆண்டு ஏன் ஆனது?"
   },
   "why": {
    "en": "The CBI filed in August 2025 and added four accused in December; charges were framed in September 2026.",
    "ta": "CBI 2025 ஆகஸ்டில் தாக்கல் செய்து, டிசம்பரில் மேலும் நால்வரைச் சேர்த்தது; குற்றச்சாட்டுகள் 2026 செப்டம்பரில் பதிவாயின."
   },
   "who": {
    "en": "CBI; trial court, Madurai",
    "ta": "CBI; விசாரணை நீதிமன்றம், மதுரை"
   },
   "from": {
    "en": "Trial court order sheet",
    "ta": "விசாரணை நீதிமன்ற உத்தரவுக் குறிப்பு"
   },
   "upd": [
    3,
    5
   ],
   "gap": [
    {
     "label": {
      "en": "First chargesheet",
      "ta": "முதல் குற்றப்பத்திரிகை"
     },
     "d": "2025-08-20",
     "upd": 3
    },
    {
     "label": {
      "en": "Charges framed",
      "ta": "குற்றச்சாட்டுகள் பதிவு"
     },
     "d": "2026-09-10",
     "upd": 5
    }
   ]
  }
 ],
 "TN-2026-058": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the CB-CID's case against the parents collapse twice in court?",
    "ta": "பெற்றோர் மீதான சிபிசிஐடி வழக்கு நீதிமன்றத்தில் இருமுறை ஏன் தோற்றது?"
   },
   "why": {
    "en": "The High Court said call records and tower locations were not enough without other evidence; the Supreme Court refused to interfere.",
    "ta": "பிற ஆதாரமின்றி அழைப்புப் பதிவுகளும் கோபுர இருப்பிடமும் போதாது என உயர் நீதிமன்றம் கூறியது; உச்ச நீதிமன்றம் தலையிட மறுத்தது."
   },
   "who": {
    "en": "CB-CID",
    "ta": "சிபிசிஐடி"
   },
   "from": {
    "en": "Final report and evidence list",
    "ta": "இறுதி அறிக்கையும் ஆதாரப் பட்டியலும்"
   },
   "upd": [
    2,
    5
   ],
   "gap": [
    {
     "label": {
      "en": "Final report",
      "ta": "இறுதி அறிக்கை"
     },
     "d": "2025-11-01",
     "upd": 2
    },
    {
     "label": {
      "en": "Supreme Court dismisses appeal",
      "ta": "மேல்முறையீடு தள்ளுபடி"
     },
     "d": "2026-11-05",
     "upd": 5
    }
   ]
  }
 ],
 "TN-2026-063": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has no decision been taken on the Commission's report nearly four years after it was submitted?",
    "ta": "ஆணைய அறிக்கை சமர்ப்பிக்கப்பட்டு ஏறக்குறைய நான்கு ஆண்டுகளாகியும் ஏன் முடிவு எடுக்கப்படவில்லை?"
   },
   "why": {
    "en": "An RTI reply in June 2026 said there was still no final decision on its recommendations.",
    "ta": "அதன் பரிந்துரைகள் மீது இன்னும் இறுதி முடிவு இல்லை என 2026 ஜூனில் RTI பதில் கூறியது."
   },
   "who": {
    "en": "Public Department; Health Department, Tamil Nadu",
    "ta": "பொதுத் துறை; சுகாதாரத் துறை, தமிழ்நாடு"
   },
   "from": {
    "en": "Action-taken report",
    "ta": "நடவடிக்கை எடுக்கப்பட்ட அறிக்கை"
   },
   "upd": [
    3,
    5
   ],
   "gap": [
    {
     "label": {
      "en": "Report submitted",
      "ta": "அறிக்கை சமர்ப்பிப்பு"
     },
     "d": "2022-08-27",
     "upd": 3
    },
    {
     "label": {
      "en": "Still no decision (RTI)",
      "ta": "இன்னும் முடிவில்லை (RTI)"
     },
     "d": "2026-06-09",
     "upd": 5
    }
   ]
  }
 ],
 "TN-2026-065": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the High Court have to push the CBI on the wider probe?",
    "ta": "விரிவான விசாரணை குறித்து CBI-ஐ உயர் நீதிமன்றம் ஏன் வலியுறுத்த வேண்டியிருந்தது?"
   },
   "why": {
    "en": "Three months after it ordered a special team, the court said it was dissatisfied with progress.",
    "ta": "சிறப்புக் குழு அமைக்க உத்தரவிட்டு மூன்று மாதங்களில், முன்னேற்றத்தில் அதிருப்தி என நீதிமன்றம் கூறியது."
   },
   "who": {
    "en": "CBI",
    "ta": "CBI"
   },
   "from": {
    "en": "CBI report to the High Court",
    "ta": "உயர் நீதிமன்றத்துக்கான CBI அறிக்கை"
   },
   "upd": [
    4,
    5
   ],
   "gap": [
    {
     "label": {
      "en": "Special team ordered",
      "ta": "சிறப்புக் குழு உத்தரவு"
     },
     "d": "2026-05-21",
     "upd": 4
    },
    {
     "label": {
      "en": "Court dissatisfied",
      "ta": "நீதிமன்றம் அதிருப்தி"
     },
     "d": "2026-08-28",
     "upd": 5
    }
   ]
  }
 ],
 "TN-2026-071": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why was the survivor not told before two convicts got bail?",
    "ta": "இரண்டு குற்றவாளிகளுக்குப் பிணை வழங்கும் முன் பாதிக்கப்பட்டவருக்கு ஏன் தெரிவிக்கப்படவில்லை?"
   },
   "why": {
    "en": "Bilkis Bano says she got no notice; she is now asking to be heard in the appeals.",
    "ta": "தனக்கு அறிவிப்பு வரவில்லை என பில்கிஸ் பானோ கூறுகிறார்; இப்போது மேல்முறையீடுகளில் தன்னையும் விசாரிக்கக் கோருகிறார்."
   },
   "who": {
    "en": "CBI (prosecuting agency); Supreme Court registry",
    "ta": "CBI (வழக்குத் தொடரும் முகமை); உச்ச நீதிமன்றப் பதிவகம்"
   },
   "from": {
    "en": "Notice record in the appeals",
    "ta": "மேல்முறையீடுகளின் அறிவிப்புப் பதிவு"
   },
   "upd": [
    4,
    5
   ],
   "gap": [
    {
     "label": {
      "en": "Bail granted",
      "ta": "பிணை"
     },
     "d": "2026-10-28",
     "upd": 4
    },
    {
     "label": {
      "en": "Survivor seeks to be heard",
      "ta": "பாதிக்கப்பட்டவர் கோரிக்கை"
     },
     "d": "2026-11-30",
     "upd": 5
    }
   ]
  }
 ],
 "TN-2026-072": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "The inquiry named lapses by police and officials. Why are only organisers' aides on trial?",
    "ta": "காவல்துறை, அதிகாரிகளின் குறைபாடுகளை விசாரணை குறிப்பிட்டது. அமைப்பாளர்களின் உதவியாளர்கள் மட்டும் ஏன் விசாரணையில் உள்ளனர்?"
   },
   "why": {
    "en": "The chargesheet named eleven accused; the later report also found police and administrative lapses.",
    "ta": "குற்றப்பத்திரிகை பதினொருவரைக் குறிப்பிட்டது; பின்னர் வந்த அறிக்கை காவல், நிர்வாகக் குறைபாடுகளையும் கண்டது."
   },
   "who": {
    "en": "Uttar Pradesh Home Department",
    "ta": "உத்தரப் பிரதேச உள்துறை"
   },
   "from": {
    "en": "Action-taken report on the commission",
    "ta": "ஆணையம் மீதான நடவடிக்கை அறிக்கை"
   },
   "upd": [
    1,
    3
   ],
   "gap": [
    {
     "label": {
      "en": "Stampede",
      "ta": "நெரிசல்"
     },
     "d": "2024-07-02",
     "upd": 1
    },
    {
     "label": {
      "en": "Report tabled",
      "ta": "அறிக்கை தாக்கல்"
     },
     "d": "2025-03-05",
     "upd": 3
    }
   ]
  }
 ],
 "TN-2026-077": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has the trial not begun almost four years after 135 deaths?",
    "ta": "135 பேர் இறந்து ஏறக்குறைய நான்கு ஆண்டுகளாகியும் விசாரணை ஏன் தொடங்கவில்லை?"
   },
   "why": {
    "en": "The chargesheet was filed in January 2023; charge framing was still tied up in the High Court in late 2025.",
    "ta": "குற்றப்பத்திரிகை 2023 ஜனவரியில் தாக்கலானது; 2025 இறுதியிலும் குற்றச்சாட்டுப் பதிவு உயர் நீதிமன்றத்தில் சிக்கியிருந்தது."
   },
   "who": {
    "en": "Morbi police; Public Prosecutor; Gujarat High Court",
    "ta": "மோர்பி காவல்துறை; அரசு வழக்கறிஞர்; குஜராத் உயர் நீதிமன்றம்"
   },
   "from": {
    "en": "Trial court order sheet",
    "ta": "விசாரணை நீதிமன்ற உத்தரவுக் குறிப்பு"
   },
   "upd": [
    2,
    4
   ],
   "gap": [
    {
     "label": {
      "en": "Chargesheet",
      "ta": "குற்றப்பத்திரிகை"
     },
     "d": "2023-01-27",
     "upd": 2
    },
    {
     "label": {
      "en": "Charge framing still pending",
      "ta": "குற்றச்சாட்டுப் பதிவு நிலுவை"
     },
     "d": "2025-10-28",
     "upd": 4
    }
   ]
  }
 ],
 "TN-2026-078": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why is there no public trial update for over two years?",
    "ta": "இரண்டு ஆண்டுகளுக்கு மேலாக விசாரணை குறித்த பொதுத் தகவல் ஏன் இல்லை?"
   },
   "why": {
    "en": "The last trial status found is from June 2024.",
    "ta": "கிடைத்த கடைசி விசாரணை நிலை 2024 ஜூனைச் சேர்ந்தது."
   },
   "who": {
    "en": "CBI; trial court, Bhubaneswar",
    "ta": "CBI; விசாரணை நீதிமன்றம், புவனேஸ்வர்"
   },
   "from": {
    "en": "Court case-status page",
    "ta": "நீதிமன்ற வழக்கு நிலைப் பக்கம்"
   },
   "upd": [
    3,
    4
   ],
   "gap": [
    {
     "label": {
      "en": "Chargesheet",
      "ta": "குற்றப்பத்திரிகை"
     },
     "d": "2023-09-02",
     "upd": 3
    },
    {
     "label": {
      "en": "Last trial status",
      "ta": "கடைசி விசாரணை நிலை"
     },
     "d": "2024-06-18",
     "upd": 4
    }
   ]
  }
 ],
 "IN-2026-003": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the main chargesheet take almost eight months?",
    "ta": "முதன்மைக் குற்றப்பத்திரிகைக்கு ஏறக்குறைய எட்டு மாதங்கள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The attack was in April 2025; the two local men were arrested in June and the 1,597-page chargesheet filed in December.",
    "ta": "தாக்குதல் 2025 ஏப்ரலில்; இரு உள்ளூர்வாசிகள் ஜூனில் கைதாகினர், 1,597 பக்கக் குற்றப்பத்திரிகை டிசம்பரில் தாக்கலானது."
   },
   "who": {
    "en": "National Investigation Agency",
    "ta": "தேசியப் புலனாய்வு முகமை (NIA)"
   },
   "from": {
    "en": "Case diary",
    "ta": "வழக்கு நாட்குறிப்பு"
   },
   "upd": [
    1,
    7
   ],
   "gap": [
    {
     "label": {
      "en": "Attack",
      "ta": "தாக்குதல்"
     },
     "d": "2025-04-22",
     "upd": 1
    },
    {
     "label": {
      "en": "Chargesheet",
      "ta": "குற்றப்பத்திரிகை"
     },
     "d": "2025-12-15",
     "upd": 7
    }
   ]
  }
 ],
 "IN-2026-001": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "The CBI found weak security let experts reach the questions. Why is no NTA official accountable?",
    "ta": "பலவீனமான பாதுகாப்பால் நிபுணர்கள் கேள்விகளை அணுகினர் என CBI கண்டது. எந்த NTA அதிகாரியும் ஏன் பொறுப்பேற்கவில்லை?"
   },
   "why": {
    "en": "No frisking and no CCTV control room were found. The CBI says it found no official involved; that is a separate question from who ran the security.",
    "ta": "சோதனை இல்லை, CCTV கட்டுப்பாட்டு அறை இல்லை எனக் கண்டறியப்பட்டது. எந்த அதிகாரியும் ஈடுபடவில்லை என்கிறது CBI; பாதுகாப்பை நடத்தியது யார் என்பது தனிக் கேள்வி."
   },
   "who": {
    "en": "National Testing Agency; Union Education Ministry",
    "ta": "தேசியத் தேர்வு முகமை (NTA); ஒன்றியக் கல்வி அமைச்சகம்"
   },
   "from": {
    "en": "NTA internal inquiry; action taken",
    "ta": "NTA உள் விசாரணை; எடுக்கப்பட்ட நடவடிக்கை"
   },
   "upd": [
    1,
    12
   ],
   "gap": [
    {
     "label": {
      "en": "Exam",
      "ta": "தேர்வு"
     },
     "d": "2026-05-03",
     "upd": 1
    },
    {
     "label": {
      "en": "Chargesheet: weak security",
      "ta": "குற்றப்பத்திரிகை: பலவீனப் பாதுகாப்பு"
     },
     "d": "2026-07-28",
     "upd": 12
    }
   ]
  }
 ],
 "TN-2026-028": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Nearly six months after the first arrest, why has no chargesheet been reported?",
    "ta": "முதல் கைதுக்கு ஏறக்குறைய ஆறு மாதங்களாகியும் குற்றப்பத்திரிகை பற்றிய தகவல் ஏன் இல்லை?"
   },
   "why": {
    "en": "A former minister is in jail after two rounds of police custody; the judge asked what more custody would achieve.",
    "ta": "இரண்டு சுற்று காவல் விசாரணைக்குப் பின் முன்னாள் அமைச்சர் சிறையில் உள்ளார்; மேலும் காவலால் என்ன பயன் என நீதிபதி கேட்டார்."
   },
   "who": {
    "en": "Central Crime Branch, Chennai",
    "ta": "மத்தியக் குற்றப் பிரிவு, சென்னை"
   },
   "from": {
    "en": "Chargesheet filing date",
    "ta": "குற்றப்பத்திரிகைத் தாக்கல் தேதி"
   },
   "upd": [
    1,
    12
   ],
   "gap": [
    {
     "label": {
      "en": "First arrest",
      "ta": "முதல் கைது"
     },
     "d": "2026-06-27",
     "upd": 1
    },
    {
     "label": {
      "en": "Bail order reserved",
      "ta": "பிணை உத்தரவு ஒத்திவைப்பு"
     },
     "d": "2026-12-03",
     "upd": 12
    }
   ]
  }
 ],
 "TN-2026-005": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Three and a half years after the arrest, why have charges still not been framed?",
    "ta": "கைதாகி மூன்றரை ஆண்டுகளாகியும் குற்றச்சாட்டுகள் இன்னும் ஏன் பதிவு செய்யப்படவில்லை?"
   },
   "why": {
    "en": "The Supreme Court said in 2025 that naming more than 2,000 people as accused would delay the trial. In November 2026 it told the trial court to wait until mid-December.",
    "ta": "2,000-க்கும் மேற்பட்டோரைக் குற்றம் சாட்டப்பட்டவர்களாகச் சேர்த்தது விசாரணையைத் தாமதப்படுத்தும் என 2025-இல் உச்ச நீதிமன்றம் கூறியது. 2026 நவம்பரில், டிசம்பர் நடுப்பகுதி வரை காத்திருக்க விசாரணை நீதிமன்றத்துக்கு அறிவுறுத்தியது."
   },
   "who": {
    "en": "Special Public Prosecutor; Central Crime Branch; Enforcement Directorate",
    "ta": "சிறப்பு அரசு வழக்கறிஞர்; மத்தியக் குற்றப் பிரிவு; அமலாக்கத் துறை"
   },
   "from": {
    "en": "Trial court order sheet",
    "ta": "விசாரணை நீதிமன்ற உத்தரவுக் குறிப்பு"
   },
   "upd": [
    1,
    11
   ],
   "gap": [
    {
     "label": {
      "en": "ED arrest",
      "ta": "ED கைது"
     },
     "d": "2023-06-14",
     "upd": 1
    },
    {
     "label": {
      "en": "Trial court told to wait",
      "ta": "விசாரணை நீதிமன்றத்துக்குக் காத்திருக்க உத்தரவு"
     },
     "d": "2026-11-25",
     "upd": 11
    }
   ]
  },
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did sanction to prosecute take almost three years?",
    "ta": "வழக்குத் தொடர அனுமதி பெற ஏறக்குறைய மூன்று ஆண்டுகள் ஏன் ஆனது?"
   },
   "why": {
    "en": "The Governor's sanction for the ED's prosecution was reported in June 2026.",
    "ta": "ED வழக்குத் தொடர ஆளுநர் அனுமதி அளித்தது 2026 ஜூனில் வெளியானது."
   },
   "who": {
    "en": "Raj Bhavan; Enforcement Directorate",
    "ta": "ஆளுநர் மாளிகை; அமலாக்கத் துறை"
   },
   "from": {
    "en": "Dates the sanction was sought and granted",
    "ta": "அனுமதி கோரிய, வழங்கிய தேதிகள்"
   },
   "upd": [
    1,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "ED arrest",
      "ta": "ED கைது"
     },
     "d": "2023-06-14",
     "upd": 1
    },
    {
     "label": {
      "en": "Sanction reported",
      "ta": "அனுமதி வெளியானது"
     },
     "d": "2026-06-07",
     "upd": 9
    }
   ]
  }
 ],
 "TN-2026-024": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "The bill waited three years before assent was refused. Why so long?",
    "ta": "ஒப்புதல் மறுக்கப்படும் முன் மசோதா மூன்று ஆண்டுகள் காத்திருந்தது. ஏன் இவ்வளவு காலம்?"
   },
   "why": {
    "en": "The Assembly passed it again in February 2022 and it went to the President. The State told the Assembly in April 2025 that assent had been withheld.",
    "ta": "2022 பிப்ரவரியில் சட்டமன்றம் மீண்டும் நிறைவேற்றி குடியரசுத் தலைவருக்கு அனுப்பியது. ஒப்புதல் நிறுத்தப்பட்டதாக 2025 ஏப்ரலில் அரசு சட்டமன்றத்தில் கூறியது."
   },
   "who": {
    "en": "Union Home Ministry; President's Secretariat",
    "ta": "ஒன்றிய உள்துறை அமைச்சகம்; குடியரசுத் தலைவர் செயலகம்"
   },
   "from": {
    "en": "File notes on the bill (RTI)",
    "ta": "மசோதா குறித்த கோப்புக் குறிப்புகள் (RTI)"
   },
   "upd": [
    2,
    3
   ],
   "gap": [
    {
     "label": {
      "en": "Bill re-passed",
      "ta": "மசோதா மீண்டும் நிறைவேற்றம்"
     },
     "d": "2022-02-08",
     "upd": 2
    },
    {
     "label": {
      "en": "Assent withheld announced",
      "ta": "ஒப்புதல் மறுப்பு அறிவிப்பு"
     },
     "d": "2025-04-04",
     "upd": 3
    }
   ]
  }
 ],
 "TN-2026-026": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why had only ₹87.79 crore of ₹1,896 crore been released eight months into the year?",
    "ta": "ஆண்டின் எட்டு மாதங்களில் ₹1,896 கோடியில் ₹87.79 கோடி மட்டும் ஏன் விடுவிக்கப்பட்டது?"
   },
   "why": {
    "en": "The money has been tied to the PM SHRI dispute since 2024. The Union government denies holding back funds for not following NEP.",
    "ta": "2024 முதல் இந்தத் தொகை PM SHRI சர்ச்சையுடன் இணைந்துள்ளது. NEP-ஐப் பின்பற்றாததற்காக நிதியை நிறுத்தவில்லை என ஒன்றிய அரசு மறுக்கிறது."
   },
   "who": {
    "en": "Union Education Ministry",
    "ta": "ஒன்றியக் கல்வி அமைச்சகம்"
   },
   "from": {
    "en": "Release orders for 2025-26 with reasons",
    "ta": "2025-26 விடுவிப்பு உத்தரவுகளும் காரணங்களும்"
   },
   "upd": [
    1,
    7
   ],
   "gap": [
    {
     "label": {
      "en": "Centre presses for PM SHRI deal",
      "ta": "PM SHRI ஒப்பந்தத்துக்கு வலியுறுத்தல்"
     },
     "d": "2024-08-30",
     "upd": 1
    },
    {
     "label": {
      "en": "₹87.79 cr of ₹1,896 cr released",
      "ta": "₹1,896 கோடியில் ₹87.79 கோடி"
     },
     "d": "2025-12-03",
     "upd": 7
    }
   ]
  }
 ],
 "TN-2026-029": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "The CAG flagged drain gaps in 2017. Why was the network still unfinished when the 2026 monsoon arrived?",
    "ta": "2017-இல் CAG வடிகால் குறைகளைச் சுட்டியது. 2026 பருவமழை வந்தபோதும் வலையமைப்பு ஏன் முடிக்கப்படவில்லை?"
   },
   "why": {
    "en": "About 95% was done in September 2026, with the rest due that month. Heavy rain flooded parts of north Chennai in October.",
    "ta": "2026 செப்டம்பரில் சுமார் 95% முடிந்திருந்தது; மீதி அந்த மாதமே முடிக்க இலக்கு. அக்டோபரில் கனமழை வட சென்னையின் சில பகுதிகளில் வெள்ளம் ஏற்படுத்தியது."
   },
   "who": {
    "en": "Greater Chennai Corporation",
    "ta": "பெருநகர சென்னை மாநகராட்சி"
   },
   "from": {
    "en": "Completion schedule; contractor penalty records",
    "ta": "நிறைவு அட்டவணை; ஒப்பந்ததாரர் அபராதப் பதிவுகள்"
   },
   "upd": [
    1,
    7
   ],
   "gap": [
    {
     "label": {
      "en": "CAG audit sent",
      "ta": "CAG தணிக்கை அனுப்பப்பட்டது"
     },
     "d": "2017-06-22",
     "upd": 1
    },
    {
     "label": {
      "en": "City floods",
      "ta": "நகரில் வெள்ளம்"
     },
     "d": "2026-10-18",
     "upd": 7
    }
   ]
  }
 ],
 "TN-2026-008": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why was the complaint closed without an FIR?",
    "ta": "FIR பதியாமலே புகார் ஏன் முடித்துவைக்கப்பட்டது?"
   },
   "why": {
    "en": "Police closed it after an inquiry found no prima facie case. The High Court questioned that and asked for the complaint and the inquiry report.",
    "ta": "முதல்நோக்கில் வழக்கு இல்லை என விசாரணை கண்டதால் காவல்துறை முடித்துவைத்தது. அதை உயர் நீதிமன்றம் கேள்வி கேட்டு, புகாரையும் விசாரணை அறிக்கையையும் கோரியது."
   },
   "who": {
    "en": "Tiruchirappalli district police",
    "ta": "திருச்சிராப்பள்ளி மாவட்டக் காவல்துறை"
   },
   "from": {
    "en": "Preliminary-enquiry report",
    "ta": "முதல்நிலை விசாரணை அறிக்கை"
   },
   "upd": [
    2,
    11
   ],
   "gap": [
    {
     "label": {
      "en": "Incident",
      "ta": "சம்பவம்"
     },
     "d": "2026-11-08",
     "upd": 2
    },
    {
     "label": {
      "en": "High Court questions closure",
      "ta": "முடிப்புக்கு நீதிமன்றக் கேள்வி"
     },
     "d": "2026-12-07",
     "upd": 11
    }
   ]
  }
 ],
 "IN-2026-004": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Three years on, why are about 24,000 people still in relief camps?",
    "ta": "மூன்று ஆண்டுகளாகியும் சுமார் 24,000 பேர் ஏன் இன்னும் நிவாரண முகாம்களில் உள்ளனர்?"
   },
   "why": {
    "en": "The Chief Minister gave the figure in September 2026; about 36,000 had gone home.",
    "ta": "2026 செப்டம்பரில் முதல்வர் இந்த எண்ணிக்கையைத் தந்தார்; சுமார் 36,000 பேர் வீடு திரும்பியிருந்தனர்."
   },
   "who": {
    "en": "Government of Manipur; Union Home Ministry",
    "ta": "மணிப்பூர் அரசு; ஒன்றிய உள்துறை அமைச்சகம்"
   },
   "from": {
    "en": "Resettlement plan with dates",
    "ta": "தேதிகளுடன் மீள்குடியேற்றத் திட்டம்"
   },
   "upd": [
    1,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "Violence begins",
      "ta": "வன்முறை தொடக்கம்"
     },
     "d": "2023-05-03",
     "upd": 1
    },
    {
     "label": {
      "en": "24,000 still in camps",
      "ta": "24,000 பேர் முகாம்களில்"
     },
     "d": "2026-09-03",
     "upd": 9
    }
   ]
  }
 ],
 "IN-2026-008": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Houses were promised before the monsoon. Why is the second phase still being built?",
    "ta": "பருவமழைக்கு முன் வீடுகள் வாக்களிக்கப்பட்டன. இரண்டாம் கட்டம் ஏன் இன்னும் கட்டப்படுகிறது?"
   },
   "why": {
    "en": "The first 178 houses opened in March 2026 but families could not move in for weeks. Second-phase houses were allotted in October with construction still due.",
    "ta": "முதல் 178 வீடுகள் 2026 மார்ச்சில் திறக்கப்பட்டும் பல வாரங்கள் குடியேற முடியவில்லை. இரண்டாம் கட்ட வீடுகள் அக்டோபரில் ஒதுக்கப்பட்டன; கட்டுமானம் இன்னும் நடக்கிறது."
   },
   "who": {
    "en": "Kerala Revenue Department; township builder",
    "ta": "கேரள வருவாய்த் துறை; குடியிருப்புக் கட்டுநர்"
   },
   "from": {
    "en": "Construction contract with milestones",
    "ta": "மைல்கற்களுடன் கட்டுமான ஒப்பந்தம்"
   },
   "upd": [
    5,
    9
   ],
   "gap": [
    {
     "label": {
      "en": "Township opened",
      "ta": "குடியிருப்புத் திறப்பு"
     },
     "d": "2026-03-01",
     "upd": 5
    },
    {
     "label": {
      "en": "Phase 2 allotted, not built",
      "ta": "2ஆம் கட்டம் ஒதுக்கீடு, கட்டி முடியவில்லை"
     },
     "d": "2026-10-31",
     "upd": 9
    }
   ]
  }
 ],
 "TN-2026-076": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why has the committee needed two years and still not reported?",
    "ta": "குழுவுக்கு இரண்டு ஆண்டுகள் ஆகியும் ஏன் இன்னும் அறிக்கை இல்லை?"
   },
   "why": {
    "en": "Its term was extended in July 2026. In December the chair said it wanted more consultations.",
    "ta": "2026 ஜூலையில் அதன் காலம் நீட்டிக்கப்பட்டது. மேலும் ஆலோசனைகள் தேவை என டிசம்பரில் தலைவர் கூறினார்."
   },
   "who": {
    "en": "Joint Parliamentary Committee chair",
    "ta": "கூட்டு நாடாளுமன்றக் குழுத் தலைவர்"
   },
   "from": {
    "en": "Committee minutes and schedule",
    "ta": "குழுக் கூட்டக் குறிப்புகளும் அட்டவணையும்"
   },
   "upd": [
    2,
    4
   ],
   "gap": [
    {
     "label": {
      "en": "Bills sent to committee",
      "ta": "மசோதாக்கள் குழுவுக்கு"
     },
     "d": "2024-12-20",
     "upd": 2
    },
    {
     "label": {
      "en": "More consultations sought",
      "ta": "மேலும் ஆலோசனை கோரல்"
     },
     "d": "2026-12-05",
     "upd": 4
    }
   ]
  }
 ],
 "IN-2026-013": [
  {
   "g": "timeline",
   "status": "open",
   "q": {
    "en": "Why did the challenge take over two and a half years to reach a Constitution Bench?",
    "ta": "இந்த வழக்கு அரசியல் சாசன அமர்வை அடைய இரண்டரை ஆண்டுகளுக்கு மேல் ஏன் ஆனது?"
   },
   "why": {
    "en": "The law took effect in February 2024 and was challenged soon after. A split verdict on referring it came in September 2026.",
    "ta": "சட்டம் 2024 பிப்ரவரியில் நடைமுறைக்கு வந்து விரைவில் எதிர்க்கப்பட்டது. பரிந்துரை குறித்த பிளவுத் தீர்ப்பு 2026 செப்டம்பரில் வந்தது."
   },
   "who": {
    "en": "Supreme Court (listing)",
    "ta": "உச்ச நீதிமன்றம் (பட்டியலிடல்)"
   },
   "from": {
    "en": "Case-status record",
    "ta": "வழக்கு நிலைப் பதிவு"
   },
   "upd": [
    3,
    4
   ],
   "gap": [
    {
     "label": {
      "en": "Law in force",
      "ta": "சட்டம் நடைமுறை"
     },
     "d": "2024-02-02",
     "upd": 3
    },
    {
     "label": {
      "en": "Split verdict on referral",
      "ta": "பரிந்துரையில் பிளவுத் தீர்ப்பு"
     },
     "d": "2026-09-23",
     "upd": 4
    }
   ]
  }
 ]
};
Object.entries(TIMELINE_QUESTIONS).forEach(([uid, tq]) => {
  const s = STORIES.find(x => x.uid === uid); if (!s) return;
  const inv = INVESTIGATIONS[uid] || (INVESTIGATIONS[uid] = {questions: []});
  if (!inv.groups) { inv.questions.forEach(q => { q.g = "other"; }); inv.groups = inv.questions.length ? [["other", {en: "Other open questions", ta: "பிற திறந்த கேள்விகள்"}]] : []; }
  inv.groups.unshift(["timeline", {en: "Timeline: why so long, and who must explain?", ta: "காலவரிசை: ஏன் இவ்வளவு தாமதம், யார் விளக்க வேண்டும்?"}]);
  inv.questions = tq.concat(inv.questions);
  s.investigation = inv;
});
