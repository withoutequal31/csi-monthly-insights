/* CS&I "Manoeuvre" digest - content DATA, extracted from index.html.
   Loaded by index.html via <script src="data.js"> BEFORE the render script.
   Pure data only (serials, unit/formation cards, packages, legend text) - no behaviour.
   Top-level const/let here share global scope with the render script, so names resolve as before.
   Edit monthly content HERE; keep each object's keys/shape the render code expects. */

/* ===================== DATA ===================== */
const SERIALS_M = [
  { id:"M-01", kind:"lesson", title:"Unmanned ground logistics under a drone kill zone (Ukraine)",
    conflict:"RUS-UKR", theatre:"Russia–Ukraine", verdict:"mixed", verdictLabel:"Reported scale indicator", dates:"Oct data, published 6 Nov 2026",
    formations:[], multi:false, image:"/img/2026-11/M-01.jpg", imageCredit:"Kyiv Independent",
    blocks:[
      {l:"What happened", t:"Ukraine's Defence Ministry said unmanned ground vehicles completed a record 31,398 logistics and evacuation missions in October, according to figures reported on 6 November. Kyiv Independent attributed the shift to the increasing density of Russian FPV drones in the front-line kill zone, which has effectively barred crewed vehicles from logistics runs, rotations and casualty evacuation. Ars Technica reported missions rising from just over 7,500 in January to more than 31,000 in October, and cited a 23 November MoD post claiming more than 4,000 Russian ground robots destroyed or disabled in 2026. Ukraine does not disclose its own robot losses."},
      {l:"So what", t:"When the last kilometres to the front are lethal for crewed vehicles, logistics becomes a contest of unmanned availability, links, routes and counter-drone protection. A rising mission count shows demand and use, not that the support chain is secure."},
      {l:"Evidence & limits", t:"The mission count is an official figure covering October, not November. It mixes logistics and evacuation tasks and gives no delivery success, tonnage, breakdowns or losses, and Ukrainian loss data is not disclosed. Ground robots still face rough terrain and enemy drones."},
      {l:"What worked / what remains unproven", t:"Evidenced: large-scale adoption for resupply and evacuation where crewed movement is dangerous. Unproven: reliability, throughput, cost per delivered kilogram and the opposing force's counter-adaptation."}
    ],
    sources:[
      {u:"https://kyivindependent.com/ukraines-ground-drones-complete-over-30-000-missions-in-record-month-for-robot-warfare/",n:"Kyiv Independent — UGV missions in October (6 Nov)"},
      {u:"https://mod.gov.ua/en/explainers/ukraine-ugvs-cargo-drones-frontline-logistics",n:"Ukraine Ministry of Defence explainer — UGVs and cargo drones (11 Nov)"},
      {u:"https://arstechnica.com/gadgets/2026/12/ukraines-robot-missions-and-russian-war-casualties-both-reach-record-highs/",n:"Ars Technica — robot missions and casualties, cites 23 Nov MoD post (3 Dec)"}
    ] },
  { id:"M-02", kind:"lesson", title:"UNIFIL end-of-mandate transition without an agreed successor (Lebanon)",
    conflict:"ISR-LBN", theatre:"Israel–Lebanon", verdict:"mixed", verdictLabel:"Unresolved transition", dates:"24–30 Nov 2026",
    formations:[], multi:false, image:"/img/2026-11/M-02.jpg", imageCredit:"NBC News",
    blocks:[
      {l:"What happened", t:"AP reported on 27 November that the nearly 50-year UNIFIL mandate expires at the end of 2026 with no plan for what follows; roughly 7,500 peacekeepers are expected to withdraw gradually after the mandate ends, with up to a year to complete closure. Lebanon's prime minister said France would propose a resolution allowing UNIFIL to continue some tasks — mine clearance, escorting humanitarian convoys and monitoring violations — during the drawdown. Human Rights Watch, after a 24 November visit, warned that withdrawal could endanger civilians who rely on peacekeepers for movement and access to humanitarian services, citing more than 7,000 troops from 45 countries at nearly 50 positions, almost half south of the yellow line."},
      {l:"So what", t:"A mandate end is a continuity problem: functions such as escort, monitoring, mine clearance and liaison need named successors or they stop when sites close. The reporting also shows ownership of those functions still being negotiated a month before the deadline."},
      {l:"Evidence & limits", t:"The France proposal was only being prepared as of 27 November; no Security Council outcome is reported in the sources. Troop figures differ slightly between AP (about 7,500) and HRW (more than 7,000). HRW is an advocacy source and its civilian-risk assessment is a judgement, not an observed outcome."},
      {l:"What worked / what remains unproven", t:"Evidenced: planning to preserve selected functions during drawdown is under discussion. Unproven: that any successor arrangement will be agreed, resourced and accepted by the parties."}
    ],
    sources:[
      {u:"https://www.nbcnews.com/world/middle-east/unifil-peacekeepers-leaving-southern-lebanon-rcna611586",n:"AP via NBC News — UNIFIL leaving, no plan (27 Nov)"},
      {u:"https://www.yahoo.com/news/world/articles/lebanon-seeks-transition-period-un-172343569.html",n:"AP via Yahoo — Lebanon seeks transition period (27 Nov)"},
      {u:"https://www.hrw.org/news/2026/12/04/lebanon-un-peacekeeper-withdrawal-endangers-civilians",n:"Human Rights Watch — UNIFIL withdrawal, visit on 24 Nov (4 Dec)"}
    ] }
];
const FORMATIONS_M = {};
/* Three display groups. `members` lists the underlying content bundles that
   feed each tab — Manoeuvre & Expeditionary are merged, CS & CSS is the former
   Combat Support pack relabelled. Serials keep their own per-bundle echelons
   (see SUBPKG_OF in index.html), so a merged tab still labels each serial's
   decision cards at the right formation level. */
const PACKAGES = [
  {k:"MANEXP", label:"Manoeuvre & Expeditionary", title:"Manoeuvre & Expeditionary", sub:"This month's serials · the close fight & deployed missions", live:true, members:["MANOEUVRE","EXPED"]},
  {k:"SENSE", label:"Sense & Strike", title:"Sense & Strike", sub:"This month's serials · deep fires & air defence", live:true, members:["SENSE"]},
  {k:"CSS", label:"CS & CSS", title:"CS & CSS", sub:"This month's serials · engineering, sustainment & comms", live:true, members:["CSS"]}
];
const PACK_M = {
  kicker:"November 2026 · Manoeuvre", titleLine:"for manoeuvre & expeditionary formations",
  changed:"November reporting shows ground logistics shifting to unmanned platforms because vehicle movement near the front is exposed, and shows UNIFIL's end-of-mandate transition as an unresolved expeditionary continuity problem. Ukraine's MoD reported 31,398 UGV logistics and evacuation missions in October (published 6 November) — a scale indicator, not proof the support chain is secure; and as of 27 November the UNIFIL mandate ends 31 December with no agreed plan for what follows. For manoeuvre and expeditionary formations the message is to assess unmanned logistics against mission output and recovery burden, and to plan function-level handover before a mission's mandate or support arrangement changes.",
  stats:[
    {n:2, k:"Priority observations", s:"For this month"},
    {n:2, k:"Dependency watch", s:"Under adaptation watch"},
    {n:2, k:"For local validation", s:"Next ICT cycle"}
  ],
  commandLens:"Treat unmanned logistics as a system — platform, link, operator, recovery and counter-drone exposure — and judge it by delivered output, not mission counts. Treat a mandate or support-arrangement change as a continuity problem: name a successor for each essential function or it stops when sites close.",
  divPriorities:[
    "Assess unmanned resupply and evacuation against delivered load, failure causes and recovery burden before adopting any concept.",
    "Build a function-by-function handover register — successor, resources, access, acceptance check — for any deployed mission facing termination or reduction.",
    "Separate reported scale indicators from evidence of delivery success and loss rates."
  ],
  brigadeBluf:"For the close fight and deployed tasks this month: test unmanned logistics against mission output and abort criteria, not platform counts; and identify which mission functions must continue, and who accepts them, before a mandate lapses.",
  implications:[
    {ech:"Division HQ", t:"Hold unmanned logistics to a mission-output-and-recovery standard, and treat a mandate end as a function-level continuity plan, not a site-closure count."},
    {ech:"Brigades", t:"Rehearse unmanned resupply across an exposed final leg with explicit abort and recovery ownership, and a crewed baseline to compare against."},
    {ech:"Deployed units", t:"List the escort, monitoring, mine-clearance and liaison functions at risk and flag those with no named, resourced successor."}
  ],
  worked:[
    "Large-scale adoption of unmanned resupply and evacuation where crewed movement is lethal.",
    "Framing the transition as a function-level handover problem rather than a base drawdown.",
    "Keeping the UGV mission count as a demand/use indicator, not a success metric."
  ],
  failed:[
    "Reading a rising UGV mission count as proof the support chain is secure.",
    "Planning a mission exit by counting bases and personnel while functions lose their owner.",
    "Consolidating mixed logistics and evacuation tasks into a single effectiveness claim."
  ],
  testICT:[
    "Resupply an exposed forward position by unmanned platforms with degraded links; decide when to abort, reroute or revert to crewed movement.",
    "Run a 30-days-to-mandate-lapse transition exercise: list functions, assign successors, decide which end if none is agreed.",
    "Grade whether failure modes and recovery ownership are explicit before a pass."
  ],
  sopReview:[
    "Unmanned-logistics measures — delivered load, failure causes, recovery burden, abort criteria.",
    "Function-by-function handover register with named, resourced successors.",
    "Reporting standard separating scale indicators from delivery and loss evidence."
  ],
  contests:[], priorities:["M-01","M-02"]
};

/* ===================== SENSE & STRIKE ===================== */
const LEARN_M = {
  "M-01":{ topic:"Unmanned logistics under a kill zone", status:"For validation", why:"FPV density has effectively barred crewed vehicles from the final kilometres, so resupply and evacuation migrate to unmanned platforms whose reliability and losses are unproven.", worked:"A reported record 31,398 UGV logistics and evacuation missions in October shows large-scale adoption where crewed movement is dangerous.", next:"Assess unmanned logistics against delivered load, failure causes and recovery burden, and add explicit abort criteria to planning." },
  "M-02":{ topic:"Mandate-end continuity", status:"For validation", why:"The UNIFIL mandate ends 31 December with no agreed successor, and functions such as escort, monitoring, mine clearance and liaison stop when sites close unless owned.", worked:"Planning to preserve selected functions during the drawdown is under discussion, including a prospective France resolution.", next:"Build a function-by-function handover register and keep unresolved items visible rather than assuming continuity." }
};
const CONFLICT_CLASS = {"RUS-UKR":"t-rusukr","ISR-LBN":"t-isrlbn","THA-KHM":"t-thakhm","ISR-HMS":"t-isrhms","USI-IRN":"t-usiirn","SDN":"t-sdn"};
const CONFLICT_CODE = {"RUS-UKR":"RUS–UKR","ISR-LBN":"ISR–LBN","THA-KHM":"THA–KHM","ISR-HMS":"ISR–HMS","USI-IRN":"USI–IRN","SDN":"SUDAN"};

/* ===================== MANOEUVRE ===================== */
const KIND_LABEL = {lesson:"Lesson", action:"Tactical action", capdev:"Capability dev"};

const PLANNING_M = [
  {b:"Measure unmanned logistics by output", p:"Add unmanned resupply and evacuation to ICT planning with explicit measures for delivered load, time to deliver, platform losses, operator workload and the share of tasks needing human recovery — not a mission count."},
  {b:"Set abort and recovery ownership", p:"For an exposed final leg, decide in advance when to abort, reroute or revert to crewed movement, and name who owns recovery when an unmanned platform fails under drones or terrain."},
  {b:"Plan function-level handover", p:"For a mission facing a mandate or support-arrangement change, build a handover register naming successor, resources, access arrangements and acceptance check for each essential function, and keep unresolved items visible."}
];
const KEY_JUDGEMENTS_M = [
  "A rising UGV mission count shows <em>demand and use</em>, not that the support chain is secure.",
  "When the last kilometres are lethal for crewed vehicles, logistics is a contest of unmanned availability, links, routes and counter-drone protection.",
  "A mandate end is a <em>continuity</em> problem — functions need named successors or they stop when sites close."
];
const SUMMARY_M = {
  "M-01":"Ukraine reported a record 31,398 UGV logistics and evacuation missions in October as FPV density barred crewed vehicles from the front — a scale indicator of adoption, not proof of delivery success or secure sustainment, so measure unmanned logistics by output and recovery burden. Loss data is undisclosed.",
  "M-02":"The UNIFIL mandate ends 31 December with no agreed successor as of 27 November — a continuity problem where escort, monitoring, mine clearance and liaison stop when sites close unless named successors are assigned, so plan function-level handover, not site closure alone."
};
const WEEKLY_URL = "https://conflictstudiesandinsights.pages.dev/";
/* Base (no trailing slash) + baked-in fallback week list used when the live
   archive fetch fails/offline. The live list is parsed from the site index and
   supersedes this whenever available. `url` is relative to WEEKLY_BASE. */
const WEEKLY_BASE = "https://conflictstudiesandinsights.pages.dev";
const WEEKLY_WEEKS_FALLBACK = [
  {url:"/", label:"22 June – 29 June 2026"},
  {url:"/15-22-jun-2026.html", label:"15 June – 22 June 2026"},
  {url:"/8-15-jun-2026.html", label:"8 June – 15 June 2026"},
  {url:"/1-8-jun-2026.html", label:"1 June – 8 June 2026"},
  {url:"/25-may-1-jun-2026.html", label:"25 May – 1 June 2026"},
  {url:"/18-25-may-2026.html", label:"18 May – 25 May 2026"},
  {url:"/11-18-may-2026.html", label:"11 May – 18 May 2026"},
  {url:"/4-11-may-2026.html", label:"4 May – 11 May 2026"},
  {url:"/27-apr-4-may-2026.html", label:"27 April – 4 May 2026"},
  {url:"/20-27-apr-2026.html", label:"20 April – 27 April 2026"}
];
const SIGNAL_M = {
  "M-01":"From the November weekly reporting on Ukraine's front — the migration of resupply and casualty evacuation to unmanned ground vehicles as FPV density closed the final kilometres to crewed traffic.",
  "M-02":"From the November weekly tracking of Lebanon — the approaching 31 December end of the UNIFIL mandate, a prospective France resolution, and HRW's civilian-risk warning after a 24 November visit."
};
const APP_M = {
  "M-01":{ verdict:"Use it, with changes",
    lead:"Assess unmanned logistics against mission output and recovery burden before adopting any concept — a mission count is not a capability.",
    div:{ d:"Add unmanned-resupply and evacuation to ICT planning with explicit measures for delivered load, failure causes and recovery, rather than accepting a mission count as proof of capability.", o:"Formation logistics and capability-development staff (proposed)", a:"", t:"A support route is assessed as too exposed for crewed vehicles.", x:"Unmanned transport reduces crew exposure but adds link, maintenance, battery and recovery demands.", m:"Delivery completion rate, time to deliver, platform losses, operator workload and share of tasks needing human recovery." },
    bde:{ d:"Name the local officer responsible, the function to test, the evidence to collect and the escalation conditions. A foreign observation is a reason for validation, not proof of an existing local deficiency.", o:"", a:"", t:"", x:"", m:"" } },
  "M-02":{ verdict:"Use it, with changes",
    lead:"Plan function-level handover, not site closure alone — name a successor for each essential function or it stops when sites close.",
    div:{ d:"Build a function-by-function handover register naming successor, resources, access arrangements and acceptance check for each essential function before sites close.", o:"Mission headquarters and transition cell (proposed)", a:"", t:"A mission or mandate moves towards termination or reduction.", x:"Function-level handover takes longer and exposes political disagreement early.", m:"Share of essential functions with a named, resourced successor before sites close." },
    bde:{ d:"Name the local officer responsible, the function to test, the evidence to collect and the escalation conditions. A foreign observation is a reason for validation, not proof of an existing local deficiency.", o:"", a:"", t:"", x:"", m:"" } }
};
const ICT_M = {
  "M-01":{ fmt:"Unmanned-logistics drill · Formation logistics + capability staff · 90 min · route + link overlay",
    set:"A forward position must be resupplied across an exposed final leg by unmanned platforms while sensors and links are degraded.",
    run:["Resupply the position by unmanned platform against a crewed baseline, with link and sensor degradation injected.","Decide when to abort, reroute or revert to crewed movement.","Make failure modes and recovery ownership explicit for each attempt."],
    dec:"Does the plan measure delivered output and name who owns recovery, rather than count missions?",
    twist:"Controller cuts the control link mid-run — abort, reroute or revert, and who recovers the stranded platform?",
    std:"Pass only if failure modes and recovery ownership are explicit and output is measured against the crewed baseline." },
  "M-02":{ fmt:"Transition exercise · Mission HQ + transition cell · 2 hrs · function register",
    set:"A mission has 30 days before a mandate lapses, with no agreed successor arrangement.",
    run:["List the functions — escort, monitoring, mine clearance, liaison.","Assign successors and identify political and access dependencies.","Decide which functions end if no successor is agreed, and keep unresolved items visible."],
    dec:"Is every essential function either owned by a resourced successor or explicitly flagged as ending?",
    twist:"Controller removes the prospective successor for one function late in the serial — is the gap surfaced, not buried?",
    std:"Handover register complete with named successors; unresolved functions visible; no silent continuity assumption." }
};
const THEATRE_NAME = {"RUS-UKR":"Russia–Ukraine","ISR-LBN":"Israel–Lebanon","THA-KHM":"Thailand–Cambodia","ISR-HMS":"Israel–Gaza","USI-IRN":"US/Israel–Iran","SDN":"Sudan"};
const BLUF_TEXT_M = "November reporting shows ground logistics shifting to <b>unmanned platforms</b> because vehicle movement near the front is exposed, and shows UNIFIL's end-of-mandate transition as an <b>unresolved expeditionary continuity problem</b>. Ukraine reported a record 31,398 UGV logistics and evacuation missions in October — a scale indicator, not proof the support chain is secure — and as of 27 November the UNIFIL mandate ends 31 December with no agreed plan. Assess unmanned logistics by <b>delivered output and recovery burden</b>, and plan <b>function-level handover</b> before a mandate changes. Neither finding supports a claim that the problem is solved.";
const SUGGESTIONS_M = ["What changed for manoeuvre this month?","How should we measure unmanned logistics?","How do we plan a mission handover?","What to validate in ICT","Lessons for deployed missions","Give me the bottom line"];
const _STOP = new Set("the a an and or of to in for on at by from with into onto over under is are was were be been being it this that those these as our we us your you their they them do does did how what which who why when where than then so such also more most any all key lead led leading about can could should would will not".split(" "));
const _THK = {"RUS-UKR":["russia","russian","ukraine","ukrainian","geran","shahed","donetsk","pokrovsk","kursk","chonhar","borova","locomotive","moldova","ugv","starshield","desna","patriot","dnipro","rivne","odesa","bridge","bridges","rail"],"ISR-LBN":["israel","israeli","lebanon","lebanese","hezbollah","idf","nabatieh","merkava","beaufort","litani","unifil","mansuri","peacekeeper","peacekeepers","mandate","withdrawal"],"THA-KHM":["thailand","thai","cambodia","cambodian","osmach"],"ISR-HMS":["hamas","gaza","qassam","odeh","haddad","khrizim","decapitation","ocha","nasser","shelter","winter"],"SDN":["sudan","sudanese","rsf","obeid","kordofan","besieged","besiege","siege"]};
const _FMK_M = {};
const _OUT = {success:["success","successful","succeed","worked","effective","effectively","win","won","decisive","gained","advantage","best","what worked"],failure:["fail","failed","failure","failures","lost","loss","losses","vulnerable","vulnerability","mistake","wrong","unsustainable","what failed","did not"],threat:["threat","gap","capability","capdev","weakness","unjammable","exposure"]};
const _SEC = {bluf:["bottom line","bluf","summary","summarise","summarize","overview","tldr","tl;dr","takeaway","big picture","headline","in short"],planning:["planning","oplan","estimate","checklist","precondition","go/no-go","go no go","gonogo"],ict:["rehearse","ict","in-camp","train","training","exercise","drill","practice","practise"]};
/* Concept clusters for the on-device assistant. Each inner array is a set of
   equivalent single-word terms; a query token matching any member expands to the
   whole cluster before ranking, so lay phrasing ("drone", "wired") reaches the
   right serials. Members are single lowercase tokens (the tokeniser splits on
   hyphens/spaces), grounded in the corpus vocabulary. */
const SYN = [
  ["drone","drones","fpv","uav","uas","loitering","quadcopter","geran","shahed","jet","jetpowered"],
  ["fibre","fiber","wired","tethered","optic","unjammable"],
  ["doubletap","double","tap","reattack","rescue","casevac","followup","secondary"],
  ["jam","jamming","jammer","ew","electronic","spoofing","gnss","spectrum","warfare"],
  ["starlink","starshield","satcom","satellite","connectivity","uplink"],
  ["ugv","unmanned","robot","robotic","groundrobot","evacuation","evac"],
  ["bridge","crossing","span","chonhar","pontoon","bridging","interdiction","locomotive","rail","railway","dnipro"],
  ["saturation","mass","swarm","overwhelm","saturate","salvo","decoy","cruise","ballistic","hypersonic","glide"],
  ["decapitation","leadership","commander","commanders","managers","finance","depth","targeting"],
  ["autonomous","autonomy","brave1","intercept","interceptor","interceptors"],
  ["siege","besiege","besieged","encircle","blockade","obeid","infrastructure"],
  ["ceasefire","truce","encroachment","creep","baseline","observer","compliance","unifil","peacekeeping","peacekeeper","monitoring","mandate"],
  ["subthreshold","greyzone","provocation","incursion","threshold"],
  ["resupply","logistics","sustainment","supply","passability","distribution","transshipment","rear","transport"],
  ["engineer","engineers","sapper","repair","breach","obstacle","maintenance","spares","oil","lubricant","generator","generators"],
  ["forceprotection","survivability","protection","cover","hardening","recoverability","continuity"],
  ["ammunition","ammo","munition","munitions","shell","shells","round","rounds","magazine","stockpile","reload"],
  ["airdefence","airdefense","sam","interceptor","interception","shorad","gbad","patriot","pantsir","radar","desna","kongsberg"],
  ["artillery","arty","howitzer","fires","gun","guns","himars","counterbattery","barrage","mlrs"],
  ["casualty","casualties","wounded","medical","medevac","evacuation","evac","treatment","humanitarian","aid"],
  ["tank","tanks","armour","armor","afv","ifv","mbt","mounted"],
  ["command","c2","headquarters","comms","communications","mobile","network","datacentre","datacenter"],
  ["power","grid","electricity","water","fuel","energy","utilities","generator","generators"],
  ["airfield","airfields","runway","aviation","sortie","aircraft"],
  ["transition","withdrawal","handover","successor","liaison"]
];

/* ===================== SENSE & STRIKE PACKAGE (Package 2) ===================== */
const FORMATIONS_S = {};
const _FMK_S = {};

const SERIALS_S = [
  { id:"S-01", kind:"lesson", title:"Satellite-service speed limits recur and constrain fast drones (Ukraine)",
    conflict:"RUS-UKR", theatre:"Russia–Ukraine", verdict:"threat", verdictLabel:"Recurring external constraint", dates:"from ~9 Nov 2026",
    formations:[], multi:false, image:"/img/2026-11/S-01.jpg", imageCredit:"Novinite",
    blocks:[
      {l:"What happened", t:"Reuters reported that a satellite-service speed cap which began in mid-October at about 160 km/h was restored to full speed on 24 October. On 12–13 November Zelensky said restrictions had returned and that the speed limit remained along the front line and in occupied territory, making it impossible to use interceptors against jet Shaheds. A Ukrainian Defence Ministry official said no such restrictions had been recorded in Ukrainian-controlled areas as of 13 November. On 17 November Zelensky said the limit remained in occupied territories and that some strikes got through because interception systems could not reach sufficient speed. The New York Times reported the latest limits took effect on 9 November and were enforced over occupied territory."},
      {l:"So what", t:"A satellite service can become the binding constraint on a drone's speed envelope. Because the restriction reportedly varied by geography and date, assurance must cover where, when and by whom service conditions can be changed."},
      {l:"Evidence & limits", t:"The sources are mainly Ukrainian statements and press accounts; no independent technical data show sortie losses. Zelensky's account of the geographic extent differs from a Defence Ministry official's statement of no restrictions in Ukrainian-controlled areas on 13 November, and responsibility for the restriction is contested. Do not state that all Ukrainian drones depend on this service."},
      {l:"What worked / what remains unproven", t:"Evidenced: service was restored on 24 October and, per later reports, normalised over government-controlled territory by late November. Unproven: the effect on interception rates, mission losses and strike effectiveness."}
    ],
    sources:[
      {u:"https://www.politico.com/news/2026/11/13/starshield-still-operates-with-restrictions-in-ukraine-zelensky-says",n:"Politico — Starshield limits (13 Nov)"},
      {u:"https://www.nytimes.com/2026/11/14/world/europe/ukraine-starshield-zelensky.html",n:"New York Times — Starshield restricted again (14 Nov)"},
      {u:"https://www.cnbc.com/amp/2026/11/18/ukraine-starshield-starlink-musk-spacex.html",n:"CNBC — Starshield curbs over parts of Ukraine (17–18 Nov)"},
      {u:"https://chronicle.lu/category/international-news/64638-zelensky-says-starshield-restrictions-continue-hampering-military-operations-in-ukraine",n:"Reuters via Chronicle.lu — Zelensky on Starshield (13 Nov)"}
    ] },
  { id:"S-02", kind:"lesson", title:"Interceptor supply and system expansion: capacity beyond the platform (Ukraine)",
    conflict:"RUS-UKR", theatre:"Russia–Ukraine", verdict:"mixed", verdictLabel:"Announced, unproven", dates:"24 Nov 2026",
    formations:[], multi:false, image:"/img/2026-11/S-02.jpg", imageCredit:"Defence Blog",
    blocks:[
      {l:"What happened", t:"On 24 November Reuters reported that Norway and Ukraine would expand cooperation on the DESNA anti-drone air-defence system, developed by Kongsberg and a Ukrainian partner; it is already in use and combines Ukrainian-made missiles and launchers with Kongsberg control systems, though the ministry gave no details of the expansion. On 2 December Reuters reported that 60 Patriot interceptors (40 PAC-3 and 20 PAC-2) were awaiting US approval, with Ukraine waiting since August on the PAC-3 sale; that report follows the reporting window."},
      {l:"So what", t:"Defence effectiveness depends on integration, interceptor supply and approvals, not on the existence of a system. The DESNA example shows combined foreign and domestic components; the Patriot example shows approval delay as a constraint."},
      {l:"Evidence & limits", t:"No interception-performance data are given for DESNA and the expansion plan is unspecified. The Patriot item is a December report on an August-to-December delay; only the pending status is relevant to the end of November, and the sources do not show how many interceptors Ukraine held."},
      {l:"What worked / what remains unproven", t:"Evidenced: a combined system is reported as already in use and set to expand. Unproven: effectiveness, cost per intercept and ability to scale."}
    ],
    sources:[
      {u:"https://www.reuters.com/world/europe/norway-ukraine-expand-cooperation-anti-drone-system-2026-11-24/",n:"Reuters — Norway–Ukraine DESNA cooperation (24 Nov)"},
      {u:"https://www.newsobserver.com/news/nation-world/world/article318367791.html",n:"Reuters via News & Observer — Patriot interceptors pending (2 Dec)"}
    ] }
];
const SUMMARY_S = {
  "S-01":"A satellite-service speed cap recurred from about 9 November, reportedly varying by geography and date and making interceptors too slow against jet Shaheds in some areas — treat externally controlled service access as a mission dependency to register and rehearse. Accounts of the geographic extent are contested and losses are unquantified.",
  "S-02":"A Norway–Ukraine DESNA expansion was announced and 60 Patriot interceptors reported pending US approval — defence effectiveness depends on integration, supply and approvals, not on a system's existence, so treat announced expansion as an intention, not a capability. No performance data are given."
};
const SIGNAL_S = {
  "S-01":"From the November weekly reporting on air defence — the recurrence of the satellite-service speed cap over the front and occupied territory, and the contested account of its geographic extent.",
  "S-02":"From the November weekly tracking of air-defence supply — the announced Norway–Ukraine DESNA expansion and the Patriot interceptors reported awaiting US approval."
};
const APP_S = {
  "S-01":{ verdict:"A warning, not a model",
    lead:"Treat externally controlled service access as a mission dependency to be registered and rehearsed — a provider decision can cap a platform's speed envelope.",
    div:{ d:"Register external-service dependencies, operating limits, escalation contacts and tested alternatives for each critical drone or sensor function, and do not count shared-backbone products as redundancy.", o:"Capability-assurance and communications staff (proposed)", a:"", t:"A function relies on externally controlled connectivity.", x:"Alternatives raise cost and integration burden, and a different product may share the same backbone.", m:"Functions retained under a simulated service cap; common dependencies identified." },
    bde:{ d:"Name the local officer responsible, the function to test, the evidence to collect and the escalation conditions. A foreign observation is a reason for validation, not proof of an existing local deficiency.", o:"", a:"", t:"", x:"", m:"" } },
  "S-02":{ verdict:"For validation",
    lead:"Treat an announced expansion as an intention, not a capability — pair every capability claim with supply, approval status, integration dependency and performance data.",
    div:{ d:"Pair every capability claim with its supply status, approval status, integration dependency and performance evidence before treating it as a fielded capability.", o:"Air-defence planning staff (proposed)", a:"", t:"A new or expanded air-defence system is announced.", x:"A more complete assessment slows decisions and may reveal uncertainty.", m:"Each claim carries supply status, evidence of performance and named dependencies." },
    bde:{ d:"Name the local officer responsible, the function to test, the evidence to collect and the escalation conditions. A foreign observation is a reason for validation, not proof of an existing local deficiency.", o:"", a:"", t:"", x:"", m:"" } }
};
const ICT_S = {
  "S-01":{ fmt:"Command-post exercise · Capability-assurance + comms staff · 2 hrs · dependency map",
    set:"A provider imposes a speed or geographic limit on a fictional network that several platforms rely on.",
    run:["Determine which platforms are affected and what remains authorised.","Identify which alternatives are genuinely independent and which share the same backbone.","Estimate the lost mission output under the cap."],
    dec:"Does the staff register the dependency and avoid counting shared-backbone products as redundancy?",
    twist:"Controller lifts the cap in one region but not another — does the plan track geography and time, not a single on/off state?",
    std:"Affected platforms identified; genuinely independent alternatives separated from shared-backbone ones; lost output estimated." },
  "S-02":{ fmt:"Evidence-discipline drill · Air-defence planning staff · 90 min · three notional announcements",
    set:"Three notional air-defence announcements arrive with differing evidence.",
    run:["Classify each as intention, fielded, or proven.","List what data would change the judgement for each.","Avoid pooling incompatible figures across the three."],
    dec:"Are intention, fielding and proven performance kept separate, each with the evidence that would move it?",
    twist:"Controller adds a headline delivery figure that hides interceptors still pending approval — is the pending status surfaced?",
    std:"Each announcement correctly classified; required evidence named; no incompatible figures pooled." }
};
const LEARN_S = {
  "S-01":{ topic:"External-service dependency", status:"Action now", why:"A satellite-service speed cap recurred and reportedly made interceptors too slow against jet Shaheds in some areas — an externally controlled service can be the binding constraint.", worked:"Service was restored on 24 October and reportedly normalised over government-controlled territory by late November.", next:"Register external-service dependencies, limits, escalation contacts and genuinely independent alternatives, and rehearse a service cap." },
  "S-02":{ topic:"Capacity beyond the platform", status:"For validation", why:"Defence effectiveness depends on integration, interceptor supply and approvals — an announced system or expansion is not yet a capability.", worked:"A combined Norway–Ukraine DESNA system is reported in use and set to expand.", next:"Pair every capability claim with supply, approval status, integration dependency and performance data; treat announcements as intentions." }
};
const PACK_S = {
  kicker:"November 2026 · Sense & Strike", titleLine:"for sense-and-strike formations",
  changed:"Interceptor-drone and air-defence performance in November depended on external factors: the recurrence of a satellite-service speed cap, the supply of Patriot interceptors and the expansion of a Norway–Ukraine system. A provider decision reportedly capped drone speed over the front and occupied territory, making interceptors too slow against jet Shaheds in some areas; a DESNA expansion was announced without performance data; and 60 Patriot interceptors were reported pending US approval. For sense-and-strike formations the lesson is that readiness is a chain — service access, supply, approvals and integration — not a platform, and that an announcement is an intention, not a capability.",
  stats:[
    {n:2, k:"Priority observations", s:"For this month"},
    {n:2, k:"Dependency watch", s:"Under adaptation watch"},
    {n:2, k:"For local validation", s:"Next ICT cycle"}
  ],
  commandLens:"Judge air-defence readiness as a chain, not a platform. Register externally controlled service access as a mission dependency and rehearse a cap; and pair every capability claim with supply, approval status, integration dependency and performance evidence before treating it as fielded.",
  divPriorities:[
    "Register external-service dependencies, operating limits, escalation contacts and genuinely independent alternatives for each critical drone or sensor function.",
    "Treat an announced system or expansion as an intention until supply, approval and performance evidence are attached.",
    "Report interception and capability by evidence class — intention, fielded, proven — not by headline deliveries."
  ],
  brigadeBluf:"For deep fires and air defence this month: do not count shared-backbone products as redundancy; rehearse a service cap; and separate what is announced from what is supplied, approved, integrated and proven.",
  implications:[
    {ech:"Division HQ", t:"Treat service access and supply/approval status as mission dependencies, and classify every capability claim by evidence rather than headline."},
    {ech:"Air-defence units", t:"Register external-service limits and alternatives, rehearse a cap, and avoid pooling incompatible capability figures."},
    {ech:"Communications staff", t:"Map which platforms share a service backbone so nominal redundancy is not mistaken for independence."}
  ],
  worked:[
    "Surfacing an external service cap as the binding constraint on a platform's speed envelope.",
    "Describing DESNA as a combined foreign–domestic system already in use.",
    "Keeping Patriot numbers as a pending-approval status, not a fielded capability."
  ],
  failed:[
    "Assuming a low-cost platform works once service is 'restored' when the cap recurs by geography and date.",
    "Counting a shared-backbone product as redundancy for a capped service.",
    "Reading an announced expansion or headline delivery as a fielded, proven capability."
  ],
  testICT:[
    "Impose a provider speed/geographic cap on a fictional network and separate genuinely independent alternatives from shared-backbone ones.",
    "Classify three notional announcements as intention, fielded or proven, naming the evidence that would move each.",
    "Estimate lost mission output under a service cap rather than assume full capability."
  ],
  sopReview:[
    "External-service dependency register with limits, escalation contacts and alternatives.",
    "Capability-claim standard pairing supply, approval, integration and performance.",
    "Evidence-class reporting — intention, fielded, proven."
  ],
  contests:[], priorities:["S-01","S-02"]
};
const PLANNING_S = [
  {b:"Register external-service dependencies", p:"For each critical drone or sensor function, record the externally controlled service it relies on, its operating limits, escalation contacts and tested alternatives — and do not count a shared-backbone product as redundancy."},
  {b:"Rehearse a service cap", p:"Run a command-post exercise in which a provider imposes a speed or geographic limit: determine affected platforms, what remains authorised, which alternatives are genuinely independent and the lost mission output."},
  {b:"Separate intention from capability", p:"Pair every announced system, expansion or delivery with its supply status, approval status, integration dependency and performance evidence; classify each as intention, fielded or proven, and do not pool incompatible figures."}
];
const KEY_JUDGEMENTS_S = [
  "Readiness is a <em>chain</em> — service access, supply, approvals and integration — not a platform.",
  "A recurring external limit can disable the fastest platforms even when service is restored elsewhere.",
  "An announced system or expansion is an <em>intention</em>, not a capability, until supply, approval and performance are shown."
];
const BLUF_S = "In November, interceptor-drone and air-defence performance depended on <b>external factors</b>, not platforms. A satellite-service speed cap recurred over the front and occupied territory, reportedly making interceptors too slow against jet Shaheds in some areas; a Norway–Ukraine <b>DESNA</b> expansion was announced without performance data; and 60 <b>Patriot</b> interceptors were reported pending US approval. Readiness is a <b>chain — service access, supply, approvals and integration</b> — not a platform, and an announcement is an intention, not a capability. Accounts of the restriction's extent are contested; losses are unquantified.";
const SUGGESTIONS_S = ["What changed for sense & strike this month?","Why did the satellite speed cap matter?","How do we judge an air-defence announcement?","What to validate in ICT","Lessons for air defence","Give me the bottom line"];

/* ===================== COMBAT SUPPORT ===================== */
const FORMATIONS_CSS = {};
const _FMK_CSS = {};

const SERIALS_CSS = [
  { id:"CS-01", kind:"lesson", title:"Power, rail and bridge strikes: 3 and 20 November (Ukraine)",
    conflict:"RUS-UKR", theatre:"Russia–Ukraine", verdict:"threat", verdictLabel:"Reported infrastructure disruption", dates:"3 & 20 Nov 2026",
    formations:[], multi:false, image:"/img/2026-11/CS-01.jpg", imageCredit:"Reuters",
    blocks:[
      {l:"What happened", t:"Reuters reported that on 3 November Russia launched 289 drones, 17 ballistic missiles and 59 cruise missiles at energy infrastructure from Odesa to Rivne; DTEK said three of five thermal plants went offline, and railways were hit. On 20 November Zelensky said Russia launched more than 400 drones and over 110 missiles, 27 of them ballistic, at energy, logistics and rail infrastructure; overnight strikes on three Kyiv bridges over the Dnipro were described as the biggest of the war, and Ukrenergo introduced emergency outages in Lviv, Zakarpattia and Ivano-Frankivsk. Russia's Defence Ministry claimed it hit road and rail bridges used to move weapons and equipment; Reuters could not verify this."},
      {l:"So what", t:"Simultaneous pressure on power, rail and river crossings tests whether alternates are truly independent. Strikes on bridges also affect civilian movement and restoration capacity."},
      {l:"Evidence & limits", t:"Civilian outage and damage reports do not measure military throughput. Russian target claims are unverified and do not establish lawful target status. Ukraine's numbers are launches as reported by Ukrainian officials; interception and damage outcomes are not independently audited."},
      {l:"What worked / what remains unproven", t:"Evidenced: strikes spanned several regions and infrastructure classes. Unproven: the duration of disruption and the actual loss of military sustainment."}
    ],
    sources:[
      {u:"https://www.reuters.com/business/energy/russian-strikes-knock-out-power-swathes-ukraine-kyiv-hits-russian-refinery-2026-11-03/",n:"Reuters — Russian strikes knock out power (3 Nov)"},
      {u:"https://chronicle.lu/category/international-news/64795-8-killed-in-ukraine-as-russia-hits-back-after-crimea-bridge-attacks",n:"Reuters via Chronicle.lu — 20 Nov large-scale attack (20 Nov)"},
      {u:"https://www.reuters.com/world/russia-says-it-hits-sea-vessels-energy-transport-facilities-ukraine-2026-11-20/",n:"Reuters — Russian Defence Ministry claims (20 Nov)"}
    ] },
  { id:"CS-02", kind:"lesson", title:"Gaza winter and maintenance-input constraints (Gaza)",
    conflict:"ISR-HMS", theatre:"Israel–Gaza", verdict:"mixed", verdictLabel:"Continuity constraint", dates:"18–26 Nov 2026",
    formations:[], multi:true, image:"/img/2026-11/CS-02.jpg", imageCredit:"Al Jazeera",
    blocks:[
      {l:"What happened", t:"OCHA's 26 November report said at least 600 aid workers have been killed since October 2023, including 13 since the ceasefire announcement; that winter supplies cost over eight times as much procured locally as internationally; that only 35 per cent of minimum winter shelter requirements were funded (per the Norwegian Refugee Council); and that 405 trucks were offloaded at Kerem Shalom from 16 to 23 November, a six per cent weekly decrease. OCHA's 18 November report described early rains flooding thousands of shelters and an airstrike on Nasser Medical Complex that damaged surgical facilities. A secondary summary said 20 of 47 Ministry of Health generators were overdue for maintenance — a figure to confirm in the primary report before external use."},
      {l:"So what", t:"Service continuity in a degraded environment depends on shelter, maintenance inputs, access and funding at once. The generator maintenance backlog illustrates how a dependency can remain hidden until a failure occurs."},
      {l:"Evidence & limits", t:"The humanitarian context differs from military sustainment. The generator figure comes from a secondary source, not the OCHA text retrieved here. Funding gaps and import restrictions are different causes and should not be merged without evidence."},
      {l:"What worked / what remains unproven", t:"Evidenced: relief deliveries continued in reduced volume. Unproven: service availability across hospitals, water and shelter."}
    ],
    sources:[
      {u:"https://www.unocha.org/publications/report/occupied-palestinian-territory/opt-humanitarian-situation-report-26-november-2026",n:"OCHA — oPt humanitarian situation report (26 Nov)"},
      {u:"https://reliefweb.int/report/occupied-palestinian-territory/opt-humanitarian-situation-report-18-november-2026",n:"OCHA via ReliefWeb — oPt humanitarian situation report (18 Nov)"},
      {u:"https://lastpagefirst.substack.com/p/gaza-israel-engine-oil-restrictions",n:"Last Page First (secondary) — generator maintenance figures citing OCHA 26 Nov (3 Dec)"}
    ] }
];
const SUMMARY_CSS = {
  "CS-01":"Multi-wave strikes on 3 and 20 November hit power, rail and three Kyiv bridges over the Dnipro, forcing emergency outages — simultaneous pressure on power, rail and crossings tests whether alternates are truly independent, so test functions against combined outages rather than counting alternate sites. Civilian outage reports do not measure military throughput, and Russian target claims are unverified.",
  "CS-02":"OCHA reporting shows Gaza service continuity turning on shelter, maintenance inputs, access and funding at once — a generator-maintenance backlog shows how a dependency stays hidden until failure — so define the support package by the service delivered, including spares, lubricant, access and funding. The generator figure is secondary and unconfirmed."
};
const SIGNAL_CSS = {
  "CS-01":"From the November weekly reporting on Ukraine's rear — the 3 November multi-wave energy attack and the 20 November strikes on energy, rail and three Kyiv bridges, with emergency outages across western regions.",
  "CS-02":"From the November weekly tracking of Gaza — OCHA's reports of winter flooding, funding and maintenance-input shortages, reduced truck throughput and a strike on the Nasser Medical Complex."
};
const APP_CSS = {
  "CS-01":{ verdict:"A warning, not a model",
    lead:"Test functions against combined outages instead of counting alternate sites — alternates may share the same grid, bridge or repair pool.",
    div:{ d:"Map shared power, rail, road, communications and repair dependencies for essential functions and exercise a combined loss, rather than counting nominally redundant sites.", o:"Formation sustainment, communications and engineer staff (proposed)", a:"", t:"Alternate facilities depend on a common network or crossing.", x:"Independence costs more and may reduce peacetime efficiency.", m:"Output maintained during loss, restoration time and the dependencies that defeated nominal redundancy." },
    bde:{ d:"Name the local officer responsible, the function to test, the evidence to collect and the escalation conditions. A foreign observation is a reason for validation, not proof of an existing local deficiency.", o:"", a:"", t:"", x:"", m:"" } },
  "CS-02":{ verdict:"Use it, with changes",
    lead:"Define the support package by the service delivered — fuel, lubricant, consumables, spares, operators, access and replenishment — not by equipment or fuel stocks alone.",
    div:{ d:"Build a service bill of support listing fuel, lubricant, consumables, spares, operators, access and replenishment lead time for each essential service, measured by output sustained and restored.", o:"Formation sustainment staff and essential-service owners (proposed)", a:"", t:"Readiness is reported mainly through equipment or fuel stocks.", x:"More complete support raises storage and coordination demands.", m:"Service output sustained and restored, not just equipment held." },
    bde:{ d:"Name the local officer responsible, the function to test, the evidence to collect and the escalation conditions. A foreign observation is a reason for validation, not proof of an existing local deficiency.", o:"", a:"", t:"", x:"", m:"" } }
};
const ICT_CSS = {
  "CS-01":{ fmt:"Continuity exercise · Sustainment + comms + engineer staff · 2 hrs · dependency map",
    set:"Primary and alternate sites suffer overlapping power and bridge loss across several regions.",
    run:["Identify priority services, shared dependencies and repair priorities.","Compare recovery with a locally set objective.","State what continues, for how long and on which inputs."],
    dec:"Do the staff find the dependencies that defeat nominal redundancy, and measure recovery against an objective?",
    twist:"Controller drops the repair pool that both the primary and alternate relied on — does a genuinely independent option exist?",
    std:"Priority services and shared dependencies identified; recovery compared to objective; continuity stated with inputs." },
  "CS-02":{ fmt:"Logistics drill · Sustainment staff + essential-service owners · 90 min · service bill of support",
    set:"A notional essential service has fuel but lacks a maintenance input and faces delayed replenishment.",
    run:["Identify the limiting input, not the headline stock.","Estimate endurance from exercise data and allocate support.","Report the output lost, avoiding invented stock thresholds."],
    dec:"Is the limiting input found and the service measured by delivered output rather than equipment held?",
    twist:"Controller delays the replenishment further — does endurance come from data, not an assumed threshold?",
    std:"Limiting input identified; endurance estimated from data; output lost reported without invented thresholds." }
};
const LEARN_CSS = {
  "CS-01":{ topic:"Combined-outage continuity", status:"Action now", why:"Simultaneous strikes on power, rail and Kyiv's Dnipro bridges test whether alternates are truly independent, and affect civilian movement and restoration capacity.", worked:"Reporting showed strikes spanning several regions and infrastructure classes, with emergency outages introduced.", next:"Map shared power, rail, road, communications and repair dependencies and exercise a combined loss, not a count of alternate sites." },
  "CS-02":{ topic:"Service bill of support", status:"Action now", why:"Gaza continuity depends on shelter, maintenance inputs, access and funding at once, and a maintenance backlog can stay hidden until a failure.", worked:"Relief deliveries continued in reduced volume despite winter flooding and funding gaps.", next:"Define the support package by the service delivered — fuel, lubricant, spares, operators, access and replenishment — and measure output, not stocks." }
};
const PACK_CSS = {
  kicker:"November 2026 · CS & CSS", titleLine:"for CS & CSS formations",
  changed:"November strikes on power, rail and bridges and persistent maintenance-input shortages in Gaza support a single lesson: continuity depends on complete networks and inputs, and on recovery, not only on protected assets. The 3 and 20 November attacks hit energy, rail and three Kyiv bridges over the Dnipro simultaneously, testing whether alternates are truly independent; OCHA reporting shows Gaza service continuity turning on shelter, maintenance inputs, access and funding together, with a generator-maintenance backlog illustrating a hidden dependency. For CS & CSS formations the focus is shared dependencies and recovery, and a support package defined by the service delivered rather than equipment held.",
  stats:[
    {n:2, k:"Priority observations", s:"For this month"},
    {n:2, k:"Dependency watch", s:"Under adaptation watch"},
    {n:2, k:"For local validation", s:"Next ICT cycle"}
  ],
  commandLens:"Test functions against combined outages, not counts of alternate sites, and assume alternates may share the same grid, bridge or repair pool. Define a service's support package by what it delivers — fuel, lubricant, spares, operators, access and replenishment — and measure output sustained and restored.",
  divPriorities:[
    "Map shared power, rail, road, communications and repair dependencies for essential functions and exercise a combined loss.",
    "Build a service bill of support for each essential service — fuel, lubricant, consumables, spares, operators, access, replenishment lead time.",
    "Measure readiness as service output sustained and restored, not equipment or fuel stocks held."
  ],
  brigadeBluf:"For combat support this month: find the dependencies that defeat nominal redundancy under a combined outage; and identify each service's limiting input before a failure exposes it.",
  implications:[
    {ech:"Division HQ", t:"Test essential functions against combined power/rail/crossing loss, and define support by service delivered rather than assets held."},
    {ech:"Engineers", t:"Expose shared repair and crossing dependencies, and stock the consumables, lubricants and spares a service actually needs."},
    {ech:"Signals", t:"Map which alternates share a grid, bridge or network so nominal redundancy is not mistaken for independence."}
  ],
  worked:[
    "Reading simultaneous power/rail/bridge strikes as a test of genuine alternate independence.",
    "Treating Gaza continuity as shelter, maintenance inputs, access and funding at once.",
    "Keeping relief/sustainment measured by delivered output under constraint."
  ],
  failed:[
    "Counting alternate sites that share a grid, bridge or repair pool as redundancy.",
    "Reporting readiness through equipment or fuel stocks while a maintenance input is the limiter.",
    "Merging funding gaps and import restrictions as one cause without evidence."
  ],
  testICT:[
    "Exercise overlapping power and bridge loss across primary and alternate sites and find the shared dependency.",
    "Find the limiting input in a service that has fuel but lacks a maintenance input and faces delayed replenishment.",
    "Measure recovery against a locally set objective, not a count of sites."
  ],
  sopReview:[
    "Shared-dependency map and combined-outage exercise for essential functions.",
    "Service bill of support covering consumables, lubricants, spares, operators and access.",
    "Output-based readiness measure — service sustained and restored."
  ],
  contests:[], priorities:["CS-01","CS-02"]
};
const PLANNING_CSS = [
  {b:"Map shared dependencies", p:"For essential functions, map shared power, rail, road, communications and repair dependencies, and exercise a combined loss — nominal redundancy is not redundancy if alternates share the same grid, bridge or repair pool."},
  {b:"Set output and recovery targets", p:"State what continues, for how long and on which inputs under a combined outage, and compare recovery against a locally set objective rather than a count of alternate sites."},
  {b:"Build a service bill of support", p:"For each essential service list fuel, lubricant, consumables, spares, operators, access and replenishment lead time, and measure readiness as service output sustained and restored, not equipment held."},
  {b:"Find the limiting input", p:"Identify the input that limits a service — often a maintenance input, not fuel — and estimate endurance from exercise data, avoiding invented stock thresholds."}
];
const KEY_JUDGEMENTS_CSS = [
  "Continuity depends on complete networks and inputs, and on <em>recovery</em>, not only on protected assets.",
  "Alternates may share the same grid, bridge or repair pool — test functions against a <em>combined outage</em>, not a count of sites.",
  "Readiness is <em>service output sustained and restored</em>, not equipment or fuel stocks held."
];
const BLUF_CSS = "In November, strikes on <b>power, rail and Kyiv's Dnipro bridges</b> (3 and 20 November) and persistent <b>maintenance-input shortages</b> in Gaza support one lesson: continuity depends on complete networks and inputs, and on <b>recovery</b>, not only on protected assets. Simultaneous pressure tests whether alternates are truly independent — they may share a grid, bridge or repair pool — and a hidden maintenance backlog can stop a service that has fuel. Define a support package by the <b>service delivered</b>, and measure output sustained and restored. Civilian outage reports do not measure military throughput; some figures are unverified.";
const SUGGESTIONS_CSS = ["What changed for CS & CSS this month?","How do we test for shared dependencies?","What is a service bill of support?","What to validate in ICT","Lessons for Signals and Engineers","Give me the bottom line"];

/* ===================== EXPEDITIONARY ===================== */
/* No standalone expeditionary serials in the November edition — the deployed-
   mission case sits in the Manoeuvre bundle (M-02). All EXP bundles are empty so
   the MANEXP merge (below) reduces cleanly to the Manoeuvre package. */
const FORMATIONS_EXP = {};
const _FMK_EXP = {};

const SERIALS_EXP = [];
const SUMMARY_EXP = {};
const SIGNAL_EXP = {};
const APP_EXP = {};
const ICT_EXP = {};
const LEARN_EXP = {};
const PACK_EXP = {
  kicker:"November 2026 · Expeditionary", titleLine:"for expeditionary formations",
  changed:"", stats:[], commandLens:"", divPriorities:[], brigadeBluf:"",
  implications:[], worked:[], failed:[], testICT:[], sopReview:[], contests:[], priorities:[]
};
const PLANNING_EXP = [];
const KEY_JUDGEMENTS_EXP = [];
const BLUF_EXP = "";
const SUGGESTIONS_EXP = [];
/* ===================== FRAME — the three command sections =====================
   Each package is reorganised into three analytical buckets:
   · Opportunities  — EXTERNAL enablers/trends/adversary missteps to leverage
                      (if we'd have to build/buy it ourselves it is Cap Dev, not this)
   · Vulnerabilities — INTERNAL risks/gaps these conflicts expose (tactics,
                      technical deficiencies, supply-chain or training gaps)
   · Capability Development — INTERNAL deliberate actions to exploit an opportunity
                      or fix a vulnerability, framed as questions/measures for local
                      validation in keeping with the edition's observational register.
   Each item: {t: headline, d: 1–2 line so-what, id: source serial}. */
const FRAME_M = {
  bluf:"November reporting shows ground logistics shifting to unmanned platforms because vehicle movement near the front is exposed, and shows UNIFIL's end-of-mandate transition as an unresolved expeditionary continuity problem. Ukraine reported a record 31,398 UGV logistics and evacuation missions in October — a scale indicator, not proof the support chain is secure — and the UNIFIL mandate ends 31 December with no agreed plan as of 27 November. Assess unmanned logistics by delivered output and recovery burden, and plan function-level handover before a mandate changes. Neither finding supports a claim that the problem is solved.",
  opportunities:[
    {t:"Treat unmanned logistics as a system", d:"Platform, link, operator, recovery and enemy counter-drone exposure — judge it by delivered output, not a mission count.", id:"M-01"},
    {t:"Define what must continue through a transition", d:"Name what must continue when a deployed mission's mandate or support arrangement changes.", id:"M-02"}
  ],
  vulnerabilities:[
    {t:"Mission counts are not delivery success", d:"UGV mission counts do not show delivery success, loss rates or cargo tonnage.", id:"M-01"},
    {t:"A transition without a named successor", d:"A transition without a named successor risks losing functions such as civilian protection, escorts and mine clearance.", id:"M-02"}
  ],
  capdev:[
    {t:"Measure unmanned logistics by output and recovery", d:"Require delivered load, failure causes, platform losses, operator workload and recovery share before adopting an unmanned-logistics concept.", id:"M-01"},
    {t:"Build a function-by-function handover register", d:"Name successor, resources, access and acceptance check for each essential function, and keep unresolved items visible.", id:"M-02"}
  ]
};
const FRAME_S = {
  bluf:"Interceptor-drone and air-defence performance in November depended on external factors: the recurrence of a satellite-service speed cap, the supply of Patriot interceptors and the expansion of a Norway–Ukraine system. A provider decision reportedly capped drone speed over the front and occupied territory; a DESNA expansion was announced without performance data; and 60 Patriot interceptors were reported pending US approval. The lesson is that readiness is a chain — service access, supply, approvals and integration — not a platform, and an announcement is an intention, not a capability.",
  opportunities:[
    {t:"Include service permissions in capability assurance", d:"Treat externally controlled service access as part of whether a function will work, not an afterthought.", id:"S-01"},
    {t:"Track supply and approval with performance", d:"Hold interceptor supply and approval status alongside any performance figures.", id:"S-02"}
  ],
  vulnerabilities:[
    {t:"A recurring external limit disables fast platforms", d:"A provider cap can disable the fastest platforms even when service is restored elsewhere.", id:"S-01"},
    {t:"Headline deliveries hide pending approvals", d:"A headline delivery figure can hide interceptors still awaiting approval.", id:"S-02"}
  ],
  capdev:[
    {t:"Register external-service dependencies and alternatives", d:"Record limits, escalation contacts and genuinely independent alternatives for each critical drone or sensor function; do not count a shared backbone as redundancy.", id:"S-01"},
    {t:"Classify capability claims by evidence", d:"Pair every claim with supply, approval, integration and performance evidence, and classify it as intention, fielded or proven.", id:"S-02"}
  ]
};
const FRAME_CSS = {
  bluf:"November strikes on power, rail and bridges and persistent maintenance-input shortages in Gaza support a single lesson: continuity depends on complete networks and inputs, and on recovery, not only on protected assets. Simultaneous strikes on energy, rail and three Kyiv bridges over the Dnipro test whether alternates are truly independent; Gaza reporting shows service continuity turning on shelter, maintenance inputs, access and funding together, with a generator-maintenance backlog as a hidden dependency.",
  opportunities:[
    {t:"Test combined network loss across alternates", d:"Exercise combined power, rail and bridge loss to see whether alternates are genuinely independent.", id:"CS-01"},
    {t:"Track service output under winter and maintenance constraints", d:"Measure delivered service during winter and maintenance-input shortages, not stocks held.", id:"CS-02"}
  ],
  vulnerabilities:[
    {t:"Alternates share a grid, bridge or repair pool", d:"Nominal alternates may depend on the same crossing, network or repair capacity and fail together.", id:"CS-01"},
    {t:"Overdue maintenance compounds winter exposure", d:"An overdue-maintenance backlog and winter exposure can compound each other and stay hidden until failure.", id:"CS-02"}
  ],
  capdev:[
    {t:"Map shared dependencies and exercise a combined loss", d:"Map power, rail, road, communications and repair dependencies for essential functions and test them against a simultaneous outage.", id:"CS-01"},
    {t:"Build a service bill of support", d:"List fuel, lubricant, consumables, spares, operators, access and replenishment for each essential service, and measure output sustained and restored.", id:"CS-02"}
  ]
};
const FRAME_EXP = { bluf:"", opportunities:[], vulnerabilities:[], capdev:[] };
/* Merged Manoeuvre & Expeditionary bundle for the combined tab. With no
   standalone expeditionary serials this month the EXP arrays are empty, so the
   FRAME sections and overview arrays reduce to the Manoeuvre package; the lede
   is a concise synthesis and introduces no new claims. Per-serial echelons are
   resolved via SUBPKG_OF, so this bundle's `echelons` is only a fallback. */
const FRAME_MANEXP = {
  bluf:"November reporting shows ground logistics shifting to unmanned platforms because vehicle movement near the front is exposed, and shows UNIFIL's end-of-mandate transition as an unresolved expeditionary continuity problem. Assess unmanned logistics by delivered output and recovery burden, and plan function-level handover before a deployed mission's mandate or support arrangement changes — a rising mission count and a prospective transition plan do not, on their own, show the problem is solved.",
  opportunities: FRAME_M.opportunities.concat(FRAME_EXP.opportunities),
  vulnerabilities: FRAME_M.vulnerabilities.concat(FRAME_EXP.vulnerabilities),
  capdev: FRAME_M.capdev.concat(FRAME_EXP.capdev)
};
const PACK_MANEXP = Object.assign({}, PACK_M, {
  kicker:"November 2026 · Manoeuvre & Expeditionary",
  titleLine:"for manoeuvre & expeditionary formations",
  changed: [PACK_M.changed, PACK_EXP.changed].filter(Boolean).join(" "),
  stats: (PACK_M.stats||[]).map((s,i)=>Object.assign({}, s, {n: s.n + ((PACK_EXP.stats||[])[i]||{n:0}).n})),
  commandLens: [PACK_M.commandLens, PACK_EXP.commandLens].filter(Boolean).join(" "),
  brigadeBluf: [PACK_M.brigadeBluf, PACK_EXP.brigadeBluf].filter(Boolean).join(" "),
  divPriorities: (PACK_M.divPriorities||[]).concat(PACK_EXP.divPriorities||[]),
  implications: (PACK_M.implications||[]).concat(PACK_EXP.implications||[]),
  contests: (PACK_M.contests||[]).concat(PACK_EXP.contests||[]),
  worked: (PACK_M.worked||[]).concat(PACK_EXP.worked||[]),
  failed: (PACK_M.failed||[]).concat(PACK_EXP.failed||[]),
  sopReview: (PACK_M.sopReview||[]).concat(PACK_EXP.sopReview||[]),
  testICT: (PACK_M.testICT||[]).concat(PACK_EXP.testICT||[])
});
const PKG = {
  MANEXP:    { SERIALS:SERIALS_M.concat(SERIALS_EXP), SUMMARY:Object.assign({},SUMMARY_M,SUMMARY_EXP), SIGNAL:Object.assign({},SIGNAL_M,SIGNAL_EXP), APP:Object.assign({},APP_M,APP_EXP), ICT:Object.assign({},ICT_M,ICT_EXP), LEARN:Object.assign({},LEARN_M,LEARN_EXP), PACK:PACK_MANEXP, FRAME:FRAME_MANEXP, PLANNING:PLANNING_M.concat(PLANNING_EXP), KEY_JUDGEMENTS:KEY_JUDGEMENTS_M.concat(KEY_JUDGEMENTS_EXP), FORMATIONS:Object.assign({},FORMATIONS_M,FORMATIONS_EXP), BLUF:[BLUF_TEXT_M,BLUF_EXP].filter(Boolean).join(" "), SUGGESTIONS:[...new Set(SUGGESTIONS_M.concat(SUGGESTIONS_EXP))], FMK:Object.assign({},_FMK_M,_FMK_EXP), echelons:["Division","Brigade"] },
  MANOEUVRE: { SERIALS:SERIALS_M, SUMMARY:SUMMARY_M, SIGNAL:SIGNAL_M, APP:APP_M, ICT:ICT_M, LEARN:LEARN_M, PACK:PACK_M, FRAME:FRAME_M, PLANNING:PLANNING_M, KEY_JUDGEMENTS:KEY_JUDGEMENTS_M, FORMATIONS:FORMATIONS_M, BLUF:BLUF_TEXT_M, SUGGESTIONS:SUGGESTIONS_M, FMK:_FMK_M, echelons:["Division","Brigade"] },
  SENSE:     { SERIALS:SERIALS_S, SUMMARY:SUMMARY_S, SIGNAL:SIGNAL_S, APP:APP_S, ICT:ICT_S, LEARN:LEARN_S, PACK:PACK_S, FRAME:FRAME_S, PLANNING:PLANNING_S, KEY_JUDGEMENTS:KEY_JUDGEMENTS_S, FORMATIONS:FORMATIONS_S, BLUF:BLUF_S, SUGGESTIONS:SUGGESTIONS_S, FMK:_FMK_S, echelons:["Division","Unit"] },
  CSS:       { SERIALS:SERIALS_CSS, SUMMARY:SUMMARY_CSS, SIGNAL:SIGNAL_CSS, APP:APP_CSS, ICT:ICT_CSS, LEARN:LEARN_CSS, PACK:PACK_CSS, FRAME:FRAME_CSS, PLANNING:PLANNING_CSS, KEY_JUDGEMENTS:KEY_JUDGEMENTS_CSS, FORMATIONS:FORMATIONS_CSS, BLUF:BLUF_CSS, SUGGESTIONS:SUGGESTIONS_CSS, FMK:_FMK_CSS, echelons:["Division","Unit"] },
  EXPED:     { SERIALS:SERIALS_EXP, SUMMARY:SUMMARY_EXP, SIGNAL:SIGNAL_EXP, APP:APP_EXP, ICT:ICT_EXP, LEARN:LEARN_EXP, PACK:PACK_EXP, FRAME:FRAME_EXP, PLANNING:PLANNING_EXP, KEY_JUDGEMENTS:KEY_JUDGEMENTS_EXP, FORMATIONS:FORMATIONS_EXP, BLUF:BLUF_EXP, SUGGESTIONS:SUGGESTIONS_EXP, FMK:_FMK_EXP, echelons:["Mission HQ","Section"] }
};
