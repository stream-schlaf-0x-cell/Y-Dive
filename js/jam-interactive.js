// Ydive Audio — Interactive Bilingual Live Jamming Manual (Studio 2.8.8 / Bedienungsanleitung 2.8.7)

const JAM_COPY = {
  en: {
    eyebrow: 'Studio 2.8.8 · Reference Stage Manual',
    titleHtml: 'Play Ydive <em>live.</em>',
    lede: 'A practical stage manual written around one real rig (APC40 mkII, MPK mini, iPad Safari, and Stereo Line-In) — the same looping, pedalboard, and routing workflow adapts to any class-compliant USB keyboard, controller, or external instrument.',
    schematicLabel: 'Live Rig Signal Architecture',
    schematicTitle: 'From hardware fingers to 8 tracks and shared space',
    nodes: [
      {
        cls: '',
        h: 'Controllers & Line-In',
        p: 'USB: Akai MPK mini + APC40 mkII. Stereo Line-In: DeepMind 6, Digital Piano, Guitar (preamp/Hi-Z), or Kalimba (pickup/mic).',
      },
      {
        cls: 'is-core',
        h: 'Ydive Machine · 8 Tracks',
        p: 'Each track owns a Pedalboard (Instrument and/or Line-In + up to 4 inserts), clip pads, fader, and Spurblende dry/wet control. Controlled live from APC40 + iPad Safari.',
      },
      {
        cls: 'is-fx',
        h: 'Shared MAIN FX & Sum',
        p: 'Track Spurblende splits each channel between direct output and MAIN FX (e.g. Unfurl → Shimmer). Return (+6 dB calibrated) rejoins the direct path at MAIN Out.',
      },
    ],

    // Panel 1: First Loop
    loopKicker: '01 · Getting started',
    loopTitle: 'Your first loop in 60 seconds',
    loopIntro: 'Connect MPK mini and APC40 mkII via USB to the Ydive Machine or its hub. Open your Ydive local address in Safari on the iPad and switch to Stage (Bühne). On an empty stage, pick an instrument under Sound (Klang) or start via Project → ＋ New Stage with InstaJam. Start with low monitoring volume.',
    loopSteps: [
      '<strong>Select a track:</strong> Press the wide track-select button on the APC40. Track 3 (with Atlas loaded) is ideal for your first loop. Verify the MPK target on stage and play a key.',
      '<strong>Arm recording:</strong> Press the small <strong>●</strong> button right next to <strong>S</strong> in the same column. Red means the track is armed for recording.',
      '<strong>Start on a free pad:</strong> Press an empty pad in that column on the APC40 or tap it on the iPad. Wait for <strong>REC</strong>. If another loop is already running, recording begins on the next beat 1.',
      '<strong>Play & close cleanly:</strong> Play your phrase, then press the exact same pad again (or big <strong>Stop</strong> in 2.8.8). When the clock is running, wait for the next beat 1 — your loop now cycles seamlessly.',
      '<strong>Layer the next track:</strong> Press the wide select button on another track, arm <strong>●</strong>, and record your next loop while the first keeps playing.',
    ],
    callout288: '<strong>New in Studio 2.8.8:</strong> Big <strong>Stop</strong> now closes a usable live loop cleanly without restarting playback. To clear a single recorded loop, stop the track with <strong>■</strong>, wait for the bar boundary, press and hold the occupied pad on the iPad for ~0.5 s, and confirm <em>Pad leeren</em> (with instant Undo; your Take stays safe).',

    // Panel 2: Clips & Instruments
    clipsKicker: '02 · Loops, takes & sound design',
    clipsTitle: 'Stop, layer, clear, or sculpt any track',
    clipsActions: [
      { h: 'Stop one track only', p: 'Press CLIP STOP right below that pad column (or tap ■ on the iPad). Other tracks keep playing and the recorded pad stays intact.' },
      { h: 'Record an alternate version', p: 'Stop the running clip on that track. With ● ARM active, press another free pad in the same column and close on that pad. Switch freely between both versions.' },
      { h: 'Clear a single pad (Studio 2.8.8)', p: 'Stop the track with ■, then long-press the occupied pad on the iPad (~0.5 s) → “Pad leeren”. Your board, other pads, and archived Take stay untouched, and Undo is one tap away.' },
      { h: 'Record a long Take', p: 'Arm the desired tracks with ●, press RECORD to start and press RECORD again to finish. Review everything under Takes. (For grid loops, always start on a Pad.)' },
      { h: 'Edit instrument & up to 4 inserts', p: 'Select a track → Klang → tap the plugin → Spielen ↗ opens the full editor with 2×4 MPK knobs right below the preset bar and a 6 s level scope. Add up to 4 inserts via ＋ FX. MPK knobs follow “MPK-Regler →” while APC keeps steering MAIN FX.' },
      { h: 'Example 5-track starter rig', p: 'Track 1 Pulse · Track 2 Bass · Track 3 Atlas · Track 4 Synt · Track 5 free for External Line-In (DeepMind 6 / Piano / Guitar / Kalimba).' },
    ],

    // Panel 3: Interactive APC40 + MPK Map
    hwKicker: '03 · Hardware control',
    hwTitle: 'Interactive APC40 mkII & MPK mini map',
    hwIntro: 'Tap any control block below to see exactly what it controls on Studio 2.8.8 — including the new hardware shortcuts for switching tabs and browsing factory presets without touching the iPad.',
    hwColLeft: 'APC40 Channel Strip',
    hwColRight: 'APC40 Device Control & MPK mini',
    hwDefaultHint: 'Click any hardware block on the left to inspect its live function.',
    hwZones: [
      {
        id: 'select', col: 'left', style: '', name: 'Wide Track Select', sub: 'Above fader', badge: 'MPK TARGET',
        tag: 'APC40 · Channel Strip',
        title: 'Wide Track Select Button',
        body: 'Selects the active musical track. On any playable instrument track, your Akai MPK mini keyboard immediately follows this selection while loops on previous tracks keep running.',
        tip: 'Studio 2.8.8 Shortcut: Hold a track’s wide select button + press DEVICE CONTROL 5 / 6 / 7 / 8 to jump directly to the APC, Klang, FX, or USB tab!',
      },
      {
        id: 'msarm', col: 'left', style: '', name: 'Track # · S · ● Arm', sub: 'Mute / Solo / Record Arm', badge: 'INDEPENDENT',
        tag: 'APC40 · Channel Strip',
        title: 'Mute, Solo & Record Arm (●)',
        body: 'Small track number toggles Mute. S solos the track (S on MAIN clears solo). ● arms the track for recording — crucially, arming does NOT switch which instrument your keyboard is playing.',
        tip: 'Keep ● armed only on the tracks you actively want to record into Pads or Takes.',
      },
      {
        id: 'fader', col: 'left', style: '', name: 'Track Fader & Fader 8', sub: 'Level + Soft Takeover', badge: '8 = MASTER',
        tag: 'APC40 · Mix Console',
        title: 'Channel Faders & Pickup',
        body: 'Sets the track volume. After adjusting a level on the iPad, move the physical fader smoothly across the displayed value until it picks up — preventing sudden volume jumps. Fader 8 and MASTER control the same main level.',
        tip: 'Verify MAIN output headroom first before pushing individual channel faders.',
      },
      {
        id: 'send', col: 'left', style: 'is-amber', name: 'Upper Track Knob', sub: 'Spurblende (Dry ↔ MAIN FX)', badge: 'DRY / WET',
        tag: 'APC40 · Space Send',
        title: 'Spurblende / FX Send & Return',
        body: 'Blends each track smoothly from 0 % direct (its own pedalboard) to 100 % into the shared MAIN FX chain — without disturbing other tracks. Far right above MAIN controls the global MAIN FX Return.',
        tip: 'New sets open with MAIN Return at 100 % and each track at 0 % so you decide per track when space enters.',
      },
      {
        id: 'devknobs', col: 'right', style: 'is-amber', name: '8 Device Control Knobs', sub: 'Dedicated to MAIN FX', badge: 'MAIN FX',
        tag: 'APC40 · Right Bank',
        title: 'Eight MAIN FX Performance Knobs',
        body: 'The APC40 right-hand encoders always stay locked to the shared MAIN FX chain so you can sculpt Unfurl, Shimmer, or Echo live with one hand while playing keys or tweaking track plugins with the MPK mini.',
        tip: 'Use DEVICE ◀ / ▶ to pick which MAIN FX slot you control, BANK ◀ / ▶ for more parameter pages, and DEV. ON/OFF to bypass.',
      },
      {
        id: 'tabs288', col: 'right', style: 'is-mint', name: 'Track Hold + 5 / 6 / 7 / 8', sub: 'Lower DEVICE CONTROL row', badge: 'NEW 2.8.8',
        tag: 'Studio 2.8.8 · APC40 Shortcut',
        title: 'Direct Stage Tab Switching from Hardware',
        body: 'Hold any track’s wide select button on the modular stage and press one of the lower four buttons in DEVICE CONTROL: 5 opens APC, 6 opens Klang, 7 opens FX, and 8 opens USB.',
        tip: 'Releasing the track button restores all regular single-button hardware functions immediately.',
      },
      {
        id: 'presets288', col: 'right', style: 'is-mint', name: 'SHIFT + DEVICE ◀ / ▶', sub: 'Track Plugin Factory Presets', badge: 'NEW 2.8.8',
        tag: 'Studio 2.8.8 · Preset Browsing',
        title: 'Step Through Track Presets Hands-Free',
        body: 'Hold SHIFT and press DEVICE ◀ or ▶ on the APC40 to step backwards and forwards through factory presets of the currently selected track’s plugin. Empty tracks stay empty.',
        tip: 'Save your track board first if you want to keep custom tweaks before browsing factory presets.',
      },
      {
        id: 'mpk', col: 'right', style: '', name: 'MPK mini 2×4 Knobs', sub: 'Mirrors Spielen layout', badge: 'MPK-REGLER',
        tag: 'Akai MPK mini · Performance',
        title: '2×4 Track & Insert Control',
        body: 'In Studio 2.8.8, the Spielen screen always places the 8 knobs in two rows of four directly under the preset picker — matching the physical MPK mini 1:1. MPK knobs follow the selected device (“MPK-Regler →”), so you can tweak an insert effect while still playing keys on the track.',
        tip: 'Check “MPK-Regler →” at the top of Stage or Play to confirm which instrument or insert the 8 knobs are shaping.',
      },
    ],

    // Panel 4: External Instruments
    extKicker: '04 · External audio & Line-In',
    extTitle: 'Connecting DeepMind 6 & external instruments',
    extIntro: 'The Stereo Line-In is a shared stereo input pair. Route it directly onto any music track (e.g. Track 5) to process it with pedalboard FX, Spurblende MAIN FX, and live audio looping. A small external mixer can combine multiple instruments into this pair.',
    gearItems: [
      {
        id: 'deepmind', label: 'DeepMind 6',
        title: 'Behringer DeepMind 6',
        body: 'Connect audio outputs L and R directly to the Ydive Stereo Line-In. USB carries MIDI and clock, but the synthesizer’s sound always travels over the audio cables.',
        meta: 'Cabling: Dual 6.3 mm TS → Stereo Line-In  ·  USB optional for MIDI/Clock',
      },
      {
        id: 'piano', label: 'Digital Piano',
        title: 'Digital Piano (or Acoustic Piano)',
        body: 'Use the Line Outputs. If your piano only has a headphone jack, use a matching stereo adapter cable and start with low piano output volume. An acoustic piano requires a microphone plus preamp.',
        meta: 'Cabling: Stereo Line Out → Line-In  ·  Start low if using Phones Out',
      },
      {
        id: 'guitar', label: 'Electric Guitar',
        title: 'Passive Electric Guitar',
        body: 'Run a passive electric guitar through a high-impedance (Hi-Z) instrument input or preamp with line-level output into the Ydive, then add an amp or FX plugin directly on the target track.',
        meta: 'Cabling: Guitar → Hi-Z Preamp / DI → Line-In  ·  Add FX on Track',
      },
      {
        id: 'kalimba', label: 'Kalimba / Acoustic',
        title: 'Kalimba & Acoustic Instruments',
        body: 'Use a contact pickup with matching preamp or a microphone with preamp feeding line level into Ydive. Any purely acoustic instrument needs a transducer first.',
        meta: 'Cabling: Pickup/Mic → Preamp → Line-In  ·  Try Body, Spaces or Unfurl',
      },
    ],
    track5Title: 'Example: Routing external audio to Track 5',
    track5Steps: [
      'Select <strong>Track 5</strong> and open <strong>Klang → Board</strong>. Under Audio Input choose <strong>Nur Line-In</strong> (or <strong>Line-In + Instrument</strong> to layer with an internal synth).',
      'Play only the external instrument. Check <strong>“Line → 5”</strong> and the live input meter on Stage (2.8.8), then bring up Fader 5 gently. Choose <em>Separat hören</em> anytime to detach.',
      'Add effects via <strong>＋ FX</strong> — the external input runs straight through Track 5’s pedalboard (the separate standalone input rests while assigned).',
      'To record an audio loop: finish any running Take first, arm <strong>●</strong> on Track 5, press a free pad, play, and close on the same pad.',
    ],

    // Panel 5: Space & Routing Simulator
    spaceKicker: '05 · Space & signal flow',
    spaceTitle: 'How much room does each track get?',
    spaceIntro: 'Signal flows from Instrument → Track Inserts → Track Fader → Spurblende. There it splits into Direct and MAIN FX, rejoining at the Main Output. Drag the sliders below to see how Spurblende and Return interact:',
    simTrackLabel: 'Track Spurblende (Dry ↔ MAIN FX)',
    simReturnLabel: 'MAIN FX Return (+6 dB ref)',
    simDirectLbl: 'Direct Track Path',
    simWetLbl: 'Into MAIN FX Chain',
    simSumLbl: 'MAIN FX Return Sum',
    simExplain: (send, ret) => {
      if (send === 0) return 'At 0 % Spurblende you hear the track 100 % direct with its own track inserts. Nothing enters MAIN FX.';
      if (ret === 0) return 'Return is at 0 % — even with Spurblende raised, the wet MAIN FX chain is muted. Open Return to hear the room.';
      if (send === 100) return `At 100 % Spurblende the direct path disappears completely — this track runs fully through MAIN FX (Return at ${ret} %). Other tracks keep their own settings.`;
      return `Balanced split: ${100 - send} % stays dry/direct while ${send} % feeds MAIN FX (returning at ${ret} %). Check each plugin’s own Mix knob if you still hear dry signal inside the chain.`;
    },
    recipeHtml: '<strong>Try this: Hearing a long ambient space</strong> — Open <strong>MAIN FX</strong> and confirm <strong>Unfurl</strong> and <strong>Shimmer</strong> are loaded and active. Start with a modest MAIN level, open <strong>Return</strong> to 100 %, and slowly turn up only one pad track’s Spurblende. Hold a single chord and release — listen to the tail swell and bloom while a second track stays dry for contrast.',

    // Panel 6: Save & Troubleshooting
    saveKicker: '06 · Save, reset & troubleshooting',
    saveTitle: 'Saving jams & quick fixes on stage',
    saveCards: [
      { h: 'Save your session', p: 'Stop active recordings and playback, secure any Retro-Buffer (Rückblick), open Projekt, name your set, and tap Projekt sichern. Recall it anytime via Projekt öffnen.' },
      { h: 'Fresh loops, keep your sounds', p: 'Choose “Neu · Klang behalten” under Projekt to wipe clips while keeping all instruments, inserts, and MAIN FX intact. For a completely blank canvas (including empty MAIN FX), choose “＋ Neue Bühne → Leere Pedalboards”.' },
    ],
    troubles: [
      { h: 'MPK plays the wrong track', p: 'Check the MPK target indicator on Stage and press the wide select button on the track you want. Verify MIDI channel under Eingänge (Omni accepts all channels).' },
      { h: 'REC was red, but the pad is empty', p: 'Check Takes first. Re-record on a free pad of an armed track and close with that pad (or Stop in 2.8.8); wait for the loop clip to appear.' },
      { h: 'I hear the DeepMind, but Fader 5 does nothing', p: 'Tap “Eingänge” or “Line → …” at the top and verify the active Line-In destination. Assign it via Klang → Board to Track 5, then pick up the displayed fader level.' },
      { h: 'At 100 % Send it gets quiet', p: 'Dial Spurblende back first. Verify MAIN FX has active (non-bypassed) effects loaded, Return is open, and MAIN is up. Remember long reverb/drone tails need a moment to swell.' },
    ],
  },

  de: {
    eyebrow: 'Studio 2.8.8 · Referenz-Bühnenanleitung',
    titleHtml: 'Ydive <em>live spielen.</em>',
    lede: 'Praxisanleitung anhand eines konkreten Live-Setups (APC40 mkII, MPK mini, iPad Safari und Stereo-Line-In) — derselbe Ablauf für Loops, Pedalboards und Raumklang funktioniert flexibel mit beliebiger kompatibler Hardware.',
    schematicLabel: 'Signalweg im Live-Setup',
    schematicTitle: 'Von den Controllern über 8 Spuren in den gemeinsamen Raum',
    nodes: [
      {
        cls: '',
        h: 'Controller & Line-In',
        p: 'USB: Akai MPK mini + APC40 mkII. Stereo-Line-In: DeepMind 6, Digitalpiano, Gitarre (Hi-Z/Preamp) oder Kalimba (Tonabnehmer/Mikrofon).',
      },
      {
        cls: 'is-core',
        h: 'Ydive Machine · 8 Spuren',
        p: 'Jede Spur trägt ein Pedalboard (Instrument und/oder Line-In + bis zu 4 Effekte), Clip-Pads, Fader und Spurblende. Gesteuert per APC40 und iPad Safari.',
      },
      {
        cls: 'is-fx',
        h: 'MAIN FX & Summe',
        p: 'Die Spurblende teilt jede Spur zwischen Direktweg und MAIN FX (z. B. Unfurl → Shimmer). Der Return (+6 dB Bezug) führt den Effektweg bei MAIN wieder zusammen.',
      },
    ],

    loopKicker: '01 · Der erste Loop',
    loopTitle: 'In 60 Sekunden zum ersten Loop',
    loopIntro: 'Schließe MPK mini und APC40 mkII per USB an die Ydive oder ihren Hub an. Öffne die lokale Adresse deiner Ydive in Safari auf dem iPad und wähle Bühne. Auf einer leeren Bühne wählst du zuerst unter Klang ein Instrument oder startest über Projekt → ＋ Neue Bühne mit InstaJam. Beginne mit geringer Abhörlautstärke.',
    loopSteps: [
      '<strong>Spur wählen:</strong> Drücke auf der APC die breite Auswahltaste einer Instrumentenspur (z. B. Spur 3 mit Atlas). Kontrolliere das MPK-Ziel auf der Bühne und spiele eine Taste.',
      '<strong>Scharfschalten:</strong> Drücke in derselben Spalte die kleine Taste <strong>●</strong> rechts neben <strong>S</strong>. Die rote Anzeige bedeutet: bereit zur Aufnahme.',
      '<strong>Aufnahme am Pad starten:</strong> Drücke ein freies Pad dieser Spalte auf der APC oder tippe es am iPad an. Warte auf <strong>REC</strong>. Bei laufendem Loop beginnt die Aufnahme auf der nächsten Eins.',
      '<strong>Spielen & sauber abschließen:</strong> Spiele deine Phrase und drücke noch einmal genau dasselbe Pad (oder in 2.8.8 den großen <strong>Stop</strong>). Bei laufendem Takt bis zur nächsten Eins warten — der Loop läuft.',
      '<strong>Nächste Spur ergänzen:</strong> Breite Auswahltaste der nächsten Spur drücken, dort <strong>●</strong> einschalten und den nächsten Loop aufnehmen, während der erste weiterläuft.',
    ],
    callout288: '<strong>Neu in Studio 2.8.8:</strong> Der große <strong>Stop</strong> schließt einen verwertbaren Live-Loop jetzt sauber ohne Wiederanlauf. Zum Entfernen eines einzelnen Loops die Spur mit <strong>■</strong> stoppen, Taktgrenze abwarten, das belegte Pad am iPad ca. 0,5 s halten und <em>„Pad leeren“</em> bestätigen (mit direktem Rückgängig; der Take bleibt erhalten).',

    clipsKicker: '02 · Clips, Takes & Klang',
    clipsTitle: 'Stoppen, ersetzen, löschen oder formen',
    clipsActions: [
      { h: 'Nur eine Spur stoppen', p: 'Drücke CLIP STOP direkt unter der Pad-Spalte oder tippe am iPad auf ■. Die übrigen Spuren laufen weiter, das Pad bleibt belegt.' },
      { h: 'Eine andere Version aufnehmen', p: 'Stoppe den laufenden Clip dieser Spur. Wähle mit aktivem ● ein anderes freies Pad in der Spalte und schließe die Aufnahme wieder am selben Pad ab.' },
      { h: 'Einzelnen Live-Loop löschen (Studio 2.8.8)', p: 'Spur mit ■ stoppen, Taktgrenze abwarten, belegtes Pad am iPad eine halbe Sekunde gedrückt halten → „Pad leeren“. Board, übrige Pads und Take bleiben erhalten; „Rückgängig“ liegt direkt im Dialog.' },
      { h: 'Einen langen Take aufnehmen', p: 'Gewünschte Spuren mit ● scharfschalten, RECORD zum Starten und erneut zum Beenden drücken. Ergebnis unter Takes prüfen. (Für Loops im Raster immer am Pad beginnen.)' },
      { h: 'Instrument wechseln & bis zu 4 Effekte', p: 'Spur wählen → Klang → Plugin antippen → Spielen ↗ öffnet den Editor mit 2×4 MPK-Reglern direkt unter der Presetwahl und Pegelverlauf. Bis zu vier Spur-Effekte über ＋ FX. MPK-Regler folgen „MPK-Regler →“, APC bleibt bei MAIN FX.' },
      { h: 'Beispiel für ein 5-Spur-Set', p: 'Spur 1 Pulse · Spur 2 Bass · Spur 3 Atlas · Spur 4 Synt · Spur 5 frei für ein externes Instrument (DeepMind 6 / Piano / Gitarre / Kalimba).' },
    ],

    hwKicker: '03 · Hardware-Steuerung',
    hwTitle: 'Interaktive APC40 mkII & MPK mini Karte',
    hwIntro: 'Tippe auf einen Bereich der Hardware, um die exakte Belegung in Studio 2.8.8 zu sehen — inklusive der neuen Tastenkombinationen für Reiterwechsel und Werkspresets direkt an der APC.',
    hwColLeft: 'APC40 Kanalzug',
    hwColRight: 'APC40 Device Control & MPK mini',
    hwDefaultHint: 'Klicke links auf ein Bedienelement, um seine genaue Funktion zu sehen.',
    hwZones: [
      {
        id: 'select', col: 'left', style: '', name: 'Breite Auswahltaste', sub: 'Über dem Fader', badge: 'MPK-ZIEL',
        tag: 'APC40 · Kanalzug',
        title: 'Breite Spur-Auswahltaste',
        body: 'Wählt die Spur. Auf einer spielbaren Instrumentenspur folgt das MPK mini sofort dieser Auswahl. Ein laufender Loop auf der vorherigen Spur spielt ungestört weiter.',
        tip: 'Neu in Studio 2.8.8: Breite Spurtaste halten + DEVICE CONTROL 5 / 6 / 7 / 8 drücken öffnet direkt APC, Klang, FX oder USB!',
      },
      {
        id: 'msarm', col: 'left', style: '', name: 'Zahl · S · ● Arm', sub: 'Stumm / Solo / Aufnahme', badge: 'GETRENNT',
        tag: 'APC40 · Kanalzug',
        title: 'Stumm, Solo & Aufnahmebereitschaft (●)',
        body: 'Die kleine Zahl schaltet die Spur stumm oder hörbar. S schaltet sie solo (S an MAIN gibt das Pult wieder frei). ● macht die Spur aufnahmebereit — ohne das gespielte Instrument zu wechseln.',
        tip: 'Halte ● nur auf den Spuren aktiv, die du wirklich aufnehmen möchtest.',
      },
      {
        id: 'fader', col: 'left', style: '', name: 'Spur-Fader & Fader 8', sub: 'Pegel mit Abholmodus', badge: '8 = MASTER',
        tag: 'APC40 · Mixer',
        title: 'Fader & Pegel abholen',
        body: 'Bestimmt den Pegel der Spur. Nach einer Änderung am iPad bewege den Fader langsam durch den angezeigten Wert, bis er übernimmt. Fader 8 und MASTER steuern denselben Hauptpegel.',
        tip: 'Für mehr Gesamtlautstärke zuerst MAIN und den Abhörweg prüfen.',
      },
      {
        id: 'send', col: 'left', style: 'is-amber', name: 'Oberer Drehregler', sub: 'Spurblende (Direkt ↔ MAIN FX)', badge: 'DRY / WET',
        tag: 'APC40 · Raumanteil',
        title: 'Spurblende / FX Send & Return',
        body: 'Blendet die Spur von 0 % Direktklang stufenlos bis 100 % in den gemeinsamen Effektweg MAIN FX — ohne andere Spuren zu verändern. Ganz rechts über MAIN regelt der obere Knopf den Return.',
        tip: 'Neue Sets starten mit Return auf 100 % und Spurblende auf 0 % — du dosierst den Raum pro Spur.',
      },
      {
        id: 'devknobs', col: 'right', style: 'is-amber', name: '8 Regler DEVICE CONTROL', sub: 'Fest auf MAIN FX', badge: 'MAIN FX',
        tag: 'APC40 · Rechts',
        title: 'Acht Direktregler für MAIN FX',
        body: 'Die acht Regler rechts bleiben immer bei MAIN FX. Mit DEVICE ◀ / ▶ wählst du das Gerät der Kette, mit BANK ◀ / ▶ weitere Parameterseiten und mit DEV. ON/OFF schaltest du es an oder auf Bypass.',
        tip: 'So formst du Unfurl oder Shimmer mit einer Hand, während MPK das Spur-Instrument oder einen Insert steuert.',
      },
      {
        id: 'tabs288', col: 'right', style: 'is-mint', name: 'Spurtaste halten + 5–8', sub: 'Untere Reihe DEVICE CONTROL', badge: 'NEU 2.8.8',
        tag: 'Studio 2.8.8 · APC40 Kurzbefehl',
        title: 'Reiter APC, Klang, FX und USB direkt umschalten',
        body: 'Auf der modularen Bühne die breite Taste einer Musikspur halten und im Feld DEVICE CONTROL eine der unteren vier Tasten drücken: 5 öffnet APC, 6 Klang, 7 FX und 8 USB (Zweitbeschriftung unter den Drehreglern).',
        tip: 'Ohne gehaltene Spurtaste bleiben alle normalen Einzelfunktionen unverändert erhalten.',
      },
      {
        id: 'presets288', col: 'right', style: 'is-mint', name: 'SHIFT + DEVICE ◀ / ▶', sub: 'Werkspresets der Spur', badge: 'NEU 2.8.8',
        tag: 'Studio 2.8.8 · Presetwechsel',
        title: 'Werkspresets direkt an der APC blättern',
        body: 'SHIFT + DEVICE ◀ oder ▶ blättern auf der modularen Bühne direkt durch die Werkspresets des gewählten Spur-Plugins. Eine leere Spur bleibt leer, während die 8 Regler weiter MAIN FX steuern.',
        tip: 'Wer die bisherige Klangfarbe behalten will, sichert vorher kurz das Spurboard.',
      },
      {
        id: 'mpk', col: 'right', style: '', name: 'MPK mini 2×4 Regler', sub: 'Identisch zu Spielen', badge: 'MPK-REGLER',
        tag: 'Akai MPK mini · Performance',
        title: 'Feste 2×4 Anordnung wie am MPK',
        body: 'In Studio 2.8.8 stehen die acht Regler unter Spielen direkt unter der Presetwahl in zwei Viererreihen (oben 1–4, unten 5–8) über dem Pegelverlauf. Sie folgen dem gewählten Gerät („MPK-Regler →“).',
        tip: 'So kannst du einen Spur-Effekt regeln und auf den Tasten das Instrument der Spur weiterspielen.',
      },
    ],

    extKicker: '04 · Externe Instrumente & Line-In',
    extTitle: 'DeepMind 6 oder andere Instrumente anschließen',
    extIntro: 'Der Stereo-Line-In ist ein gemeinsames Eingangspaar. Weise ihn einer Musikspur (z. B. Spur 5) zu, um eigene Effekte, Spurblende und Audio-Loops zu nutzen. Ein vorgeschalteter Mixer kann mehrere Instrumente zusammenführen.',
    gearItems: [
      {
        id: 'deepmind', label: 'DeepMind 6',
        title: 'Behringer DeepMind 6',
        body: 'Verbinde die Audioausgänge L und R mit dem Stereo-Line-In der Ydive. USB überträgt MIDI und Clock — für den Klang des Synthesizers brauchst du den Audioweg.',
        meta: 'Verkabelung: Audio L/R → Stereo-Line-In  ·  USB optional für MIDI/Clock',
      },
      {
        id: 'piano', label: 'Digitalpiano',
        title: 'Digitalpiano (oder akustisches Klavier)',
        body: 'Nutze die Line-Ausgänge. Hat das Piano nur einen Kopfhörerausgang, verwende ein passendes Stereokabel und beginne mit niedrigem Ausgangspegel. Ein akustisches Klavier braucht Mikrofon + Vorverstärker.',
        meta: 'Verkabelung: Line-Out → Stereo-Line-In  ·  Bei Kopfhörerausgang leise starten',
      },
      {
        id: 'guitar', label: 'E-Gitarre',
        title: 'Passive E-Gitarre',
        body: 'Führe eine passive E-Gitarre über einen hochohmigen Instrumenteneingang (Hi-Z) oder Vorverstärker mit Line-Ausgang zur Ydive. Einen Amp- oder Raumeffekt setzt du danach direkt auf der Spur ein.',
        meta: 'Verkabelung: Gitarre → Hi-Z / Vorverstärker → Line-In  ·  Effekte auf der Spur',
      },
      {
        id: 'kalimba', label: 'Kalimba / Akustik',
        title: 'Kalimba & akustische Instrumente',
        body: 'Verwende einen Tonabnehmer mit passender Vorverstärkung oder ein Mikrofon mit Vorverstärker auf Line-Pegel. Ein Instrument ohne elektrischen Ausgang braucht zuerst einen Schallwandler.',
        meta: 'Verkabelung: Tonabnehmer/Mikro → Preamp → Line-In  ·  Tipp: Body, Spaces, Unfurl',
      },
    ],
    track5Title: 'Beispiel: Externes Audio auf Spur 5',
    track5Steps: [
      'Wähle <strong>Spur 5</strong> und öffne <strong>Klang → Board</strong>. Im Menü für den Audioeingang wählst du <strong>Nur Line-In</strong> (oder <strong>Line-In + Instrument</strong>, wenn ein internes Instrument mitspielen soll).',
      'Spiele nur am externen Instrument. Prüfe oben <strong>„Line → 5“</strong> samt Eingangspegel (2.8.8) und bewege Fader 5 vorsichtig. Mit <em>Separat hören</em> löst du die Zuordnung wieder.',
      'Füge über <strong>＋ FX</strong> Effekte hinzu — der Eingang durchläuft jetzt das Pedalboard von Spur 5 (der separate Eingang ruht während der Zuordnung).',
      'Für einen Audio-Loop zuerst einen laufenden Take beenden, <strong>●</strong> auf Spur 5 einschalten, freies Pad drücken, spielen und mit demselben Pad abschließen.',
    ],

    spaceKicker: '05 · Raum & Signalweg',
    spaceTitle: 'Wie viel Raum bekommt jede Spur?',
    spaceIntro: 'Der Signalweg führt vom Instrument durch Spur-Effekte und Fader zur Spurblende. Dort teilt sich der Klang in Direktweg und MAIN FX und trifft am Hauptausgang wieder zusammen. Probiere es hier direkt aus:',
    simTrackLabel: 'Spurblende / FX Send (0–100 %)',
    simReturnLabel: 'MAIN Return (+6 dB Bezug)',
    simDirectLbl: 'Direktweg der Spur',
    simWetLbl: 'In MAIN FX Kette',
    simSumLbl: 'MAIN FX Rückweg',
    simExplain: (send, ret) => {
      if (send === 0) return 'Bei 0 % hörst du die Spur komplett direkt mit ihren eigenen Effekten. Es geht kein Signal in MAIN FX.';
      if (ret === 0) return 'Return steht auf 0 % — obwohl die Spur in MAIN FX sendet, ist der Rückweg geschlossen. Öffne Return, um den Raum zu hören.';
      if (send === 100) return `Bei 100 % Spurblende verschwindet der Direktanteil dieser Spur vollständig — sie läuft komplett durch MAIN FX (Return ${ret} %). Alle anderen Spuren behalten ihren Anteil.`;
      return `Mischverhältnis: ${100 - send} % direkt, ${send} % in MAIN FX (Return ${ret} %). Prüfe zusätzlich den Mix-Regler direkt im Plugin, falls ein Effekt selbst Direktsignal durchlässt.`;
    },
    recipeHtml: '<strong>Hörprobe: Einen langen Raum gezielt hören</strong> — Öffne <strong>MAIN FX</strong> und prüfe, ob <strong>Unfurl</strong> und <strong>Shimmer</strong> geladen und aktiv sind. Starte mit niedrigem MAIN-Pegel, öffne <strong>Return</strong> auf 100 % und drehe nur die Spurblende einer Pad-Spur langsam auf. Halte einen Ton, lass ihn los und lass eine zweite Spur zum Vergleich direkt.',

    saveKicker: '06 · Sichern, Neubeginn & Hilfe',
    saveTitle: 'Jam sichern & schnelle Hilfe am Pult',
    saveCards: [
      { h: 'Set sichern & wieder öffnen', p: 'Beende laufende Aufnahmen, stoppe die Wiedergabe und sichere einen gefüllten Rückblick. Öffne Projekt, gib dem Set einen Namen und tippe auf Projekt sichern. Mit Projekt öffnen holst du es zurück.' },
      { h: 'Neue Loops, gleicher Klang', p: 'Wähle unter Projekt „Neu · Klang behalten“, um mit denselben Instrumenten und Effekten frisch zu starten. Für einen komplett leeren Signalweg (inkl. leerer MAIN FX): „＋ Neue Bühne → Leere Pedalboards“.' },
    ],
    troubles: [
      { h: 'Ich höre das MPK auf der falschen Spur', p: 'Prüfe das MPK-Ziel auf der Bühne und drücke die breite Auswahltaste der gewünschten Instrumentenspur. Kontrolliere unter Eingänge den MIDI-Kanal (Omni akzeptiert alle).' },
      { h: 'REC war rot, aber das Pad ist leer', p: 'Prüfe zuerst unter Takes. Wiederhole die Aufnahme auf einem freien Pad einer scharfen Spur, beende sie am selben Pad (oder in 2.8.8 per Stop) und warte auf den sichtbaren Loop.' },
      { h: 'Ich höre den DeepMind, aber Fader 5 tut nichts', p: 'Öffne oben „Eingänge“ oder „Line → …“ und prüfe das aktive Ziel. Weise den Line-In über Klang → Board Spur 5 zu und hole den Faderwert langsam ab.' },
      { h: 'Bei vollem Send wird es leise', p: 'Drehe die Spurblende zuerst zurück. Prüfe geladene, aktive MAIN-FX-Geräte, offenen Return und MAIN-Pegel. Lange Hall- und Drone-Fahnen brauchen einen Moment zum Aufbau.' },
    ],
  },
};

export function initJamManual() {
  const root = document.getElementById('jam-manual-body');
  const langBtns = Array.from(document.querySelectorAll('[data-jam-lang]'));
  if (!root) return;

  let lang = localStorage.getItem('ydive.jamLang') === 'de' ? 'de' : 'en';
  let activeZone = 'select';
  let activeGear = 'deepmind';
  let simSend = 65;
  let simReturn = 100;

  function render() {
    const c = JAM_COPY[lang];

    // Update section header text
    const eye = document.getElementById('jam-eyebrow');
    const title = document.getElementById('jam-title');
    const lede = document.getElementById('jam-lede');
    if (eye) eye.textContent = c.eyebrow;
    if (title) title.innerHTML = c.titleHtml;
    if (lede) lede.textContent = c.lede;

    langBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.jamLang === lang)));

    const selZone = c.hwZones.find(z => z.id === activeZone) || c.hwZones[0];
    const selGear = c.gearItems.find(g => g.id === activeGear) || c.gearItems[0];

    const directPct = 100 - simSend;
    const wetInPct = simSend;
    const sumWetPct = Math.round((simSend * simReturn) / 100);

    root.innerHTML = `
      <!-- Interactive Rig Signal Schematic -->
      <div class="rig-schematic">
        <span class="mono-label">${c.schematicLabel}</span>
        <h3 style="margin-top:6px;font-size:1.18rem;font-weight:600;">${c.schematicTitle}</h3>
        <div class="rig-flow-grid">
          <div class="rig-node ${c.nodes[0].cls}"><h4>${c.nodes[0].h}</h4><p>${c.nodes[0].p}</p></div>
          <div class="rig-arrow" aria-hidden="true">→</div>
          <div class="rig-node ${c.nodes[1].cls}"><h4>${c.nodes[1].h}</h4><p>${c.nodes[1].p}</p></div>
          <div class="rig-arrow" aria-hidden="true">→</div>
          <div class="rig-node ${c.nodes[2].cls}"><h4>${c.nodes[2].h}</h4><p>${c.nodes[2].p}</p></div>
        </div>
      </div>

      <div class="jam-grid">
        <!-- 1. First Loop -->
        <article class="jam-panel span-7">
          <span class="mono-label">${c.loopKicker}</span>
          <h3>${c.loopTitle}</h3>
          <p class="panel-intro">${c.loopIntro}</p>
          <ol class="loop-steps">
            ${c.loopSteps.map((s, i) => `<li><span class="step-num">${i + 1}</span><p>${s}</p></li>`).join('')}
          </ol>
          <div class="callout-288">${c.callout288}</div>
        </article>

        <!-- 2. Clips, Takes & Instruments -->
        <article class="jam-panel span-5">
          <span class="mono-label">${c.clipsKicker}</span>
          <h3>${c.clipsTitle}</h3>
          <div class="clip-actions-list">
            ${c.clipsActions.map(a => `<div class="clip-action-item"><h4>${a.h}</h4><p>${a.p}</p></div>`).join('')}
          </div>
        </article>

        <!-- 3. Interactive APC40 mkII & MPK mini Controller Map -->
        <article class="jam-panel">
          <span class="mono-label">${c.hwKicker}</span>
          <h3>${c.hwTitle}</h3>
          <p class="panel-intro">${c.hwIntro}</p>
          <div class="hw-map-wrap">
            <div class="hw-console">
              <div>
                <div class="hw-block-label"><span>${c.hwColLeft}</span><span>CH 1–8</span></div>
                <div class="hw-btn-stack">
                  ${c.hwZones.filter(z => z.col === 'left').map(z => `
                    <button type="button" class="hw-zone ${z.style}" data-hw-zone="${z.id}" aria-pressed="${z.id === activeZone}">
                      <span><strong>${z.name}</strong><small>${z.sub}</small></span>
                      <span class="hw-badge">${z.badge}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
              <div>
                <div class="hw-block-label"><span>${c.hwColRight}</span><span>2.8.8</span></div>
                <div class="hw-btn-stack">
                  ${c.hwZones.filter(z => z.col === 'right').map(z => `
                    <button type="button" class="hw-zone ${z.style}" data-hw-zone="${z.id}" aria-pressed="${z.id === activeZone}">
                      <span><strong>${z.name}</strong><small>${z.sub}</small></span>
                      <span class="hw-badge">${z.badge}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="hw-readout" aria-live="polite">
              <span class="mono-label">${selZone.tag}</span>
              <h4>${selZone.title}</h4>
              <p>${selZone.body}</p>
              <div class="hw-tip">${selZone.tip}</div>
            </div>
          </div>
        </article>

        <!-- 4. External Instruments & Line-In -->
        <article class="jam-panel span-6">
          <span class="mono-label">${c.extKicker}</span>
          <h3>${c.extTitle}</h3>
          <p class="panel-intro">${c.extIntro}</p>
          <div class="gear-tabs" role="tablist" aria-label="External instruments">
            ${c.gearItems.map(g => `
              <button type="button" class="gear-tab" role="tab" data-gear="${g.id}" aria-selected="${g.id === activeGear}">${g.label}</button>
            `).join('')}
          </div>
          <div class="gear-card" role="tabpanel">
            <h4>${selGear.title}</h4>
            <p>${selGear.body}</p>
            <div class="gear-meta">${selGear.meta}</div>
          </div>
          <h4 style="font-size:0.96rem;margin-bottom:10px;color:var(--ink);">${c.track5Title}</h4>
          <ol class="loop-steps">
            ${c.track5Steps.map((s, i) => `<li><span class="step-num">${i + 1}</span><p>${s}</p></li>`).join('')}
          </ol>
        </article>

        <!-- 5. Interactive Spurblende / Return Space Simulator -->
        <article class="jam-panel span-6">
          <span class="mono-label">${c.spaceKicker}</span>
          <h3>${c.spaceTitle}</h3>
          <p class="panel-intro">${c.spaceIntro}</p>
          <div class="sim-box">
            <div class="sim-sliders">
              <div class="sim-control">
                <label for="sim-send"><span>${c.simTrackLabel}</span><output id="sim-send-out">${simSend}%</output></label>
                <input id="sim-send" type="range" min="0" max="100" value="${simSend}">
              </div>
              <div class="sim-control">
                <label for="sim-return"><span>${c.simReturnLabel}</span><output id="sim-return-out">${simReturn}%</output></label>
                <input id="sim-return" type="range" min="0" max="100" value="${simReturn}">
              </div>
            </div>
            <div class="sim-bars">
              <div class="sim-meter">
                <span class="lbl">${c.simDirectLbl}</span>
                <div class="sim-track"><div class="sim-fill direct" id="bar-direct" style="width:${directPct}%"></div></div>
                <span class="val" id="val-direct">${directPct}%</span>
              </div>
              <div class="sim-meter">
                <span class="lbl">${c.simWetLbl}</span>
                <div class="sim-track"><div class="sim-fill wet" id="bar-wet" style="width:${wetInPct}%"></div></div>
                <span class="val" id="val-wet">${wetInPct}%</span>
              </div>
              <div class="sim-meter">
                <span class="lbl">${c.simSumLbl}</span>
                <div class="sim-track"><div class="sim-fill sum" id="bar-sum" style="width:${sumWetPct}%"></div></div>
                <span class="val" id="val-sum">${sumWetPct}%</span>
              </div>
            </div>
            <p class="sim-status" id="sim-explain">${c.simExplain(simSend, simReturn)}</p>
          </div>
          <div class="recipe-box">${c.recipeHtml}</div>
        </article>

        <!-- 6. Save, Reset & Troubleshooting -->
        <article class="jam-panel">
          <span class="mono-label">${c.saveKicker}</span>
          <h3>${c.saveTitle}</h3>
          <div class="trouble-grid" style="margin-bottom:14px;">
            ${c.saveCards.map(sc => `<div class="trouble-card" style="border-color:rgba(83,194,249,0.28);"><h4>${sc.h}</h4><p>${sc.p}</p></div>`).join('')}
          </div>
          <div class="trouble-grid">
            ${c.troubles.map(t => `<div class="trouble-card"><h4>${t.h}</h4><p>${t.p}</p></div>`).join('')}
          </div>
        </article>
      </div>
    `;

    bindInteractiveEvents();
  }

  function bindInteractiveEvents() {
    root.querySelectorAll('[data-hw-zone]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeZone = btn.dataset.hwZone;
        render();
      });
    });

    root.querySelectorAll('[data-gear]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGear = btn.dataset.gear;
        render();
      });
    });

    const sendInput = root.querySelector('#sim-send');
    const retInput = root.querySelector('#sim-return');
    const updateSim = () => {
      simSend = Number(sendInput.value);
      simReturn = Number(retInput.value);
      const directPct = 100 - simSend;
      const sumWetPct = Math.round((simSend * simReturn) / 100);
      root.querySelector('#sim-send-out').textContent = `${simSend}%`;
      root.querySelector('#sim-return-out').textContent = `${simReturn}%`;
      root.querySelector('#bar-direct').style.width = `${directPct}%`;
      root.querySelector('#val-direct').textContent = `${directPct}%`;
      root.querySelector('#bar-wet').style.width = `${simSend}%`;
      root.querySelector('#val-wet').textContent = `${simSend}%`;
      root.querySelector('#bar-sum').style.width = `${sumWetPct}%`;
      root.querySelector('#val-sum').textContent = `${sumWetPct}%`;
      root.querySelector('#sim-explain').textContent = JAM_COPY[lang].simExplain(simSend, simReturn);
    };

    if (sendInput && retInput) {
      sendInput.addEventListener('input', updateSim);
      retInput.addEventListener('input', updateSim);
    }
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.jamLang;
      localStorage.setItem('ydive.jamLang', lang);
      render();
    });
  });

  render();
}
