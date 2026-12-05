// ALL site content lives here.
// Project, profile and writing content comes from https://ashitata.framer.website/ (Ashita's own site).
// The thesis Context stage comes from the Figma case-study screen.
// House style: no em dashes.

export const PROFILE = {
  name: 'Ashita Taneja',
  tagline: 'Designer. Observer. Researcher.',
  intro: 'Exploring everyday systems, designing for people, and building more inclusive futures.',
  aboutTagline: 'Product Designer • IIT Jodhpur M.Des',
  aboutBubble: 'A designer, dreamer, and a perpetual learner.',
  bio: 'I’m the person who notices when you’ve gone quiet on a call, and who remembers the chai order you mentioned once. I walk to think, keep paper keepsakes from everywhere I go, and photograph ordinary streets until they stop looking ordinary. I’m curious about people to a slightly concerning degree, and I’ll always ask the second question.',
  focus: 'Product designer and IIT Jodhpur M.Des student designing financial, AI and accessibility experiences.',
};

export const CONTACT = {
  email: 'taneja.ashita@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ashita-taneja-2000/',
  resume: 'https://drive.google.com/file/d/15o8TLbYtd-hQwR13SwBMO5meUf4GIWBz/view?usp=sharing',
  medium: 'https://medium.com/@taneja.ashita',
  substack: 'https://ashitataneja.substack.com/',
  site: 'https://ashitata.framer.website/',
};

export const NAV = [
  { id: 'work', label: 'Work', icon: 'briefcase', icon2: 'briefcase', route: '#/work' },
  { id: 'archive', label: 'Archive', icon: 'folder', icon2: 'folder', route: '#/archive' },
  { id: 'notes', label: 'Notes', icon: 'notes', icon2: 'notes', route: '#/notes' },
  { id: 'about', label: 'About', icon: 'user', icon2: 'user', route: '#/about' },
  { id: 'contact', label: 'Contact', icon: 'mail', icon2: 'mail', route: '#/contact' },
];

/* ------------------------------------------------------------------
   Projects. Each case study uses the same eight stages so navigation
   feels identical from project to project; only the content changes.
   A stage can hold: lead, stats, points, facts, quote, evidence, img.
   Add `img: 'filename'` (in assets/img, .jpg) to a project or stage
   when photographs are ready; covers fall back to a typographic card.
   ------------------------------------------------------------------ */
export const STAGE_NAMES = ['Context', 'Problem', 'Role', 'Research', 'Insights', 'Decisions', 'Walkthrough', 'Outcome', 'Reflections'];

export const PROJECTS = [
  {
    id: '01', slug: 'clearcase', img: 'proj_clearcase', title: 'ClearCase', short: 'ClearCase',
    category: 'UX Research & Product Design', year: '2026', cover: 'pink', clip: 'pink', tilt: 3,
    description: 'An independent tool that helps advertisers understand, fix and contest AI-driven ad rejections on Meta.',
    meta: [{ icon: 'user', label: 'Role', value: 'Solo Designer' }, { icon: 'calendar', label: 'Duration', value: '5 Months · May to Oct 2026' }],
    stages: [
      { name: 'Context', title: 'A case-building tool for Meta advertisers.',
        lead: 'An independent tool that helps advertisers understand, fix and contest AI-driven ad rejections on Meta; designed from 7 practitioner interviews and 2 rounds of usability testing.',
        facts: [{ icon: 'calendar', label: 'Timeline', value: '5 Months · May to Oct 2026' }, { icon: 'user', label: 'Role', value: 'Solo Designer' }, { icon: 'image', label: 'Platform', value: 'Mobile & Web' }],
        tags: ['UX Research', 'Interaction & Product Design', 'Usability Testing', 'Product Strategy'] },
      { name: 'Problem', title: 'A rejection arrives as a label, not a reason.',
        lead: 'Platforms name the policy category you broke; never the word, image or claim that broke it.',
        stats: [
          { value: '7/7', label: 'Get only a label', text: 'Interviewees who said platforms name the policy category, never the exact trigger.' },
          { value: '3–4h', label: 'Lost per rejection', text: 'A newer marketer spends 3–4 hours on one rejection, vs 30–60 min with experience.' },
          { value: '3x', label: 'Appeals before a human', text: 'Advertisers can file up to three blind appeals before a person looks at the ad.' },
        ] },
      { name: 'Role', title: 'Solo, mentored by a senior product designer.',
        lead: 'Research, interaction and product design. The gap is incentive, not features: explaining a rejection costs the platform compute, consistency and legal exposure, so the advertiser’s advocate has to sit outside the platform.',
        points: [
          { label: 'Five months, solo', text: 'Alongside my M.Des thesis, so I cut scope early and tested with real practitioners, not peers.' },
          { label: 'No live accounts', text: 'Practitioners talked me through real rejections while I reconstructed the screens.' },
          { label: 'Platforms won’t cooperate', text: 'No official API for appeal tickets, so every account change stays a user-approved step.' },
        ] },
      { name: 'Research', title: 'Seven people who live with rejections every day.',
        lead: 'Agency and brand side, India and international markets, Meta and Google specialists, with 5 to 14 years of experience.',
        points: [
          { label: 'Cognitive walkthroughs', text: '“Talk me through your last rejection”: where they looked, what was missing, what they did next.' },
          { label: 'Semi-structured interviews', text: 'Workflows, workarounds, and the moment a rejection turns into an emergency.' },
          { label: 'Public evidence', text: 'Rejection screenshots advertisers shared on Reddit, YouTube and Facebook groups.' },
          { label: 'Synthesis', text: 'Affinity mapping in Figma, a 5-stage journey map and a trust-break analysis, 12 insights merged to 8.' },
        ],
        evidence: 'Ran 7 cognitive walkthroughs and interviews, audited 9 tools, and synthesised a journey map with 5 trust-break moments.' },
      { name: 'Insights', title: 'Four patterns from the interviews.',
        points: [
          { n: '01', label: 'Diagnosis, not a label', text: 'All 7 described the same missing steps: identify the element, highlight it, suggest a replacement.' },
          { n: '02', label: 'Verdicts carry no authority', text: '6 of 7 had seen the same ad pass on resubmission, completely unchanged.' },
          { n: '03', label: 'AI to decode AI', text: 'Three participants already paste rejections into ChatGPT or Gemini to guess the trigger.' },
          { n: '04', label: 'Support depends on spend', text: 'Big budgets get account managers; small advertisers risk disablement with no path back.' },
        ] },
      { name: 'Decisions', title: 'Each decision solved a specific failure.',
        lead: 'Each decision solved a specific failure from research or testing, and each one cost something.',
        points: [
          { label: 'One list. An appeal is a stage.', text: 'Every rejected ad lives in one table, with tabs for Needs action, In review and Resolved. Trade-off: no standalone appeals inbox.' },
          { label: 'Confidence that points to an action', text: 'A confidence chip paired with a recommendation: edit on high confidence, appeal on medium. A 60% call and a 99% call should never look the same.' },
          { label: 'Recovery built on real causes', text: 'Bans mostly come from missing verification, shared logins and no two-factor; not repeat rejections. Recovery became a “why accounts get disabled” checklist.' },
        ],
        evidence: 'Designed two directions, a structured dashboard and an agentic flow, and took the winning model to high fidelity.' },
      { name: 'Walkthrough', title: "From first rejection to recovered account.", galleryBg: 'cream', device: 'desktop', gallery: [{"img": "gal/cc1", "thumb": "gal/cc1_t", "name": "Onboarding", "caption": "Set campaign goals so ClearCase knows what is at stake."}, {"img": "gal/cc2", "thumb": "gal/cc2_t", "name": "Cases, needs action", "caption": "Every rejected ad in one table, sorted by what needs you now."}, {"img": "gal/cc3", "thumb": "gal/cc3_t", "name": "Side panel", "caption": "A disapproved ad, with the likely trigger and how sure ClearCase is."}, {"img": "gal/cc4", "thumb": "gal/cc4_t", "name": "Edit ad", "caption": "A suggested fix, made right on the ad copy."}, {"img": "gal/cc5", "thumb": "gal/cc5_t", "name": "Appeal: diagnosis", "caption": "Step 2 of 5: what broke, and the evidence for it."}, {"img": "gal/cc6", "thumb": "gal/cc6_t", "name": "Appeal: prepare", "caption": "Step 4 of 5: an evidence-backed appeal, ready to send."}, {"img": "gal/cc7", "thumb": "gal/cc7_t", "name": "Account recovery", "caption": "When an account is disabled: the real causes, step by step."}, {"img": "gal/cc8", "thumb": "gal/cc8_t", "name": "Evidence library", "caption": "Screenshots, documents and policy references, kept in one place."}] },
      { name: 'Outcome', title: 'A case-building tool, not another scanner.',
        lead: 'ClearCase names the likely trigger, shows how sure it is, suggests a fix or builds an evidence-backed appeal, and guides account recovery.',
        stats: [
          { value: '3/3', label: 'Rated it clearer', text: 'All 3 round-2 testers rated it clearer than round 1.' },
          { value: '2', label: 'Would use or trial it', text: '2 testers said they would use or trial it.' },
          { value: '25', label: 'Changes logged', text: 'Ran 8 moderated think-aloud sessions over 2 rounds and logged 25 changes from round 2.' },
        ] },
      { name: 'Reflections', title: 'The biggest lessons came from being wrong in front of practitioners.',
        points: [
          { label: 'Experts break your assumptions', text: '“Revenue at risk”, competitor evidence and the causes of bans: testers corrected all three.' },
          { label: 'A method has to earn its place', text: 'The journey map revealed something new; some school habits didn’t, so I dropped them.' },
          { label: 'Honest beats persuasive', text: 'Showing confidence openly made the product less flashy and more trustworthy.' },
          { label: 'What’s next', text: 'Analyse creatives and landing pages, connect to Meta support tickets, and pilot with three brands.' },
        ],
        quote: 'Designing for AI oversight taught me that trust isn’t built by sounding certain. It’s built by showing how sure you are, what happens next, and what to do when it fails.' },
    ],
  },
  {
    id: '02', slug: 'co-bid', img: 'proj_cobid', title: 'Co-Bid', short: 'Co-Bid',
    category: 'Interaction Design', year: '2026', cover: 'hot', clip: 'hot', tilt: -2,
    description: 'A way for freelancers to stay in control while an AI agent negotiates their rates with a client’s agent.',
    meta: [{ icon: 'user', label: 'Role', value: 'Solo Designer' }, { icon: 'calendar', label: 'Duration', value: 'Sep to Oct 2026' }],
    stages: [
      { name: 'Context', title: 'The freelancer keeps the final say.',
        lead: 'Freelancers already use AI to set their prices. Soon an agent on their side will negotiate with the client’s agent. Co-bid is a prototype of that moment: a freelancer’s AI agent negotiates a rate with the client’s agent, and the freelancer keeps the final say.',
        facts: [{ icon: 'calendar', label: 'Timeline', value: 'Sep to Oct 2026' }, { icon: 'user', label: 'Role', value: 'Solo Designer' }, { icon: 'image', label: 'Focus', value: 'Interaction Design' }],
        tags: ['Research', 'Interaction Design', 'Prototype', 'Testing'] },
      { name: 'Problem', title: 'When two AI agents negotiate someone’s income, what should that person see, control and trust?',
        lead: 'Agent-to-agent negotiation already runs in business procurement. The interaction layer for personal stakes does not exist, and a 2026 HAI paper names it as an open problem.',
        stats: [
          { value: '6', label: 'Interviews', text: 'Semi-structured sessions with freelancers about trust, control and agents.' },
          { value: '6', label: 'Trust drivers', text: 'Six people named six different drivers of trust in an agent.' },
          { value: '2', label: 'Decisions reversed', text: 'Undo replaced the countdown, and delegation moved to Send Request.' },
        ] },
      { name: 'Role', title: 'The only designer, end to end.',
        lead: 'Secondary research, interviews, synthesis, interaction design, the prototype, two rounds of usability testing, and the case study.',
        points: [
          { label: 'Time', text: 'A solo project on a fixed timeline. Two testing rounds fit; a third round on the redesigns did not.' },
          { label: 'Team', text: 'Interviewees were freelancers I could reach, so the sample is small and mixed.' },
          { label: 'Business', text: 'No pricing model, no client-side product and no payments. The prototype covers the freelancer’s side only.' },
          { label: 'Technology', text: 'The agent’s replies are scripted, so I tested how people read and control a negotiation, not how well an agent negotiates.' },
        ] },
      { name: 'Research', title: 'Every design principle traces back to something a participant said.',
        lead: 'Two rounds of literature review, six interviews and two rounds of usability testing.',
        points: [
          { label: 'Literature review', text: 'Negotiation theory, levels of autonomy for AI agents, human oversight studies, trust repair and self-advocacy research.' },
          { label: 'Interviews', text: 'Six semi-structured interviews with freelancers in design, dev, craft goods and agency work.' },
          { label: 'Usability round 1', text: 'Three think-aloud sessions on a working prototype. Unclear labels, a missing reject flow and an agent that never defended its ask.' },
          { label: 'Usability round 2', text: 'Three testers plus my own expert review, producing 12 ranked findings.' },
        ],
        evidence: 'Directional, not statistical. The sample is mixed and the sessions were not tightly controlled.' },
      { name: 'Insights', title: 'People want an agent to act for them only while they keep the final say.',
        points: [
          { n: '01', label: 'Final say, always', text: 'All six interviewees added a human checkpoint to full autonomy. Nobody wanted their agent to sign without them.' },
          { n: '02', label: 'Six trust drivers', text: 'Six people named six different things that would make them trust an agent, so one fixed setting cannot fit everyone.' },
          { n: '03', label: 'Two trust archetypes', text: 'For some, trust rises as the agent proves itself. Others hold a hard ceiling that never moves.' },
          { n: '04', label: 'Twelve ranked findings', text: 'Round two surfaced twelve problems, ranked by severity from the agent’s pitch to the deal confirmation.' },
        ],
        evidence: 'Findings grouped into four headline patterns, then turned into six design principles.' },
      { name: 'Decisions', title: 'Two ideas I liked did not survive contact with users.',
        lead: 'Each change cost something, and I wrote the cost down.',
        points: [
          { label: 'Autopilot, not zero-touch', text: 'All six interviewees added a final approval, so even Autopilot ends in a human confirm.' },
          { label: 'One review, then undo', text: 'A long countdown felt stressful in testing. One review step plus a 10-second Undo replaced it.' },
          { label: 'Delegation chosen once', text: 'Delegation now lives on Send Request, so people set how involved the agent is in one place.' },
        ] },
      { name: 'Walkthrough', title: "Set limits, let the agents talk, keep the final say.", galleryBg: 'dark', device: 'desktop', gallery: [{"img": "gal/cb1", "thumb": "gal/cb1_t", "name": "Welcome", "caption": "Your agent negotiates. You confirm every deal."}, {"img": "gal/cb2", "thumb": "gal/cb2_t", "name": "Packages", "caption": "Set up what you sell before anything starts."}, {"img": "gal/cb3", "thumb": "gal/cb3_t", "name": "Board", "caption": "Open requests from clients, in one place."}, {"img": "gal/cb4", "thumb": "gal/cb4_t", "name": "Set limits", "caption": "A floor, a target and a negotiation style."}, {"img": "gal/cb5", "thumb": "gal/cb5_t", "name": "Negotiation", "caption": "Read the agents’ conversation in plain language."}, {"img": "gal/cb6", "thumb": "gal/cb6_t", "name": "Autopilot", "caption": "The agent replies inside your limits; you can step in any time."}, {"img": "gal/cb7", "thumb": "gal/cb7_t", "name": "Review and confirm", "caption": "One review screen before anything is final."}, {"img": "gal/cb8", "thumb": "gal/cb8_t", "name": "Deal confirmed", "caption": "Confirmed, with 10 seconds to undo."}, {"img": "gal/cb9", "thumb": "gal/cb9_t", "name": "Light theme", "caption": "The same board, in the light theme."}] },
      { name: 'Outcome', title: 'A 55-screen high-fidelity prototype.',
        lead: 'Five stages: set your limits, send a request, let the agents negotiate, review, and confirm. Built with a design system in dark and light themes.',
        points: [
          { label: 'Set your limits', text: 'Before anything starts, you set a floor, a target and the style of negotiation. The agent works inside those limits.' },
          { label: 'Read and review', text: 'You read the agents’ conversation in plain language. In Co-Negotiate, you approve each reply before it goes out.' },
          { label: 'Confirm and undo', text: 'One review screen shows what the client pays for and what it means for your hourly rate. After you confirm, you have 10 seconds to undo.' },
        ] },
      { name: 'Reflections', title: 'Research changed the product twice.',
        points: [
          { label: 'Testing found more', text: 'A working prototype surfaced problems that interviews about a concept could not.' },
          { label: 'Quieter sessions', text: 'I explained too much while testing. Next time I would stay quiet and record hint levels.' },
          { label: 'A third round', text: 'The redesigns after round two are untested. I would test them again before calling them better.' },
          { label: 'What’s next', text: 'A mode for clients without an agent, and testing with screen-reader users, linking to my thesis work on accessible financial tools.' },
        ],
        quote: 'People want an agent to act for them only while they keep the final say. Designing for that checkpoint, not around it, is what Co-bid is about.' },
    ],
  },
  {
    id: '03', slug: 'aangan', img: 'proj_aangan', title: 'Aangan', short: 'Aangan',
    category: 'UX Research & Mobile Design', year: '2026', cover: 'yellow', clip: 'yellow', tilt: 2,
    description: 'A family app shaped like an Indian village courtyard, helping people aged 40 to 60 stay close to family who live far away.',
    meta: [{ icon: 'user', label: 'Role', value: 'Solo Researcher & Designer' }, { icon: 'calendar', label: 'Duration', value: '4 Months' }],
    stages: [
      { name: 'Context', title: 'आँगन means courtyard.',
        lead: 'Aangan is a family reconnection app born from IIT Jodhpur research. The courtyard is the place where Indian families once gathered without agenda. Aangan tries to recreate that feeling on a phone screen.',
        facts: [{ icon: 'calendar', label: 'Timeline', value: '4 Months' }, { icon: 'user', label: 'Role', value: 'Solo Researcher & Designer' }, { icon: 'image', label: 'Platform', value: 'Mobile App' }],
        tags: ['UX Research', 'Interaction Design', 'Visual & Motion Design', 'Research Synthesis'] },
      { name: 'Problem', title: 'They talk constantly but rarely connect.',
        lead: '51% of urban Indian families feel emotionally disconnected from each other, despite being on the same WhatsApp group. Good Morning forwards, memes, voice notes, but rarely anything real.',
        stats: [
          { value: '39', label: 'Survey responses', text: 'An online survey on how Indian families stay connected across distance, and where it breaks down.' },
          { value: '5–6', label: 'In-depth interviews', text: 'One-on-one conversations to go deeper into the patterns the survey surfaced.' },
          { value: '2', label: 'Research passes', text: 'Two rounds of academic research, from Dunbar’s decay curves to ambient co-presence.' },
        ] },
      { name: 'Role', title: 'Solo, from survey to approved wireframes.',
        lead: 'No push notifications, no chat, no content feed. These weren’t limitations. They were the product’s core philosophy.',
        points: [
          { label: 'Time', text: 'Four months alongside my M.Des thesis, which forced me to scope tightly and test with smaller groups.' },
          { label: 'Team', text: 'Solo throughout. Feedback came from my thesis supervisor and two informal design reviews.' },
          { label: 'Access', text: 'Families were reached through personal networks: rapport came quickly but introduced selection bias I had to consciously address.' },
          { label: 'Scope', text: 'A research-and-concept project, not a shipped product. Sessions used Figma prototypes on a shared phone.' },
        ] },
      { name: 'Research', title: 'We started by asking how families actually stay in touch.',
        points: [
          { label: 'Survey', text: 'A 39-person online survey on how Indian families stay in touch across distance, and where it quietly breaks down.' },
          { label: 'Semi-structured interviews', text: '5–6 conversations on rituals, friction, and the moments when distance felt sharpest.' },
          { label: 'Contextual observation', text: 'Watched elders navigate WhatsApp, video calls and photo-sharing, noting where they froze, misread intent, or quietly gave up.' },
          { label: 'Synthesis', text: 'Affinity mapping, journey mapping, 3 core insight themes, 8 design principles, and 1 north star: presence over content.' },
        ] },
      { name: 'Insights', title: 'Presence over content.',
        points: [
          { n: '01', label: 'Presence, not content', text: 'Families don’t want to know what someone is doing. They want to know someone is there.' },
          { n: '02', label: 'Elder anxiety around tech', text: 'Every elder we spoke to was terrified of doing the wrong thing, pressing the wrong button, being left on read.' },
          { n: '03', label: 'Shared rituals over messages', text: 'Lighting a diya together. Making chai at the same time. Rituals carry more emotional weight than direct conversation.' },
          { n: '04', label: 'Video calls feel performative', text: '“It feels like a press conference.” Families felt they had to perform togetherness on camera.' },
        ] },
      { name: 'Decisions', title: 'Three calls that shaped Aangan.',
        points: [
          { label: 'No notifications: pull, not push', text: 'You come to Aangan when you want to. Family presence should feel like a warm light in another room, not a knock on your door.' },
          { label: 'The village metaphor', text: 'Chai Bulaana is a group call. Dastaq is a knock on the door. Diya quietly shows who’s around. Bageecha is a garden that grows with the relationship. The metaphor was the interaction model.' },
          { label: 'Chai is a group call, no agenda needed', text: 'Chai at the tapri: you join, see who’s there, stay as long as you want, leave without ceremony.' },
        ] },
      { name: 'Walkthrough', title: "A village courtyard on a phone screen.", galleryBg: 'terra', device: 'phone', gallery: [{"img": "gal/ag1", "thumb": "gal/ag1_t", "name": "Welcome", "caption": "The doors to the courtyard."}, {"img": "gal/ag2", "thumb": "gal/ag2_t", "name": "Relations", "caption": "Who is family, in your own words."}, {"img": "gal/ag3", "thumb": "gal/ag3_t", "name": "Homepage", "caption": "Your family’s village: houses, the mandir and the banyan tree."}, {"img": "gal/ag4", "thumb": "gal/ag4_t", "name": "Mandir courtyard", "caption": "The morning aarti space."}, {"img": "gal/ag5", "thumb": "gal/ag5_t", "name": "Putting the diya", "caption": "Light a lamp; family sees the glow."}, {"img": "gal/ag6", "thumb": "gal/ag6_t", "name": "Homepage with diya", "caption": "A diya left for you shows who is around."}, {"img": "gal/ag7", "thumb": "gal/ag7_t", "name": "Festival day", "caption": "The whole village transforms for festivals."}, {"img": "gal/ag8", "thumb": "gal/ag8_t", "name": "Festival greeting", "caption": "Sending a greeting without a message thread."}] },
      { name: 'Outcome', title: 'A language for togetherness.',
        lead: 'Aangan gives families a language for togetherness that doesn’t require effort or performance. The wireframes have been reviewed and approved by my mentor; usability testing with families is the next step.',
        points: [
          { label: 'Interaction design', text: 'Village metaphor navigation, ambient presence signals, shared ritual spaces and low-friction entry flows.' },
          { label: 'Visual language', text: 'Warm and earthy: terracotta, diya glow and hand-drawn icons, to feel familiar and non-intimidating for older users.' },
        ] },
      { name: 'Reflections', title: 'Elders surprised me most.',
        points: [
          { label: 'Elders want to contribute', text: 'They didn’t want to be passive recipients of family updates. They wanted to light a diya, share a bhajan, start a chai.' },
          { label: 'Constraints become the product', text: 'Removing notifications, chat and content: each removal was a design decision.' },
          { label: 'What’s next', text: 'Pilot with 3–4 families over 4 weeks, build ritual-sharing features, and explore flows for first-time smartphone elders.' },
        ],
        quote: 'Designing for connection taught me that the best interface is one that disappears. Aangan’s biggest UX win wasn’t a feature. It was everything we chose not to build.' },
    ],
  },
  {
    id: '04', slug: 'karnival-bi', img: 'proj_karnival', title: 'Karnival BI', short: 'Karnival BI',
    category: 'Product Design', year: '2025', cover: 'pink', clip: 'pink', tilt: -3,
    description: 'A business intelligence dashboard for Karnival that turns data into decisions.',
    meta: [{ icon: 'user', label: 'Role', value: 'Product Designer, team of 2' }, { icon: 'calendar', label: 'Duration', value: '6+ Months' }],
    stages: [
      { name: 'Context', title: 'Every role sees the data that matters to them.',
        lead: 'Karnival Business Intelligence is an analytics platform that brings reports, dashboards and customer-feedback surveys into one place, from leadership to a store manager.',
        facts: [{ icon: 'calendar', label: 'Timeline', value: '6+ Months' }, { icon: 'users', label: 'Team', value: '2 Designers' }, { icon: 'image', label: 'Product', value: 'BI Dashboard' }],
        tags: ['User Research', 'Interaction Design', 'Usability Testing', 'Prototype & Visual Design'] },
      { name: 'Problem', title: 'Everyone got the same generic report.',
        lead: 'People needed analysts to read Power BI and Tableau data, live dashboards were exported into static PDFs, and frontline teams rarely opened them at all.',
        stats: [
          { value: '4', label: 'Levels served', text: 'Leadership, region, brand and store managers, each with different data needs.' },
          { value: '40%', label: 'Needed support', text: 'Couldn’t generate a report on their own.' },
          { value: '55%', label: 'Preferred files', text: 'Chose Excel (30%) or PDF (25%) over live dashboards.' },
        ] },
      { name: 'Role', title: 'Product Designer in a team of two.',
        lead: 'From research and ideation through three design iterations and two rounds of usability testing. We were replacing tools people already knew, so Karnival BI had to win on relevance and simplicity, not on features.',
        points: [
          { label: 'Time & team', text: '6+ months across seven phases, with two designers working closely with engineering and product teams.' },
          { label: 'Business', text: 'Per-user licences for Power BI and Tableau were too costly at company scale, and views had to follow the hierarchy: organisation, brand, store.' },
          { label: 'Technology', text: 'Analytics, surveys and reporting had to live in one platform with live data; no exports to Excel or PDF.' },
        ] },
      { name: 'Research', title: 'Four parallel tracks.',
        points: [
          { label: 'Stakeholder interviews', text: 'Leadership, brand managers and store managers: what each level needs from data, and how often.' },
          { label: 'Cross-department survey', text: 'How often people open reports, which formats they prefer, and what stops them from using data.' },
          { label: 'Current-state audit', text: 'Existing reports and dashboards: where effort was duplicated and formats were inconsistent.' },
          { label: 'Tool review', text: 'Strengths and limits of Excel, Power BI and Tableau, measured against our organisation’s needs.' },
        ] },
      { name: 'Insights', title: 'One report doesn’t fit every role.',
        points: [
          { n: '01', label: 'Different needs per role', text: 'Leadership wanted trends and forecasts, brand managers wanted campaign drill-downs, store managers wanted daily sales and inventory.' },
          { n: '02', label: 'Too hard to use alone', text: '40% of respondents needed help to generate a report, so analysts became a bottleneck.' },
          { n: '03', label: 'Interactivity got lost', text: 'Live reports were exported to Excel and PDF, which defeated the purpose of dynamic analysis.' },
          { n: '04', label: 'Data lived in silos', text: 'Survey responses, operational metrics and sales sat in separate systems, with no single view.' },
        ] },
      { name: 'Decisions', title: 'From rigid, to open, to a hybrid of both.',
        points: [
          { label: 'Role-based defaults first', text: 'Iteration 1 gave each role a default dashboard. Easy to use (8.5/10), but customisation scored only 6.8/10.' },
          { label: 'Modular, drag-and-drop dashboards', text: 'Iteration 2 raised flexibility to 9.3/10, but ease of use fell to 7.1/10 as novices froze at a blank canvas.' },
          { label: 'Smart defaults + progressive disclosure', text: 'The final hybrid starts on a role-based view and reveals editing only when needed. Trade-off: advanced controls sit one step deeper.' },
        ],
        evidence: 'Ran 2 rounds of testing with 12 participants across roles, scoring ease of use, flexibility, visual appeal and customisation.' },
      { name: 'Walkthrough', title: "From an empty grid to a shared, live report.", galleryBg: 'cream', device: 'desktop', gallery: [{"img": "gal/kb1", "thumb": "gal/kb1_t", "name": "Blank report", "caption": "Every report starts as a section with an empty grid."}, {"img": "gal/kb2", "thumb": "gal/kb2_t", "name": "Add a chart", "caption": "Drop a chart onto the grid and size it in place."}, {"img": "gal/kb3", "thumb": "gal/kb3_t", "name": "Chart settings", "caption": "Pick a visualisation, then connect it to a survey, brand or store as its data source."}, {"img": "gal/kb4", "thumb": "gal/kb4_t", "name": "Live report", "caption": "The finished view: an NPS gauge with the split of responses by business unit."}, {"img": "gal/kb5", "thumb": "gal/kb5_t", "name": "Publish & share", "caption": "Publish and control who can view or edit, without exporting a file."}] },
      { name: 'Outcome', title: 'One platform, a relevant starting point for every role.',
        stats: [
          { value: '9.2', label: 'Ease of use', text: 'Final testing score out of 10 (flexibility scored 9/10).' },
          { value: '85%', label: 'Adoption', text: 'Across departments within three months of launch.' },
          { value: '60%', label: 'Faster to action', text: 'Time from data to action fell by 60%, and support tickets dropped by 40%.' },
        ] },
      { name: 'Reflections', title: 'Users proved us wrong twice.',
        points: [
          { label: 'Design for diverse users', text: 'One size doesn’t fit all; each role needed a different experience inside the same platform.' },
          { label: 'Iteration beats perfection', text: 'Three iterations taught us more than any amount of upfront planning could have.' },
          { label: 'Hide complexity, don’t remove it', text: 'The features that worked best kept their power behind a simple default view.' },
          { label: 'What’s next', text: 'AI-powered forecasts and anomaly alerts, natural-language queries, live data streaming and a wider chart library.' },
        ] },
    ],
  },
  {
    id: '05', slug: 'thesis', img: 'proj_thesis', title: 'M.Des Thesis', short: 'Thesis',
    category: 'Research-led Product Design', year: '2026', cover: 'yellow', clip: 'hot', tilt: -4,
    description: 'My M.Des thesis at IIT Jodhpur: a research-heavy product design project, building a smart product for financial independence with visually impaired entrepreneurs in India.',
    meta: [{ icon: 'user', label: 'Institute', value: 'IIT Jodhpur' }, { icon: 'calendar', label: 'Status', value: 'In progress' }],
    stages: [
      { name: 'Context', title: 'Understanding the problem space and the users.',
        lead: 'Users, especially visually impaired individuals, often rely on informal methods to manage finances, leading to dependence and reduced independence.',
        facts: [
          { icon: 'users', label: 'User Group', value: 'Visually Impaired Entrepreneurs' },
          { icon: 'pin', label: 'Location', value: 'India' },
          { icon: 'search', label: 'Method', value: 'Interviews & Observations' },
        ],
        evidence: 'Interview excerpts from visually impaired users in Delhi.' },
    ],
  },
];

// Photography: every image comes from the supplied designs.
// `caption` is the short description shown under each photo when it is opened. Edit them in your own words.
export const PHOTOS = [
  { id: 'mountains', img: 'ph_mountains', alt: 'Snow-capped mountains under a pink and orange dawn sky', caption: 'Snow peaks catching the first pink light.' },
  { id: 'daffodils', img: 'ph_daffodils', alt: 'Yellow daffodils seen from below against a bright sun and clouds', caption: 'Daffodils looking straight at the sun.' },
  { id: 'meadow', img: 'ph_meadow', alt: 'Open grassland with a lone tree under a cloudy sky', caption: 'Big skies over open grassland.' },
  { id: 'lake', img: 'ph_lake', alt: 'A calm lake with a rock formation and green trees', caption: 'A still lake on a clear afternoon.' },
  { id: 'peak', img: 'ph_peak', alt: 'A misty mountain peak above a green forested valley', caption: 'Mist rolling off a green valley.' },
  { id: 'pines', img: 'ph_pines', alt: 'Tall pine trees reflected in still water', caption: 'Tall pines, doubled in still water.' },
  { id: 'autumn', img: 'ph_autumn', alt: 'A golden autumn tree beside a river', caption: 'Gold leaves by the river.' },
];
export const MEMORY_LABEL = 'Places & Experiences';
export const POSTCARD_PHOTOS = ['mountains', 'daffodils', 'autumn', 'lake', 'pines'];

// Writing: real posts from Ashita's blog (Medium and Substack). `body` holds the opening lines; full text lives at `url`.
export const BLOG_URL = 'https://ashitata.framer.website/blog';
export const ARTICLES = [
  { slug: 'struggle-to-say-i-dont-know', body: ["Somehow, somewhere along the way, we were taught that not knowing is shameful. That makes us look unprepared, unintelligent, or less than. From school days, where every raised hand was rewarded for the right answer, to workplaces where confidence often matters more than truth, we’ve been conditioned to always know and if we don’t, to at least pretend we do.", "And saying “I don’t know” those three simple words can feel terrifying."], title: 'Why We Struggle to Say “I Don’t Know”', subtitle: 'What stops us from admitting we don’t know, and why saying it helps us learn.',
    date: '10 Oct, 2025', read: '6 min read', img: 'sunset', source: 'Substack', url: 'https://ashitataneja.substack.com/p/why-we-struggle-to-say-i-dont-know' },
  { slug: 'the-thing-about-feedback', body: ["Taking feedback doesn’t feel like growth. It feels like being called to the stage without a script, lights blinding, everyone waiting to see if you’ll stumble. Everyone tells you, “Don’t be defensive. Just listen.” Nice advice, but in the messy, human reality of the moment? It feels useless.", "So let’s cut the platitudes and talk about what no one tells you about taking feedback."], title: 'That’s the thing about feedback.', subtitle: 'Why feedback is hard to give and take, and how to make it actually useful.',
    date: '2 Oct, 2025', read: '6 min read', img: 'flowers', source: 'Medium', url: 'https://medium.com/@taneja.ashita/thats-the-thing-about-feedback-e35060680a17' },
  { slug: 'not-an-about-me', body: ["I’m someone who makes lists for ideas, for feelings, for things I’ll never buy, and things I’ll probably overthink.", "I’m a designer. A writer. A feeler. A builder. Sometimes all at once. Sometimes unevenly. But always with intention."], title: 'This is not an “About Me.”', subtitle: 'A more honest look at who I am than a usual bio.',
    date: '18 Jul, 2025', read: '6 min read', img: 'park', source: 'Substack', url: 'https://substack.com/@ashitataneja/note/p-168658355' },
  { slug: 'design-systems-accessibility', body: ["A design system defines the foundations of your product, its visual language, components, and interaction patterns, but if accessibility isn’t built into it, every new feature will need to “relearn” inclusion from scratch.", "The good news? This is fixable. With a little structure, some empathy, and consistent habits, your system can include everyone."], title: 'Design Systems & Accessibility', subtitle: 'How building accessibility into a design system makes every product built on it accessible.',
    img: 'palace', source: 'Medium', url: 'https://medium.com/@taneja.ashita/design-systems-are-products-too-build-accessibility-in-from-the-start-b92eaaa31f8e' },
  { slug: 'nature-as-a-design-mentor', body: ["Nature has been designing for far longer than we realise, and its classroom is all around us.", "It balances disorder with structure, builds its own feedback mechanisms, and prospers through variation rather than perfection. Each leaf, each bend in a river, each ecosystem has something to teach us about resilience, rhythm, and purpose."], title: 'Nature as a Design Mentor', subtitle: 'What nature can teach designers about solving problems.',
    img: 'leaves', source: 'Medium', url: 'https://medium.com/design-bootcamp/nature-as-a-design-mentor-19e05e50ea09' },
  { slug: 'social-commerce-research', body: ["During my stint at Woovly, I had the invaluable opportunity to immerse myself in the world of product design, and the team of two began their journey to revamp the Woovly website entirely.", "The primary objective of the revamp was to elevate the Woovly website to not only showcase a diverse range of genuine beauty products but also foster seamless interactions between users, brands, and influencers."], title: 'UX Research: Social Commerce Platform', subtitle: 'How I researched the ways people discover, trust and buy through social commerce.',
    img: 'college', source: 'Medium', url: 'https://medium.com/@taneja.ashita/ux-case-study-revamping-the-website-and-mobile-app-of-woovly-shop-socially-ed4981970fd1' },
];

// About: scratch tiles. Titles from the design; notes from Ashita's About page.
export const ABOUT_TILES = [
  { id: 'education', title: 'Education', sub: 'Learning, always.', img: 'college', frame: 'pink', note: 'B.Com at SBSC, MA in Psychology at IGNOU, M.Des at IIT Jodhpur.',
    slides: [
      { name: 'SBSC', short: 'B.Com, University of Delhi', art: 'coins', bg: 'yellow', cap: 'B.Com, Shaheed Bhagat Singh College, University of Delhi', years: '2018 to 2021' },
      { name: 'IGNOU', short: 'MA in Psychology', art: 'mind', bg: 'pink', cap: 'MA in Psychology, Indira Gandhi National Open University', years: '2021 to 2023' },
      { name: 'IIT Jodhpur', short: 'Master of Design', art: 'cap', bg: 'cream', cap: 'Master of Design (M.Des)', years: '2025 to 2027' } ] },
  { id: 'me', title: 'About Me', sub: 'A little about me.', img: 'ashita', frame: 'yellow', note: 'I’m curious about people to a slightly concerning degree, and I’ll always ask the second question.' },
  { id: 'do', title: 'Things I Do', sub: 'DIY, crafts and design.', img: 'ab_diy', frame: 'hot', note: 'DIY and craft projects, made by hand.' },
  { id: 'like', title: 'Things I Like', sub: 'Skating, for one.', img: 'ab_skate', frame: 'yellow', note: 'One of the things I love: skating.' },
  { id: 'experience', title: 'Experience', sub: 'My journey so far.', img: 'p08', frame: 'pink', note: 'KPMG India, Sociowash and Karnival, before design school.',
    slides: [
      { name: 'KPMG India', short: 'Audit Analyst', art: 'audit', bg: 'cream', cap: 'Audit Analyst, auditing payments at Pine Labs', years: '2021' },
      { name: 'Sociowash', short: 'Senior Account Executive', art: 'megaphone', bg: 'pink', cap: 'Senior Account Executive, brand campaigns', years: '2022 to 2023' },
      { name: 'Karnival', short: 'Product Manager & Designer', art: 'laptop', bg: 'yellow', cap: 'Product Manager & Designer, analytics and POS', years: '2024 to 2025' } ] },
  { id: 'facts', title: 'Random Facts', sub: 'I complete my 10K every day.', img: 'ab_10k', frame: 'yellow', note: 'A random fact: I complete my 10K every single day.' },
];

// About details (Screen 17).
export const ABOUT_SECTIONS = [
  { id: 'introduction', n: '01', name: 'Introduction' },
  { id: 'education', n: '02', name: 'Education', items: [
    { title: 'M.Des', meta: 'IIT Jodhpur  •  2025 to 2027' },
    { title: 'MA in Psychology', meta: 'IGNOU  •  2021 to 2023' },
    { title: 'B.Com', meta: 'Shaheed Bhagat Singh College, University of Delhi  •  2018 to 2021' } ] },
  { id: 'experience', n: '03', name: 'Experience', items: [
    { title: 'Karnival', meta: 'Product Manager & Designer  •  Jul 2024 to Jul 2025' },
    { title: 'Sociowash', meta: 'Senior Account Executive  •  Jul 2022 to Jun 2023' },
    { title: 'KPMG India', meta: 'Audit Analyst  •  Jun 2021 to Nov 2021' } ] },
  { id: 'practice', n: '04', name: 'Design Practice', text: 'Commerce, audit and psychology, turned into product design. Designing financial, AI and accessibility experiences.' },
  { id: 'skills', n: '05', name: 'Skills and Tools', text: 'UX Research, Interaction Design, Usability Testing, Product Strategy, Prototyping, Visual & Motion Design, Figma.' },
  { id: 'research', n: '06', name: 'Research & Writing', text: 'Notes on feedback, accessibility, design systems and research, on Medium and Substack.', link: { href: 'https://ashitata.framer.website/blog', label: 'Read my writing' } },
  { id: 'beyond', n: '07', name: 'Beyond Work', text: 'Photos of the same Delhi street from different angles, kilometres walked “just to think”, and bills and tickets kept because they “might be useful someday”.' },
];
