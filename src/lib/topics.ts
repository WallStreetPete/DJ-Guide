import type { Topic } from "./types";

export const topics: Topic[] = [
  // ============ GEAR & SETUP ============
  {
    slug: "flx4-overview",
    title: "DDJ-FLX4 Hardware Tour",
    category: "gear",
    level: "beginner",
    order: 1,
    summary:
      "Map every control on the Pioneer DDJ-FLX4 — what it does, why it matters, and which controls you will actually use 90% of the time.",
    sections: [
      {
        heading: "Top-down layout",
        body:
          "The FLX4 is a 2-deck controller. The center is the mixer (faders, EQs, filters, crossfader). On either side are the two decks: jog wheel, tempo slider, transport (PLAY/CUE/SYNC), and 8 performance pads with 4 pad modes.",
      },
      {
        heading: "What you will use 90% of the time",
        body:
          "Even on advanced sets, your fingers live on: PLAY/CUE, the jog wheel (for nudges), the upfaders, the EQ knobs (LOW especially), the FILTER knob, and HOT CUE pads. Everything else is sweetener.",
        bullets: [
          "PLAY / CUE — start, stop, set the launch point",
          "Jog wheel — nudge tempo when beats drift, scratch in vinyl mode",
          "Upfaders — bring decks in/out of the mix",
          "EQ LOW (bass) — the #1 EQ for clean transitions",
          "FILTER — instant tension build or drop ducker",
          "HOT CUE pads — jump to drops, hooks, and intros",
        ],
      },
      {
        heading: "Controls you should learn next",
        body:
          "Once the basics feel automatic, level up to: BEAT FX (paddles for ECHO/REVERB out), Smart CFX, Smart Fader, AUTO LOOP (for echo-style outros), QUANTIZE (locks pad triggers to the grid), and the SHIFT modifier for hidden functions.",
      },
    ],
    keyConcepts: ["Mixer section", "Deck section", "Performance pads", "Tempo slider", "Browse encoder"],
    settings: [
      {
        device: "FLX4",
        name: "TEMPO range",
        where: "Hold SHIFT + press TEMPO RANGE",
        recommended: "±8% for beatmatch practice, ±16% for genre bridging",
        why: "Smaller range = finer slider resolution for precise beatmatching.",
      },
      {
        device: "FLX4",
        name: "QUANTIZE",
        where: "Top-left QUANTIZE button (lit when on)",
        recommended: "ON while learning, OFF when scratching",
        why: "Snaps cue/loop triggers to the beat so missed timing still lands musically.",
      },
    ],
    cheatsheet: [
      "Press SHIFT + LOAD to instantly load the same track on the other deck (for doubling)",
      "BACK button on the browse section returns up one folder",
      "Hold SHIFT + jog wheel = fast scan through a track",
    ],
    commonMistakes: [
      "Using SYNC without learning beatmatching — it works until two tracks have shifting grids",
      "Leaving QUANTIZE off as a beginner — your hot cues land off-beat",
      "Forgetting the FLX4 has no booth output — plug monitors via headphone or computer interface",
    ],
    videoQueries: [
      "DDJ-FLX4 full walkthrough every button explained",
      "Pioneer DDJ-FLX4 controller overview what each control does",
    ],
    videoMustMatch: ["flx4", "ddj"],
    videoBoost: ["overview", "walkthrough", "every button", "controls explained", "tour"],
    articleQueries: [
      "DDJ-FLX4 review features overview",
      "Pioneer DDJ-FLX4 beginner guide",
    ],
    drillIds: ["drill-flx4-blindfold-tour"],
  },
  {
    slug: "flx4-jog-wheels",
    title: "Jog Wheels: Nudging, Scratching, Searching",
    category: "gear",
    level: "beginner",
    order: 2,
    summary:
      "The FLX4 jog wheel has three jobs: nudge for beatmatching, scratch in vinyl mode, and seek through a track. Knowing which mode you are in is half the battle.",
    sections: [
      {
        heading: "Vinyl mode vs Slip mode",
        body:
          "Touching the TOP of the platter in vinyl mode acts like putting your hand on a record — the track stops. Touching the SIDE of the wheel only nudges tempo without stopping playback. Vinyl mode is required for scratching and backspin tricks.",
      },
      {
        heading: "Nudging for beatmatch",
        body:
          "When the incoming track is slightly ahead of the beat, brush the SIDE of the wheel BACKWARDS to slow it. Slightly behind? Brush forward. Tiny touches, never a full grab unless you mean to.",
      },
      {
        heading: "Scratch basics",
        body:
          "Engage VINYL mode. Place fingers flat on the platter, push forward then pull back over a hot-cue point. The crossfader cuts the sound in/out — see the scratch primer topic.",
      },
    ],
    keyConcepts: ["Vinyl mode", "Touch sensitivity", "Nudging vs scratching", "Pitch bend"],
    settings: [
      {
        device: "FLX4",
        name: "VINYL mode (Jog mode)",
        where: "SHIFT + JOG wheel center button (or rekordbox preferences > Controller > Deck)",
        recommended: "ON for scratching, OFF for hands-off mixing",
        why: "Touching the top of the platter only stops the track when vinyl mode is ON.",
      },
      {
        device: "Rekordbox",
        name: "Jog wheel sensitivity",
        where: "Preferences > Controller > Deck > Jog wheel",
        recommended: "Default (50%) for most; lower if you over-nudge",
        why: "Controls how aggressively a side-touch changes tempo.",
      },
    ],
    commonMistakes: [
      "Grabbing the top of the wheel mid-mix and accidentally stopping the track",
      "Using huge nudges instead of light brushes — overshooting the beat",
    ],
    videoQueries: [
      "DDJ-FLX4 jog wheel vinyl mode tutorial",
      "DJ controller jog wheel nudge beatmatch technique",
    ],
    videoMustMatch: ["jog wheel", "jog", "platter"],
    videoBoost: ["vinyl mode", "nudge", "pitch bend", "scratch", "flx4"],
    articleQueries: [
      "DJ jog wheel nudging pitch bend technique",
      "vinyl mode jog wheel explained",
    ],
    drillIds: ["drill-nudge-only-beatmatch"],
  },
  {
    slug: "flx4-eq-filter",
    title: "EQs and the Filter Knob",
    category: "gear",
    level: "beginner",
    order: 3,
    summary:
      "Three EQ bands per channel (HI, MID, LOW) plus a sweepable FILTER knob. These four controls do more for transitions than anything else on the deck.",
    sections: [
      {
        heading: "How the EQs are voiced",
        body:
          "FLX4 EQs are 'isolators' — twisting LOW fully counter-clockwise removes the bass entirely (not just attenuates it). That's exactly why bass swaps work on this gear: kill bass on outgoing, raise bass on incoming, and the low end never doubles up.",
      },
      {
        heading: "The Filter knob",
        body:
          "Centered = no filter. Twist LEFT for low-pass (cuts highs, gets darker), RIGHT for high-pass (cuts lows, gets thinner). Use a slow high-pass on the outgoing track during a transition — it 'lifts' the track out of the mix.",
      },
      {
        heading: "Filter as energy tool",
        body:
          "A slow high-pass over 8–16 bars before a drop builds tension; snapping it back to center on the drop releases it. Pair with a reverb tail for an emotional moment.",
      },
    ],
    keyConcepts: ["EQ isolator", "Bass swap", "High-pass filter", "Low-pass filter", "Energy management"],
    cheatsheet: [
      "Outgoing bass off → Incoming bass full = clean bass swap",
      "MID swap is subtle but smooths vocal clashes",
      "Never raise an EQ above 12 o'clock for long — leave headroom",
      "Filter sweep = instant 8 bars of build energy",
    ],
    commonMistakes: [
      "Boosting EQs above 12 o'clock and clipping the master",
      "Using filter on both decks at once — it sounds gimmicky",
    ],
    videoQueries: [
      "DJ EQ bass swap mixing technique tutorial",
      "DJ filter knob high pass low pass how to use",
    ],
    videoMustMatch: ["eq", "filter", "bass swap", "equalizer"],
    videoBoost: ["isolator", "high pass", "low pass", "swap", "transition", "sweep"],
    articleQueries: [
      "DJ EQ mixing bass swap guide",
      "DJ filter transition technique",
    ],
    drillIds: ["drill-eq-swap-30s"],
  },
  {
    slug: "flx4-performance-pads",
    title: "Performance Pads: 4 Modes, 8 Pads",
    category: "gear",
    level: "beginner",
    order: 4,
    summary:
      "Each deck has 8 RGB pads with four modes: HOT CUE, PAD FX, BEAT JUMP, SAMPLER. Knowing what each mode does — and which mode you're in — unlocks half the FLX4's expressiveness.",
    sections: [
      {
        heading: "HOT CUE mode",
        body:
          "Tap an empty pad while a track plays to drop a hot cue at that point. Tap a lit pad to jump back. SHIFT + pad deletes a cue. This is your most-used mode — drops, hooks, intros, outros.",
      },
      {
        heading: "PAD FX mode",
        body:
          "Hold a pad to apply an effect (echo, reverb, roll, etc.) for as long as you hold. Release = effect off. Great for stutters and rolls without engaging the BEAT FX section.",
      },
      {
        heading: "BEAT JUMP mode",
        body:
          "Each pad jumps a fixed number of beats forward or back (1, 2, 4, 8, 16, 32 by default). Lets you 'rewind' to a hook on the fly without recueing.",
      },
      {
        heading: "SAMPLER mode",
        body:
          "Trigger loaded samples (drops, vocal stabs, airhorns) — assign in rekordbox SAMPLER panel. The FLX4 has 16 sample slots across two banks.",
      },
    ],
    keyConcepts: ["Hot cue", "Pad FX", "Beat jump", "Sampler bank"],
    cheatsheet: [
      "Color-code hot cues in rekordbox: red=drop, blue=intro, green=hook",
      "Set hot cues at home BEFORE the gig — performance is execution, not prep",
      "BEAT JUMP 16 backwards = repeat that hook one more time",
    ],
    videoQueries: [
      "DDJ-FLX4 performance pads hot cue pad fx tutorial",
      "FLX4 pad modes beat jump sampler demo",
    ],
    videoMustMatch: ["pad", "hot cue", "beat jump", "sampler"],
    videoBoost: ["flx4", "performance pads", "pad fx", "mode"],
    articleQueries: [
      "rekordbox performance pad modes explained",
      "DJ performance pads hot cue pad fx beat jump guide",
    ],
    drillIds: ["drill-hotcue-skeleton"],
  },
  {
    slug: "flx4-fx-and-smart-cfx",
    title: "BEAT FX, Smart CFX, Smart Fader",
    category: "gear",
    level: "intermediate",
    order: 5,
    summary:
      "FLX4's killer features for beginners are the FX paddles and the 'Smart' assist modes. They let you sound polished while you're still learning manual technique.",
    sections: [
      {
        heading: "BEAT FX paddles",
        body:
          "Two paddles on top of the FLX4 trigger ECHO (left) and REVERB or other selectable FX (right). Push and hold the paddle to apply, release to stop. The echo paddle is the easiest 'echo out' transition — yank the upfader down while holding the paddle.",
      },
      {
        heading: "Smart CFX",
        body:
          "Hold SMART CFX and turn the FX knob — applies tempo-synced filter+FX combos that morph based on knob position. Sounds like a pro multi-effect chain. Great in a pinch when a transition isn't lining up.",
      },
      {
        heading: "Smart Fader",
        body:
          "Hold SMART FADER and slide the crossfader — auto-applies an EQ swap + filter sweep + tempo blend in one motion. Ridiculous for beginners; experienced DJs use it as a fallback or for very busy moments.",
      },
    ],
    keyConcepts: ["FX paddle", "Smart CFX", "Smart Fader", "Wet/dry", "Beat-synced FX"],
    settings: [
      {
        device: "FLX4",
        name: "BEAT FX type",
        where: "BEAT FX SELECT button (cycles types), shown on top display",
        recommended: "Echo for outs, Reverb for ambience, Roll for stutters",
        why: "Each FX serves a different purpose — pick before the moment, not during.",
      },
    ],
    commonMistakes: [
      "Holding FX too long — they become noise, not transitions",
      "Using Smart Fader as a crutch every transition — your skill never grows",
    ],
    videoQueries: [
      "DDJ-FLX4 Smart CFX Smart Fader tutorial demo",
      "DDJ-FLX4 beat fx paddles echo reverb",
    ],
    videoMustMatch: ["smart cfx", "smart fader", "beat fx", "fx paddle"],
    videoBoost: ["flx4", "echo", "reverb", "tutorial"],
    articleQueries: [
      "DDJ-FLX4 Smart CFX Smart Fader explained",
      "Pioneer FLX4 beat fx paddle guide",
    ],
    drillIds: ["drill-echo-out"],
  },
  {
    slug: "flx4-mixer-faders",
    title: "Channel Faders, Crossfader, Trim",
    category: "gear",
    level: "beginner",
    order: 6,
    summary:
      "Three sliders, one trim knob — the difference between a clean mix and a clipping mess.",
    sections: [
      {
        heading: "Trim (channel gain)",
        body:
          "TRIM at the top of each channel sets the input gain. Goal: peak meter sits in the YELLOW (not red) on loudest moments. Set trim BEFORE the track starts playing out, not during.",
      },
      {
        heading: "Channel upfaders",
        body:
          "Linear faders control how loud each deck is in the master. For long blends, you ride two upfaders simultaneously. Upfader curve in rekordbox can be tweaked (linear vs sharp) — keep it linear for smooth fades.",
      },
      {
        heading: "Crossfader",
        body:
          "FLX4 crossfader is fine for blends but not amazing for scratching (no replaceable Innofader). Curve setting in rekordbox: SLOW for blends, FAST for cuts. Many open-format DJs leave the crossfader fully right and only use upfaders.",
      },
    ],
    keyConcepts: ["Gain staging", "Headroom", "Crossfader curve", "Upfader vs crossfader"],
    settings: [
      {
        device: "Rekordbox",
        name: "Crossfader curve",
        where: "Preferences > Controller > Mixer > Crossfader curve",
        recommended: "Slow (smooth) for blends, Fast (sharp) for cuts/scratching",
        why: "A fast curve means the channel is fully audible after a tiny crossfader move — needed for fast cuts.",
      },
      {
        device: "Rekordbox",
        name: "Channel fader curve",
        where: "Preferences > Controller > Mixer > Channel fader curve",
        recommended: "Linear",
        why: "Linear gives even gain across the fader's travel — predictable for long blends.",
      },
    ],
    cheatsheet: [
      "Trim set so loudest peak hits yellow, never red",
      "Master output around 50-70%, leave room to push at the end of the night",
      "If clipping, lower trim FIRST, master second",
    ],
    videoQueries: [
      "DJ gain staging trim setup tutorial no clipping",
      "DJ crossfader curve settings explained",
    ],
    videoMustMatch: ["gain", "trim", "crossfader", "fader curve", "headroom"],
    videoBoost: ["clipping", "curve", "mixing", "setup"],
    articleQueries: [
      "DJ gain staging trim guide",
      "DJ crossfader curve explained",
    ],
  },
  {
    slug: "flx4-headphone-cueing",
    title: "Headphone Cueing & The 4 Listening States",
    category: "gear",
    level: "beginner",
    order: 7,
    summary:
      "Cueing is how you preview the next track without the audience hearing. The HEADPHONE CUE buttons + MIX knob control which signal hits your ears.",
    sections: [
      {
        heading: "The CUE buttons",
        body:
          "Each channel has a HEADPHONE CUE button (often labeled with a headphone icon). Lit = that channel is in your headphones. You can cue both channels simultaneously to compare.",
      },
      {
        heading: "The MIX knob",
        body:
          "Knob fully LEFT = only cued channels in your headphones. Fully RIGHT = only the master mix. Centered = both. Most DJs sit slightly left so they hear what's coming next over what's playing.",
      },
      {
        heading: "Workflow",
        body:
          "1) Load track on the offline deck. 2) Press its CUE button. 3) Find the start, set a cue. 4) Beatmatch in headphones. 5) When ready, bring upfader up — track now plays in master and headphones simultaneously.",
      },
    ],
    keyConcepts: ["Cueing", "PFL", "Headphone mix", "Pre-fader listen"],
    cheatsheet: [
      "Cue both channels at once during a long blend to monitor the master",
      "Closed-back over-ear headphones beat earbuds in loud rooms",
      "Headphone level needs to be louder than you think — clubs are LOUD",
    ],
    videoQueries: [
      "DJ headphone cueing PFL tutorial beginners",
      "DJ headphone mix knob how to use",
    ],
    videoMustMatch: ["headphone", "cue", "monitor"],
    videoBoost: ["pfl", "cueing", "headphones", "beginner"],
    articleQueries: [
      "DJ headphone cueing PFL explained",
      "DJ monitoring beginners guide",
    ],
  },

  // ============ LIBRARY & PREP ============
  {
    slug: "rekordbox-setup",
    title: "Rekordbox: First-Time Setup",
    category: "library",
    level: "beginner",
    order: 1,
    summary:
      "Get rekordbox installed, your FLX4 detected, and audio output routed correctly. Skip this and nothing else works.",
    sections: [
      {
        heading: "Install & activate",
        body:
          "Download rekordbox from pioneerdj.com. The FLX4 unlocks the PERFORMANCE mode for free — you don't need a paid plan to DJ with the controller. Plan tiers (Core/Creative/Professional) only matter for streaming and advanced features.",
      },
      {
        heading: "Switch to PERFORMANCE mode",
        body:
          "Top of the rekordbox window has a mode selector: EXPORT (for prep on USB to standalone gear) and PERFORMANCE (for DJing with a controller). With FLX4 plugged in, PERFORMANCE mode unlocks automatically.",
      },
      {
        heading: "Audio output check",
        body:
          "Preferences > Audio > Output. The FLX4 should be selected as the audio device. Master output goes to the FLX4's MASTER OUT (RCA), and headphones go to the FLX4's headphone jack — not your computer's headphone jack.",
      },
    ],
    keyConcepts: ["Performance vs Export mode", "Audio routing", "Controller detection"],
    settings: [
      {
        device: "Rekordbox",
        name: "Audio device",
        where: "Preferences > Audio > Audio",
        recommended: "DDJ-FLX4 WASAPI (Windows) / Core Audio (Mac)",
        why: "Routes master/headphone signal to the controller's outputs instead of your laptop speakers.",
      },
      {
        device: "Rekordbox",
        name: "Buffer size",
        where: "Preferences > Audio",
        recommended: "256 samples (lower = less latency, higher = more stable)",
        why: "Tradeoff between snappy response and audio dropouts on slower computers.",
      },
    ],
    commonMistakes: [
      "Wrong audio device selected — sound comes out of laptop speakers",
      "Buffer too low on a slow laptop — pops and clicks",
      "Using the consumer rekordbox for iOS/iPad expecting desktop features",
    ],
    videoQueries: [
      "rekordbox DDJ-FLX4 first time setup install tutorial",
      "rekordbox performance mode setup guide",
    ],
    videoMustMatch: ["rekordbox", "setup", "install"],
    videoBoost: ["flx4", "ddj", "performance mode", "first time"],
    articleQueries: [
      "rekordbox DDJ-FLX4 setup guide",
      "rekordbox installation beginner",
    ],
  },
  {
    slug: "importing-and-tagging",
    title: "Importing Tracks & Smart Tagging",
    category: "library",
    level: "beginner",
    order: 2,
    summary:
      "A library that's organized at home is half the gig won. Tag genre, mood, energy, and color — your future self will thank you.",
    sections: [
      {
        heading: "Drag and drop",
        body:
          "Drag MP3, WAV, AIFF, or FLAC files into the COLLECTION view. Rekordbox copies metadata (artist, title, BPM if pre-tagged) and adds them to your library. AAC/M4A from iTunes works too.",
      },
      {
        heading: "Tagging strategy",
        body:
          "Use MY TAG (rekordbox's free-form tag system) to mark mood (Energy 1-5), vibe (chill, hype, vocal, instrumental), set position (opener, peak, closer). Filter by tag in the browser when you need 'a hype hip-hop track at 95 BPM in key 8A'.",
      },
      {
        heading: "Color coding",
        body:
          "Right-click any track in your library → set COLOR. Convention: red = bangers, orange = peak, yellow = mid energy, green = chill, blue = openers/transitions, purple = experimental.",
      },
    ],
    keyConcepts: ["MY TAG", "Color coding", "Metadata", "Smart playlists"],
    cheatsheet: [
      "Smart playlists auto-update from filters (e.g., 'Hip Hop 90-100 BPM, key 8A')",
      "Tag every new track within 24 hours of buying it — backlog is the enemy",
      "Energy 1 = ambient intro, 5 = peak-time hands-up",
    ],
    videoQueries: [
      "rekordbox MY TAG smart playlist tutorial",
      "rekordbox library organization color coding",
    ],
    videoMustMatch: ["rekordbox", "my tag", "tag", "library"],
    videoBoost: ["smart playlist", "organization", "color", "workflow"],
    articleQueries: [
      "rekordbox MY TAG smart playlist guide",
      "DJ library organization best practices",
    ],
  },
  {
    slug: "analyzing-tracks",
    title: "Track Analysis: BPM, Key, Waveform",
    category: "library",
    level: "beginner",
    order: 3,
    summary:
      "Analyzing assigns BPM, detects key, and builds the colored waveform you'll mix from. Always analyze BEFORE the gig, never live.",
    sections: [
      {
        heading: "How to analyze",
        body:
          "Right-click any track or playlist → Analyze Track(s). Rekordbox detects BPM (with confidence), guesses key, and renders the colored waveform. Multi-select an entire crate and analyze overnight.",
      },
      {
        heading: "BPM accuracy",
        body:
          "For most modern dance tracks rekordbox is 99% accurate. For variable-tempo genres (live drums, old hip-hop, trap with halftime, dubstep) you may need to manually fix the grid — see the beatgrid topic.",
      },
      {
        heading: "Color waveform = frequency map",
        body:
          "Blue = bass, green/yellow = mids, red/white = highs/transients. Reading waveforms tells you where the kick lives, where the breakdowns are, and where you can do an EQ swap. Train your eyes.",
      },
    ],
    keyConcepts: ["Beatgrid", "BPM detection", "Frequency-colored waveform", "Key detection"],
    settings: [
      {
        device: "Rekordbox",
        name: "Analysis quality",
        where: "Preferences > Analysis > Track Analysis Setting",
        recommended: "Normal for most, Dynamic for variable-tempo tracks",
        why: "Dynamic mode places multiple grid markers for tempo changes (live drumming, old hip-hop).",
      },
    ],
    commonMistakes: [
      "Analyzing live in front of an audience — it freezes the deck",
      "Trusting auto-detected BPM on old hip-hop tracks (often half-time)",
    ],
    videoQueries: [
      "rekordbox analyze tracks tutorial BPM key detection",
      "rekordbox color waveform explained",
    ],
    videoMustMatch: ["rekordbox", "analy", "waveform", "bpm detection"],
    videoBoost: ["key", "grid", "color", "frequency"],
    articleQueries: [
      "rekordbox track analysis guide",
      "rekordbox waveform color explained",
    ],
  },
  {
    slug: "beatgrid-correction",
    title: "Fixing Beatgrids the Right Way",
    category: "library",
    level: "intermediate",
    order: 4,
    summary:
      "An off-grid track will drift on you mid-mix. Learn to spot a bad grid and correct it in 30 seconds.",
    sections: [
      {
        heading: "How to tell the grid is wrong",
        body:
          "Open GRID EDIT mode. Zoom into the waveform. The white grid lines should hit the center of the kick drum transient on every downbeat. If they drift right or left over the song — bad grid.",
      },
      {
        heading: "Quick fix: tap to reset",
        body:
          "If the FIRST downbeat is in the wrong spot but BPM is right: GRID EDIT > use the < and > buttons to slide the grid left/right until line 1 sits on the first kick. Done.",
      },
      {
        heading: "If BPM is wrong",
        body:
          "Use the /2 and *2 buttons to halve or double the BPM (very common for hip-hop and trap). Or set the BPM manually using the TAP button — tap to the kick for 8 bars.",
      },
      {
        heading: "Variable tempo tracks",
        body:
          "Old soul, live recordings, indie tracks recorded without a click track. Use DYNAMIC analysis mode and add MEMORY GRID points at each tempo change. Or just don't beatmatch them — cut over a hook.",
      },
    ],
    keyConcepts: ["Grid edit", "Downbeat", "Halftime detection", "Tap tempo", "Dynamic analysis"],
    cheatsheet: [
      "Always check the grid on a brand-new track before playing it live",
      "If the grid drifts only at the END of a song, place a memory cue mid-track",
      "Trust your ears over the grid — if it FEELS off, it is",
    ],
    videoQueries: [
      "rekordbox fix beatgrid edit tutorial",
      "rekordbox dynamic analysis variable tempo hip hop",
    ],
    videoMustMatch: ["beatgrid", "grid edit", "grid"],
    videoBoost: ["rekordbox", "fix", "correct", "dynamic"],
    articleQueries: [
      "rekordbox beatgrid edit fix guide",
      "DJ beatgrid correction hip hop",
    ],
    drillIds: ["drill-grid-correction"],
  },
  {
    slug: "hot-cues-and-loops",
    title: "Hot Cues, Memory Cues, and Loops",
    category: "library",
    level: "beginner",
    order: 5,
    summary:
      "Three types of markers in rekordbox: HOT CUES (pad-triggered jump points), MEMORY CUES (visual reminders), and LOOPS (auto-repeating sections). Use all three.",
    sections: [
      {
        heading: "Hot cues",
        body:
          "Up to 8 per track, mapped to the 8 performance pads. Set them at: track start, drop, hook, breakdown, outro. Color-code consistently across your entire library so the colors mean the same thing every track.",
      },
      {
        heading: "Memory cues",
        body:
          "Visible as flags on the waveform but not assigned to a pad. Use for: warning markers ('FX builds here'), structural notes ('verse 2 starts'), or as backups for hot cues you might overwrite.",
      },
      {
        heading: "Saved loops",
        body:
          "Set a loop in/out and SAVE it to a hot cue slot. Tap the pad later to instantly enter the loop. Great for extending an intro or making a 4-bar hook the new outro.",
      },
    ],
    keyConcepts: ["Hot cue", "Memory cue", "Saved loop", "Cue color"],
    cheatsheet: [
      "Hot cue 1 = always 'first downbeat' — the universal launch point",
      "Hot cue 2 = drop, Hot cue 3 = main hook, Hot cue 4 = outro",
      "Save loops at song endings to extend mix-out time on tracks with abrupt outros",
    ],
    videoQueries: [
      "rekordbox hot cue setup color coding tutorial",
      "rekordbox memory cue vs hot cue explained",
      "rekordbox saved loops how to tutorial",
    ],
    videoMustMatch: ["hot cue", "cue point", "memory cue", "saved loop"],
    videoBoost: ["rekordbox", "color", "ddj", "setup"],
    articleQueries: [
      "rekordbox hot cue memory cue guide",
      "DJ cue point color coding best practices",
    ],
    drillIds: ["drill-hotcue-skeleton"],
  },
  {
    slug: "key-detection-and-camelot",
    title: "Key Detection & The Camelot Wheel",
    category: "library",
    level: "intermediate",
    order: 6,
    summary:
      "Mixing in key (harmonic mixing) makes blends sound emotionally smooth instead of clashing. The Camelot wheel makes it idiot-proof.",
    sections: [
      {
        heading: "What rekordbox detects",
        body:
          "Each track gets a key like '8A' (Camelot notation) or 'Am' (musical notation). Switch between them in Preferences > View > Key format. Camelot is faster to read live.",
      },
      {
        heading: "The 4 'safe moves'",
        body:
          "From key X you can mix safely to: same key (X), neighbor key (X+1 or X-1 on the wheel), and across the wheel (A↔B at the same number = relative major/minor). So 8A → 8A, 8A → 9A, 8A → 7A, or 8A → 8B.",
      },
      {
        heading: "Energy boosts",
        body:
          "Jumping +2 on the wheel (e.g., 8A → 10A) is the 'energy boost' — same root family but feels brighter. Risky live but a known trick for set climbs.",
      },
      {
        heading: "When to ignore key",
        body:
          "If the outgoing track is already mostly drums (the harmonic content is gone), you can mix into anything. Same with a cappellas — match key to the underlying instrumental, not the vocal.",
      },
    ],
    keyConcepts: ["Camelot wheel", "Harmonic mixing", "Relative major/minor", "Energy boost"],
    cheatsheet: [
      "8A = A minor, 8B = C major (and so on around the wheel)",
      "Vocal + instrumental mash-up: match KEY first, BPM second",
      "Pitch shifting in rekordbox (key shift) lets you transpose ±6 semitones",
    ],
    videoQueries: [
      "Camelot wheel harmonic mixing explained DJ",
      "rekordbox key detection mixing in key tutorial",
    ],
    videoMustMatch: ["camelot", "harmonic mixing", "mixing in key", "key detection"],
    videoBoost: ["rekordbox", "wheel", "music theory"],
    articleQueries: [
      "Camelot wheel harmonic mixing guide",
      "DJ mixing in key tutorial",
    ],
  },

  // ============ FUNDAMENTALS ============
  {
    slug: "beatmatching-by-ear",
    title: "Beatmatching By Ear (No SYNC)",
    category: "fundamentals",
    level: "beginner",
    order: 1,
    summary:
      "SYNC is great until it lies to you. Learning to beatmatch by ear means you can play any source on any gear, fix drift mid-mix, and never get caught out by a bad grid.",
    sections: [
      {
        heading: "The two questions",
        body:
          "When tracks are out of sync, ask: 1) Is it a TEMPO problem (one is faster)? 2) Is it a PHASE problem (same tempo but offset)? You fix tempo with the slider; you fix phase by nudging the jog wheel.",
      },
      {
        heading: "The matching loop",
        body:
          "1) Cue track B in headphones. 2) Press PLAY on B in time with track A's downbeat. 3) Listen — does B's kick land BEFORE or AFTER A's kick? 4) Nudge the jog. 5) After phase is locked, listen for drift over 8 bars. Drift = tempo mismatch — adjust slider. 6) Re-nudge. Repeat until rock-steady.",
      },
      {
        heading: "Reading the FLX4 grid display",
        body:
          "Two waveforms stack on screen — when the colored peaks line up vertically, you're matched. Use the eyes to confirm what your ears already heard.",
      },
    ],
    keyConcepts: ["Tempo", "Phase", "Drift", "Pitch slider", "Jog nudge"],
    cheatsheet: [
      "If you hear a 'ka-CHUNK' double-kick — phase is off, nudge to align",
      "If kicks start together and slowly fan apart — tempo is off, adjust slider",
      "Beatmatch within 0.05 BPM accuracy is plenty — tracks won't drift over 32 bars",
    ],
    commonMistakes: [
      "Adjusting the slider when the issue is phase (you'll never catch up)",
      "Big nudges instead of brushes — you overshoot and have to come back",
      "Beatmatching only on the first 4 bars — drift only shows up over 16+ bars",
    ],
    videoQueries: [
      "how to beatmatch by ear no sync tutorial DJ",
      "manual beatmatching technique tempo phase explained",
    ],
    videoMustMatch: ["beatmatch", "beat match", "by ear"],
    videoBoost: ["manual", "no sync", "phase", "tempo", "tutorial"],
    articleQueries: [
      "how to beatmatch by ear tutorial",
      "DJ beatmatching manual technique guide",
    ],
    drillIds: ["drill-30s-beatmatch", "drill-no-display-beatmatch"],
  },
  {
    slug: "phrasing-32-bar",
    title: "Phrasing: The 32-Bar Rule",
    category: "fundamentals",
    level: "beginner",
    order: 2,
    summary:
      "Dance music is built in 8-bar chunks. Mix on the 32-bar boundary and your transitions will feel inevitable. Mix off-phrase and they'll feel weird even if the beats line up.",
    sections: [
      {
        heading: "Why 32 bars",
        body:
          "Most dance and pop tracks are arranged: 32-bar intro → 32-bar verse → 32-bar buildup → 32-bar drop → 32-bar breakdown → repeat. Energy SHIFTS happen on the 32-bar line. Bring a new track in here and the phrase change masks the transition.",
      },
      {
        heading: "Counting bars in your head",
        body:
          "Count '1-2-3-4, 2-2-3-4, 3-2-3-4, ... 8-2-3-4' = 8 bars = one phrase chunk. Four of those = 32 bars. Most DJs count just the FIRST beat of each bar: 'one, two, three, four... five, six, seven, EIGHT' to mark the phrase end.",
      },
      {
        heading: "Spotting phrases on the waveform",
        body:
          "Look for the BIG visual changes — a wall of bass cuts to a thin breakdown, a buildup ramps up to a drop. Those are phrase boundaries. Memory-cue them so you have visual landmarks live.",
      },
    ],
    keyConcepts: ["Phrase", "Bar", "Downbeat", "32-bar arrangement", "Energy boundary"],
    cheatsheet: [
      "Hip hop is often 16-bar phrases (verse-chorus-verse) — adjust your count",
      "Set a memory cue every 32 bars on tracks you mix often",
      "Bring incoming track in EXACTLY at the next 32-bar line — don't rush, don't wait",
    ],
    commonMistakes: [
      "Mixing in mid-phrase — feels jarring even with perfect beatmatch",
      "Counting bars when you should be counting beats (or vice versa)",
    ],
    videoQueries: [
      "DJ phrasing 32 bar rule tutorial",
      "how to count bars phrases DJ mixing",
    ],
    videoMustMatch: ["phrasing", "phrase", "32 bar", "bar counting"],
    videoBoost: ["dj", "structure", "mixing", "arrangement"],
    articleQueries: [
      "DJ phrasing 32 bar rule explained",
      "how to count bars phrases DJ",
    ],
    drillIds: ["drill-phrasing-count"],
  },
  {
    slug: "tempo-and-bpm",
    title: "Tempo & BPM Ranges by Genre",
    category: "fundamentals",
    level: "beginner",
    order: 3,
    summary:
      "Knowing the BPM range of each genre tells you who can mix with whom — and where you need a tempo bridge.",
    sections: [
      {
        heading: "Common BPM ranges",
        body:
          "Hip hop: 70-100 BPM. Trap: 130-150 (often felt as 65-75 halftime). House: 120-128. Tech house: 122-128. Techno: 125-135. Disco/funk: 100-120. Pop: 90-130. Reggaeton: 90-100. Drum & bass: 170-180. Dancehall: 95-110. Latin/afro: 100-120.",
      },
      {
        heading: "The ±6% rule",
        body:
          "Pitching a track more than ±6% noticeably shifts vocals (chipmunk or sluggish). Stay within ±3% if vocals are exposed. Use KEY LOCK (master tempo) to pitch without shifting key — but it adds a slight digital artifact.",
      },
      {
        heading: "Bridging genres",
        body:
          "Hip hop (90 BPM) → House (124 BPM) is a 38% jump — impossible without a bridge. Solutions: 1) play a DOUBLE-time hip hop track (90 BPM felt as 180 BPM) and mix into a half-time house feel. 2) Play a transition track at 100-105 BPM. 3) Cut hard with a hot cue on a sound-effect drop.",
      },
    ],
    keyConcepts: ["BPM range", "Halftime", "Doubletime", "Key lock", "Tempo range"],
    cheatsheet: [
      "Hip hop 90 BPM ↔ Tech house 124 BPM via doubling perception (90×2=180, close to 2x house)",
      "Top-40 pop sits 95-128 BPM — perfect bridge zone for open format",
      "Latin (100-110) bridges hip hop and house naturally",
    ],
    videoQueries: [
      "DJ BPM ranges by genre explained",
      "DJ key lock master tempo halftime explained",
    ],
    videoMustMatch: ["bpm", "tempo", "key lock", "halftime"],
    videoBoost: ["genre", "range", "master tempo"],
    articleQueries: [
      "DJ BPM by genre guide",
      "DJ key lock master tempo explained",
    ],
  },
  {
    slug: "gain-and-headroom",
    title: "Gain Staging & Headroom",
    category: "fundamentals",
    level: "beginner",
    order: 4,
    summary:
      "If your master is clipping, nothing else matters — the speakers compress, the crowd hears mush, the venue gets mad. Gain staging is the unsexy skill that pros never neglect.",
    sections: [
      {
        heading: "The chain",
        body:
          "Track loudness (mastered hot or quiet) → TRIM (channel input gain) → Channel fader → MASTER level → Venue amp. Each stage can clip if pushed too hard.",
      },
      {
        heading: "Match track levels",
        body:
          "Loud commercial tracks need TRIM at 9 o'clock. Quiet old tracks need TRIM at 1 o'clock. Use the channel meter — peak should hit YELLOW on loud parts, never sustained red. Set this BEFORE bringing the track in.",
      },
      {
        heading: "Master output",
        body:
          "Keep MASTER between 50-70% on the FLX4. Leave headroom for the end of the night when you push slightly. If the room is too quiet, ask the venue to turn UP THEIR amp, not your master.",
      },
    ],
    keyConcepts: ["Trim", "Gain staging", "Headroom", "Clipping", "Auto-gain"],
    settings: [
      {
        device: "Rekordbox",
        name: "Auto Gain",
        where: "Preferences > Analysis > Set Auto Gain",
        recommended: "ON, target -8 LUFS or matched to your loudest tracks",
        why: "Normalizes track levels so you don't have to ride the trim every change.",
      },
    ],
    commonMistakes: [
      "Cranking master to compensate for low TRIM — distortion at the amp",
      "Trim above 12 o'clock by default — instant clipping on loud tracks",
    ],
    videoQueries: [
      "DJ gain staging tutorial trim headroom",
      "rekordbox auto gain setup tutorial",
    ],
    videoMustMatch: ["gain staging", "headroom", "trim", "clipping", "auto gain"],
    videoBoost: ["dj", "rekordbox", "loud"],
    articleQueries: [
      "DJ gain staging headroom guide",
      "rekordbox auto gain explained",
    ],
  },
  {
    slug: "eq-bands",
    title: "EQ Bands: How to Move Them",
    category: "fundamentals",
    level: "beginner",
    order: 5,
    summary:
      "LOW = kicks and bass. MID = vocals and snares. HI = hats and air. Knowing what lives in each band is the difference between cleanly swapping tracks and a muddy clash.",
    sections: [
      {
        heading: "What's in each band",
        body:
          "LOW (~20-200 Hz): kick drum, sub-bass, bass guitar. MID (~200-2000 Hz): vocals, snare, guitars, most melody. HI (~2000+ Hz): hi-hats, cymbals, vocal sibilance, 'air'.",
      },
      {
        heading: "The clash priority",
        body:
          "Two clashing kicks (LOW) is the WORST sound. Two clashing vocals (MID) is the second worst. Two clashing hats (HI) is barely noticeable. So: always swap LOWS first, MIDS second, HIS third when blending tracks.",
      },
      {
        heading: "Standard EQ swap motion",
        body:
          "Bring incoming track in with LOW EQ killed (full counter-clockwise). When the phrase changes, turn outgoing LOW off AND incoming LOW up in one motion. Then optionally swap MIDs over the next 4 bars. HIs usually take care of themselves.",
      },
    ],
    keyConcepts: ["Low band", "Mid band", "High band", "Frequency clash", "Bass swap"],
    cheatsheet: [
      "Always KILL incoming LOW before bringing the upfader up",
      "Vocal-on-vocal clash? Drop MID on the older track",
      "Hi clash sounds harsh — pull HI down 1-2 clicks, not all the way",
    ],
    videoQueries: [
      "DJ EQ bands bass swap tutorial explained",
      "DJ EQ mixing frequency ranges low mid high",
    ],
    videoMustMatch: ["eq", "bass swap", "equalizer", "low mid high"],
    videoBoost: ["frequency", "dj", "mixing", "swap"],
    articleQueries: [
      "DJ EQ bass swap technique",
      "DJ EQ frequencies explained",
    ],
    drillIds: ["drill-eq-swap-30s"],
  },

  // ============ TRANSITIONS ============
  {
    slug: "basic-blend-transition",
    title: "The Basic Long Blend",
    category: "transitions",
    level: "beginner",
    order: 1,
    summary:
      "The bread-and-butter transition. Two tracks playing at the same time over 16-32 bars, beatmatched, EQ-swapped at the right moment. Master this before anything else.",
    sections: [
      {
        heading: "Setup",
        body:
          "Outgoing track playing in master. Incoming track cued at its FIRST DOWNBEAT (hot cue 1). Beatmatched in headphones. Incoming LOW EQ killed. Incoming upfader at zero.",
      },
      {
        heading: "Execution",
        body:
          "1) On a 32-bar phrase line of OUTGOING, press PLAY on incoming. 2) Bring incoming upfader up to ~75%. Both tracks playing. 3) Listen — beats locked? Adjust nudge if drift. 4) After 16 bars, swap LOW EQ (kill outgoing low, raise incoming low). 5) After 8 more bars, pull outgoing upfader down. Done.",
      },
    ],
    keyConcepts: ["Long blend", "Bass swap", "Phrase boundary"],
    cheatsheet: [
      "If incoming intro has its own bassline, swap LOWS at the start of the blend (not 16 bars in)",
      "Most pop/hip-hop has 8-bar intros — adapt the timing to the song's structure",
      "Long blends only work with COMPATIBLE tracks (key + tempo close)",
    ],
    videoQueries: [
      "DJ long blend 32 bar transition tutorial",
      "DJ basic blend mixing two tracks together",
    ],
    videoMustMatch: ["blend", "transition", "mixing two tracks"],
    videoBoost: ["long blend", "eq", "32 bar", "beginner"],
    articleQueries: [
      "DJ long blend transition tutorial",
      "DJ basic mixing technique",
    ],
    drillIds: ["drill-long-blend-32"],
  },
  {
    slug: "eq-swap-transition",
    title: "The EQ Swap (Fast Blend, ~8 bars)",
    category: "transitions",
    level: "beginner",
    order: 2,
    summary:
      "Faster than a long blend, slower than a cut. The EQ swap is the workhorse for mid-set energy maintenance.",
    sections: [
      {
        heading: "When to use it",
        body:
          "When two tracks share tempo and key and you don't need a long blend. Or when the outgoing has a clear ending and you want to land cleanly on the next drop.",
      },
      {
        heading: "Execution",
        body:
          "1) Beatmatch incoming, kill its LOW. 2) On the bar before the next phrase, bring incoming upfader up. 3) ON the phrase change downbeat, kill outgoing LOW + raise incoming LOW simultaneously. 4) Within 4-8 bars, pull outgoing upfader down.",
      },
    ],
    keyConcepts: ["Bass swap", "Phrase landing", "Quick blend"],
    cheatsheet: [
      "The bass swap MUST land on a downbeat or it sounds wrong",
      "Practice the two-handed motion: left hand on outgoing LOW, right hand on incoming LOW",
    ],
    videoQueries: [
      "DJ EQ swap transition 8 bar tutorial",
      "DJ bass swap transition technique",
    ],
    videoMustMatch: ["eq swap", "bass swap", "swap transition"],
    videoBoost: ["8 bar", "phrase", "dj", "transition"],
    articleQueries: [
      "DJ EQ swap transition guide",
    ],
    drillIds: ["drill-eq-swap-30s"],
  },
  {
    slug: "echo-out-transition",
    title: "Echo Out (FX Paddle Transition)",
    category: "transitions",
    level: "intermediate",
    order: 3,
    summary:
      "The FLX4's killer 'cheat' transition. Hold the ECHO paddle, yank the upfader down — the outgoing track tails off in a beat-synced echo while the incoming takes over.",
    sections: [
      {
        heading: "Setup",
        body:
          "Set BEAT FX type to ECHO. Set FX beat division to 1/2 or 1/4 beat. FX channel set to the OUTGOING deck.",
      },
      {
        heading: "Execution",
        body:
          "1) Incoming cued, beatmatched, upfader at zero. 2) On a phrase line, press PLAY on incoming AND bring its upfader up. 3) Press and HOLD the ECHO paddle on the outgoing deck. 4) Quickly pull outgoing upfader to zero. 5) Hold the paddle 1-2 more beats letting the echo tail decay. 6) Release.",
      },
    ],
    keyConcepts: ["FX paddle", "Echo", "Beat-synced FX", "Yank fader"],
    cheatsheet: [
      "1/2 beat echo = subtle, 1 beat = dramatic, 1/4 beat = stuttery",
      "Land the cut on a snare hit, not a kick — the echo decay sounds nicer",
    ],
    videoQueries: [
      "DDJ-FLX4 echo out transition tutorial",
      "DJ echo fx paddle transition how to",
    ],
    videoMustMatch: ["echo out", "echo transition", "fx paddle"],
    videoBoost: ["flx4", "ddj", "beat fx"],
    articleQueries: [
      "DJ echo out transition technique",
      "DDJ-FLX4 echo paddle tutorial",
    ],
    drillIds: ["drill-echo-out"],
  },
  {
    slug: "filter-sweep-transition",
    title: "Filter Sweep Transition",
    category: "transitions",
    level: "intermediate",
    order: 4,
    summary:
      "Slowly twist the filter on the outgoing track to thin it out, while the incoming track comes in full. A staple for build-tension moments.",
    sections: [
      {
        heading: "Execution",
        body:
          "1) Incoming track cued, beatmatched, LOW killed, upfader up to ~70%. 2) Over 8-16 bars, slowly twist the OUTGOING filter knob to the right (high-pass) — the bass disappears, the track gets thinner. 3) On the next phrase change, swap LOWS. 4) Pull outgoing upfader. Reset filter to center.",
      },
      {
        heading: "Variations",
        body:
          "Reverse direction: low-pass (twist left) makes the track sound underwater. Combine: filter sweep on outgoing + reverb tail = epic build into the drop.",
      },
    ],
    keyConcepts: ["High-pass filter", "Tension build", "Filter sweep timing"],
    cheatsheet: [
      "Filter sweep speed = phrase length. 8-bar sweep = quick. 16 bars = epic.",
      "Always reset filter to 12 o'clock when done — easy to forget",
    ],
    videoQueries: [
      "DJ filter sweep transition tutorial",
      "DJ high pass filter build tension technique",
    ],
    videoMustMatch: ["filter sweep", "filter transition", "high pass"],
    videoBoost: ["dj", "tension", "build", "transition"],
    articleQueries: [
      "DJ filter sweep transition guide",
    ],
  },
  {
    slug: "loop-roll-transition",
    title: "Loop Roll & Beat Roll Transitions",
    category: "transitions",
    level: "intermediate",
    order: 5,
    summary:
      "Hold a 1/8 or 1/4 beat loop on the outgoing track to create a stutter build, then drop into the incoming. Very open-format / hip-hop friendly.",
    sections: [
      {
        heading: "What's a loop roll",
        body:
          "A momentary loop applied to the playing track without affecting the play position underneath. When you release, the track resumes where it would have been — no skip.",
      },
      {
        heading: "Execution",
        body:
          "1) Incoming cued and beatmatched. 2) Switch outgoing's pad mode to PAD FX (Beat Loop / Beat Roll). 3) Hold a 1/8 or 1/4 beat pad — outgoing starts stuttering. 4) On the next downbeat, bring incoming upfader up + release the loop pad. 5) Pull outgoing upfader.",
      },
    ],
    keyConcepts: ["Beat roll", "Loop roll", "Stutter", "Pad FX"],
    cheatsheet: [
      "1/4 beat roll = trap-style stutter. 1/8 = build. 1/16 = chaos (use sparingly).",
      "Pair a beat roll with a filter sweep for instant 'drop' build energy",
    ],
    videoQueries: [
      "DDJ-FLX4 loop roll beat roll transition tutorial",
      "DJ beat roll stutter technique",
    ],
    videoMustMatch: ["loop roll", "beat roll", "loop transition"],
    videoBoost: ["flx4", "stutter", "pad fx"],
    articleQueries: [
      "DJ beat roll loop roll technique guide",
    ],
  },
  {
    slug: "backspin-transition",
    title: "Backspin & Spinback",
    category: "transitions",
    level: "intermediate",
    order: 6,
    summary:
      "The classic hip-hop / open-format move: yank the platter backwards on the last beat of the outgoing, drop into the incoming on the next downbeat. Showy, fun, easy.",
    sections: [
      {
        heading: "Vinyl mode required",
        body:
          "Engage VINYL mode on the outgoing deck so the platter responds to top-touches.",
      },
      {
        heading: "Execution",
        body:
          "1) Incoming cued at hot cue 1, beatmatched. 2) On the LAST BEAT of outgoing's phrase, slap the platter BACKWARDS firmly. 3) The track spins down with the classic 'wreeoow' sound. 4) On the next downbeat, press PLAY on incoming + bring upfader up + cut outgoing.",
      },
    ],
    keyConcepts: ["Backspin", "Spinback", "Vinyl mode", "Quick cut"],
    cheatsheet: [
      "The harder you slap, the longer the spin",
      "Cut the outgoing fader DURING the spin so the audience doesn't hear the spin in master",
    ],
    videoQueries: [
      "DJ backspin spinback transition tutorial",
      "hip hop DJ backspin technique",
    ],
    videoMustMatch: ["backspin", "spinback", "spin back"],
    videoBoost: ["dj", "transition", "hip hop", "open format"],
    articleQueries: [
      "DJ backspin spinback technique",
    ],
  },
  {
    slug: "bassline-swap",
    title: "The Bassline Swap (Iconic Move)",
    category: "transitions",
    level: "advanced",
    order: 7,
    summary:
      "Swap the BASSLINE of one track with the MELODY/VOCAL of another mid-mix. Sounds impossible until you do it. Stems mode makes it trivial.",
    sections: [
      {
        heading: "The non-stems version (EQ method)",
        body:
          "Pick two tracks where one is mostly drums+bass at this section, the other is mostly vocal+melody. Use the EQ swap to keep only the BASS of track A and only the MIDS+HIGHS of track B. Effectively, you're playing the rhythm of A with the song of B.",
      },
      {
        heading: "The stems version",
        body:
          "FLX4 supports STEMS via rekordbox. Engage STEMS pad mode on both decks. Mute the VOCAL+MELODY stems on track A, mute the DRUM+BASS stems on track B. Now A's drums underpin B's vocal — a true mash-up live.",
      },
    ],
    keyConcepts: ["Stems", "Mash-up", "Frequency separation", "EQ isolation"],
    cheatsheet: [
      "Acapella + instrumental is the safe version — picks two tracks designed to combine",
      "Stems quality is excellent on the FLX4 but check both keys — clashing keys ruins it",
    ],
    videoQueries: [
      "DJ bassline swap mashup live technique tutorial",
      "rekordbox stems bassline swap demo",
    ],
    videoMustMatch: ["bassline swap", "mash up", "mashup", "acapella"],
    videoBoost: ["stems", "rekordbox", "flx4"],
    articleQueries: [
      "DJ bassline swap technique",
      "DJ live mashup guide",
    ],
  },

  // ============ OPEN FORMAT ============
  {
    slug: "open-format-mindset",
    title: "What Is 'Open Format' Anyway?",
    category: "open-format",
    level: "beginner",
    order: 1,
    summary:
      "Open format = playing whatever the room needs, regardless of genre. Wedding DJs, mobile DJs, club residents at general-admission spots all do this. Your job is energy management, not genre purism.",
    sections: [
      {
        heading: "Core principle",
        body:
          "An open-format DJ is a CURATOR for the room. You play hip hop, then top-40, then a Latin banger, then a throwback — whatever lands. Beatmatching matters less than READING the room and EXECUTING fast clean transitions when you change vibes.",
      },
      {
        heading: "Toolkit difference",
        body:
          "Open format leans on: SHORT MIXES (8-16 bars instead of 32+), HOT CUE JUGGLING (jump to the hook fast), CUTS over BLENDS (energy hit on the downbeat), EDITS (custom intros/outros so any track can land cleanly), and SAMPLES (drops, vocal stabs, airhorns).",
      },
    ],
    keyConcepts: ["Open format", "Curation", "Short mix", "Cuts", "Hot cue juggling"],
    cheatsheet: [
      "If the dance floor is full, don't change vibe abruptly — ride the wave",
      "Have a 'rescue track' — a banger everyone knows you can drop in any moment",
    ],
    videoQueries: [
      "open format DJ style explained",
      "what is open format DJing",
    ],
    videoMustMatch: ["open format"],
    videoBoost: ["dj", "wedding", "club", "mobile"],
    articleQueries: [
      "what is open format DJing",
      "open format DJ guide",
    ],
  },
  {
    slug: "genre-bridges",
    title: "Genre Bridges: Hip Hop ↔ Pop ↔ EDM ↔ Latin",
    category: "open-format",
    level: "intermediate",
    order: 2,
    summary:
      "The hardest part of open format is the BRIDGE between two very different sounds. Here's the toolkit: tempo bridges, key matching, edit IDs, and the 'cut on a downbeat' escape hatch.",
    sections: [
      {
        heading: "Hip hop (90 BPM) → House (124 BPM)",
        body:
          "Use a TRAP track at 140 BPM (felt as 70 BPM halftime). Match the hip hop's halftime feel, then have the trap's full BPM lead into the house track at 124-128. Or play a 'bridge edit' — a custom intro with both genres.",
      },
      {
        heading: "Pop → Latin (reggaeton)",
        body:
          "Pop is often 95-105 BPM. Reggaeton is 90-100. The tempo's already close — match key (most reggaeton sits in minor keys), and cut on the dembow drop. Crowd flips.",
      },
      {
        heading: "EDM → Hip hop",
        body:
          "Hardest direction (high to low energy). Use a build-down: filter the EDM track out, kill its bass, drop hip hop on the downbeat with a vocal sample over it. Or use a 'cool down' R&B track in between.",
      },
    ],
    keyConcepts: ["Tempo bridge", "Halftime", "Edit ID", "Acapella layering"],
    cheatsheet: [
      "Build a 'bridge crate' — tracks that work at 100-110 BPM and any key",
      "When in doubt: cut hard on a downbeat with a sample on top",
    ],
    videoQueries: [
      "open format DJ hip hop to house transition tutorial",
      "DJ genre change transition wedding",
    ],
    videoMustMatch: ["genre", "hip hop to", "open format", "bridge"],
    videoBoost: ["dj", "transition", "wedding", "latin", "house"],
    articleQueries: [
      "open format DJ genre transition guide",
      "DJ hip hop to house transition",
    ],
  },
  {
    slug: "set-programming-arc",
    title: "Set Programming: Building an Arc",
    category: "open-format",
    level: "intermediate",
    order: 3,
    summary:
      "A great set tells a story: warm up, climb, peak, plateau, breather, climb again, climax, comedown. Your track selection IS your composition.",
    sections: [
      {
        heading: "Energy levels",
        body:
          "Think 1-10. A good 2-hour open-format set might go: open at 4 (familiar mid-energy), climb to 7 by minute 30, hit 9 around minute 45 (the first peak), drop to 5 (breather), climb again to 10 at minute 90, comedown to 6 in the last 15 minutes.",
      },
      {
        heading: "Watch the floor",
        body:
          "If energy is climbing and the floor is full, RIDE IT — don't keep climbing artificially. The peak isn't a number, it's a moment of mass attention. Then plateau briefly before the next climb.",
      },
    ],
    keyConcepts: ["Set arc", "Energy curve", "Era variety", "Crowd feedback loop"],
    cheatsheet: [
      "Write down your set arc beforehand — even just energy levels by 15-min block",
      "Save 2-3 'guaranteed bangers' for when you need to revive the floor",
    ],
    videoQueries: [
      "DJ set programming build energy arc",
      "DJ how to structure a set warm up peak",
    ],
    videoMustMatch: ["set programming", "set structure", "energy", "build a set"],
    videoBoost: ["dj", "arc", "warm up", "peak"],
    articleQueries: [
      "DJ set programming energy arc guide",
    ],
  },

  // ============ ADVANCED ============
  {
    slug: "stems-mixing",
    title: "Stems Mixing on the FLX4",
    category: "advanced",
    level: "advanced",
    order: 1,
    summary:
      "Stems split a track into VOCAL, MELODY, BASS, DRUMS in real-time. Mute, swap, layer between decks. The single biggest unlock on the FLX4.",
    sections: [
      {
        heading: "How stems work",
        body:
          "Rekordbox uses an AI model to split tracks into 4 stems on import (cached after first analysis). On the FLX4, switch to STEMS pad mode — pads 1-4 mute/unmute the four stems, pads 5-8 control levels.",
      },
      {
        heading: "Classic stem moves",
        body:
          "1) Acapella drop: mute drums+bass+melody, leave only vocal — instant a cappella moment over the other deck. 2) Drum bridge: mute everything but drums on outgoing while incoming comes up. 3) Bassline swap: mute incoming bass, layer over outgoing bass.",
      },
      {
        heading: "Limits",
        body:
          "Stems aren't perfect — vocal stem may have a faint snare. Pop and electronic tracks split cleanly. Older recordings, live tracks, and dense hip hop may split poorly. Always test at home before performing.",
      },
    ],
    keyConcepts: ["Stem isolation", "Acapella", "Mute pad", "Stem level"],
    cheatsheet: [
      "Stems are computed at analysis time — analyze your set the night before",
      "Vocal-only over a fresh instrumental = open format magic",
    ],
    videoQueries: [
      "DDJ-FLX4 stems mixing tutorial",
      "rekordbox stems demo acapella isolation",
    ],
    videoMustMatch: ["stems"],
    videoBoost: ["flx4", "rekordbox", "acapella", "isolate", "vocal"],
    articleQueries: [
      "rekordbox stems mixing guide",
      "DDJ-FLX4 stems feature explained",
    ],
    drillIds: ["drill-stems-acapella"],
  },
  {
    slug: "scratch-primer",
    title: "Scratch Primer: Baby Scratch & Forward",
    category: "advanced",
    level: "advanced",
    order: 2,
    summary:
      "You don't need to be a turntablist to use scratching. Two basic moves — baby scratch and forward — are enough to add flair to transitions and intros.",
    sections: [
      {
        heading: "Setup",
        body:
          "VINYL mode ON. Set a hot cue at a clean transient (a vocal stab, a drum hit, an 'ay!'). Crossfader curve set to FAST in rekordbox preferences.",
      },
      {
        heading: "Baby scratch",
        body:
          "Crossfader open (track audible). Push the platter forward, then pull it back over the cue. Repeat. That's a baby scratch — the simplest scratch move and the foundation of everything else.",
      },
      {
        heading: "Forward (cut on the way back)",
        body:
          "Same motion as baby scratch, but CLOSE the crossfader on the pull-back so only the forward push is audible. Re-trigger the cue between scratches. This is the basis of every cut-style scratch.",
      },
    ],
    keyConcepts: ["Baby scratch", "Forward", "Crossfader cut", "Vinyl mode", "Cue trigger"],
    cheatsheet: [
      "Use a sample with a sharp transient — 'ahhh', 'fresh', a snare stab",
      "Crossfader cut takes practice — start slow, focus on cleanliness over speed",
    ],
    videoQueries: [
      "baby scratch tutorial beginner DJ",
      "DJ forward scratch how to",
    ],
    videoMustMatch: ["baby scratch", "scratch tutorial", "forward scratch"],
    videoBoost: ["dj", "beginner", "crossfader"],
    articleQueries: [
      "baby scratch tutorial guide",
      "DJ scratch techniques beginner",
    ],
    drillIds: ["drill-baby-scratch"],
  },
  {
    slug: "hot-cue-juggling",
    title: "Hot Cue Juggling",
    category: "advanced",
    level: "advanced",
    order: 3,
    summary:
      "Re-arrange a track in real time by tapping hot cues — extend a hook, double a verse, create a custom drop. Open format DJs use this constantly.",
    sections: [
      {
        heading: "Setup",
        body:
          "Set hot cues densely on a track: every 4 or 8 bars at meaningful musical points (verse start, hook start, drop, breakdown). QUANTIZE ON so taps land cleanly on the beat.",
      },
      {
        heading: "Basic juggle: extend a hook",
        body:
          "Hook is 8 bars long. As it ends, tap the 'hook start' hot cue — instant 8 more bars of the hook. Tap again for another 8. Crowd hears the chorus three times in a row.",
      },
    ],
    keyConcepts: ["Hot cue", "Quantize", "Beat jump", "Track rearrangement"],
    cheatsheet: [
      "QUANTIZE ON is non-negotiable for cue juggling",
      "Set cues at the same colors across tracks — muscle memory matters live",
    ],
    videoQueries: [
      "hot cue juggling tutorial DJ",
      "DJ cue point juggling live performance",
    ],
    videoMustMatch: ["cue juggl", "hot cue juggl", "cue point juggl"],
    videoBoost: ["dj", "performance", "live"],
    articleQueries: [
      "DJ hot cue juggling technique",
    ],
  },
  {
    slug: "quick-mix-cutting",
    title: "Quick Mixing & Cutting (Open Format Style)",
    category: "advanced",
    level: "advanced",
    order: 4,
    summary:
      "Sometimes you don't blend — you CUT. Hard switch on the downbeat, often with a vocal sample or sound effect for cover. Energy hit, no overlap.",
    sections: [
      {
        heading: "When to cut",
        body:
          "Wildly different tempos. Wildly different keys. Surprise drops. End of a song that doesn't have an outro. Genre swap moments. Any time a clean blend would take too long.",
      },
      {
        heading: "Execution",
        body:
          "1) Incoming cued at first downbeat, upfader at full, headphone-cued. 2) On the LAST DOWNBEAT of the outgoing phrase, simultaneously: PLAY incoming + drop outgoing's upfader. 3) Optionally fire a sample (airhorn, 'pull up') on the cut to mask the abruptness.",
      },
    ],
    keyConcepts: ["Cut", "Quick mix", "Sample cover", "Downbeat trigger"],
    cheatsheet: [
      "Most pop / hip hop cuts are 4-8 bars of overlap MAX",
      "Don't cut every transition — variety prevents the set from feeling rushed",
    ],
    videoQueries: [
      "open format DJ quick mixing cutting technique",
      "DJ how to cut short mix hip hop",
    ],
    videoMustMatch: ["quick mix", "cutting", "cut mix", "short mix"],
    videoBoost: ["open format", "hip hop", "dj"],
    articleQueries: [
      "DJ quick mixing cutting technique",
    ],
  },
];

export function getTopicBySlug(slug: string) {
  return topics.find((t) => t.slug === slug);
}

export function getTopicsByCategory(categoryId: string) {
  return topics.filter((t) => t.category === categoryId).sort((a, b) => a.order - b.order);
}

export function getAdjacentTopics(slug: string) {
  const sorted = [...topics].sort((a, b) =>
    a.category.localeCompare(b.category) || a.order - b.order
  );
  const idx = sorted.findIndex((t) => t.slug === slug);
  return {
    prev: idx > 0 ? sorted[idx - 1] : undefined,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : undefined,
  };
}
