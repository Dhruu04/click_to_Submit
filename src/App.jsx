import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import './App.css'; // Make sure to import the CSS file!

export const ACHIEVEMENT_DATA = [
  { id: 'e_waste', title: 'E-Waste', desc: 'Throw away the battery energy in Level 24.', icon: '🔋' },
  { id: 'reckless_admin', title: 'Reckless Admin', desc: 'Attempt a destructive DOS command.', icon: '💀' },
  { id: 'friendly_fire', title: 'Friendly Fire', desc: 'Drop an error popup directly onto Widget.', icon: '🎯' },
  { id: 'retro_masochist', title: 'Retro Masochist', desc: 'Beat the final boss in 144p resolution.', icon: '📺' },
  { id: 'clean_slate', title: 'Clean Slate', desc: 'Delete every Desktop icon.', icon: '🧹' },
  { id: 'multitasker', title: 'Multitasker\'s Demise', desc: 'Have all 5 OS windows open simultaneously.', icon: '🤯' },
  { id: 'self_sabotage', title: 'Self-Sabotage', desc: 'Try to lower the priority of system processes.', icon: '🛑' },
  { id: 'immature_math', title: 'Immature Mathematician', desc: 'Type 80085 on the calculator.', icon: '🧮' },
  { id: 'pacifist_run', title: 'Pacifist Run', desc: 'Beat the Clone level using zero mouse clicks.', icon: '🕊️' },
  { id: 'sound_of_silence', title: 'Sound of Silence', desc: 'Beat a boss level while the system is muted.', icon: '🔇' },
  { id: 'konami_code', title: '???', desc: '???', icon: '🎉', hidden: true },
  { id: 'i_am_groot', title: '???', desc: '???', icon: '🌳', hidden: true },
  { id: 'poke_bear', title: 'Poke the Bear', desc: 'Poke Widget 10 times.', icon: '🐻' }
];

// ==========================================
// RETRO AUDIO SYNTHESIZER (Web Audio API)
// ==========================================
let audioCtx = null; // THE FIX: Shared audio context

const playSound = (type, isMuted) => {
  if (isMuted) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  // THE FIX: Only create the context once, and wake it up if the browser paused it
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const now = audioCtx.currentTime;

  switch (type) {
    case 'click':
      osc.type = 'square';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.05);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
      break;

    case 'success':
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554.37, now + 0.1);
      osc.frequency.setValueAtTime(659.25, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
      break;

    case 'error':
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(100, now);
      osc.frequency.setValueAtTime(105, now + 0.1);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.4);
      break;

    case 'achievement':
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1108.73, now + 0.05);
      osc.frequency.setValueAtTime(1318.51, now + 0.1);
      osc.frequency.setValueAtTime(1760, now + 0.15);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
      break;

    case 'poke':
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800 + Math.random() * 400, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
      break;

    case 'startup':
      // Triumphant, swelling synthesizer chord
      osc.type = 'sawtooth';

      // Play a C Major 7 chord layered together
      const freqs = [261.63, 329.63, 392.00, 493.88];
      freqs.forEach(f => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(f, now);

        // Swell up, then fade out slowly
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.15, now + 1.5);
        g.gain.exponentialRampToValueAtTime(0.01, now + 4);

        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now);
        o.stop(now + 4);
      });
      break;
    case 'dialup':
      // Modem screech: rapid frequency sweeps
      [300, 1200, 800, 2100, 1400, 900, 2400].forEach((freq, i) => {
        const o2 = audioCtx.createOscillator();
        const g2 = audioCtx.createGain();
        o2.type = 'sawtooth';
        o2.frequency.setValueAtTime(freq, now + i * 0.07);
        g2.gain.setValueAtTime(0.15, now + i * 0.07);
        g2.gain.linearRampToValueAtTime(0, now + i * 0.07 + 0.06);
        o2.connect(g2);
        g2.connect(audioCtx.destination);
        o2.start(now + i * 0.07);
        o2.stop(now + i * 0.07 + 0.07);
      });
      break;
  }
};

// ==========================================
// BACKGROUND SOUNDTRACK SYNTHESIZER
// ==========================================
let ambientInterval = null;
let activeOscillators = [];

const stopAmbientMusic = () => {
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
  activeOscillators.forEach(osc => {
    try { osc.stop(); } catch (e) { }
  });
  activeOscillators = [];
};

const playAmbientChord = (theme, isMuted, speedMultiplier = 1.0) => {
  if (isMuted) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;

  // Clean up finished oscillators
  activeOscillators = activeOscillators.filter(osc => {
    return osc.scheduledEndTime && osc.scheduledEndTime > now;
  });

  const duration = 4.0 / speedMultiplier;

  let freqs = [];
  let type = 'sine';
  let filterFreq = 1000;

  if (theme === 'classic') {
    // Warm retro major chords: C Maj 7 and F Maj 7 cycling
    const cycle = Math.floor(now / duration) % 2;
    freqs = cycle === 0 ? [130.81, 164.81, 196.00, 246.94] : [174.61, 220.00, 261.63, 329.63];
    type = 'triangle';
    filterFreq = 700;
  } else if (theme === 'cyberpunk') {
    // Quick 8-bit digital synth sequence
    const cycle = Math.floor(now / (duration / 4)) % 4;
    const notes = [110.00, 130.81, 146.83, 165.00];
    freqs = [notes[cycle]];
    type = 'square';
    filterFreq = 500;
  } else if (theme === 'vaporwave') {
    // Dreamy slow detuned vaporwave chords
    const cycle = Math.floor(now / duration) % 2;
    freqs = cycle === 0 ? [116.54, 146.83, 174.61, 233.08] : [98.00, 130.81, 155.56, 196.00];
    type = 'sawtooth';
    filterFreq = 350;
  } else if (theme === 'custom') {
    // Dreamy custom sine chord arpeggiations
    const cycle = Math.floor(now / duration) % 2;
    freqs = cycle === 0 ? [130.81, 196.00, 261.63, 392.00] : [146.83, 220.00, 293.66, 440.00];
    type = 'sine';
    filterFreq = 900;
  } else {
    // darkmode stealth drone
    freqs = [55.00, 82.41, 110.00];
    type = 'sine';
    filterFreq = 250;
  }

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(filterFreq, now);
  filter.connect(audioCtx.destination);

  freqs.forEach(f => {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, now);

    if (theme === 'vaporwave') {
      o.detune.setValueAtTime((Math.random() - 0.5) * 15, now);
    }

    g.gain.setValueAtTime(0, now);
    if (theme === 'cyberpunk') {
      g.gain.linearRampToValueAtTime(0.04, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + (duration / 4) - 0.05);
    } else {
      g.gain.linearRampToValueAtTime(0.03, now + 1.5);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration - 0.1);
    }

    o.connect(g);
    g.connect(filter);

    o.start(now);
    const stopTime = now + (theme === 'cyberpunk' ? (duration / 4) : duration);
    o.stop(stopTime);
    o.scheduledEndTime = stopTime;

    activeOscillators.push(o);
  });
};

const startAmbientMusic = (theme, isMuted, isAmbientEnabled, speedMultiplier = 1.0) => {
  stopAmbientMusic();
  if (isMuted || !isAmbientEnabled) return;

  playAmbientChord(theme, isMuted, speedMultiplier);

  const intervalTime = theme === 'cyberpunk' ? (1000 / speedMultiplier) : (4000 / speedMultiplier);
  ambientInterval = setInterval(() => {
    playAmbientChord(theme, isMuted, speedMultiplier);
  }, intervalTime);
};

// ==========================================
// FLOPPY DISK MECHANICAL WRITE SOUND
// ==========================================
const playFloppySound = (isMuted) => {
  if (isMuted) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;

  const playTick = (time) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(3200, time);
    osc.frequency.exponentialRampToValueAtTime(800, time + 0.015);
    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.015);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + 0.015);
  };

  playTick(now);
  playTick(now + 0.08);
  playTick(now + 0.16);
};;

// ==========================================
// 1. UPDATED GLOBAL STATE MANAGEMENT
// ==========================================
// 1. UPDATED GLOBAL STATE MANAGEMENT (Context API)
const GameContext = createContext();

// ==========================================
// THE DEFINITIVE CLICK TARGETS (Par Scores)
// ==========================================
// Logic: Absolute Minimum Required Clicks + 1 (for mercy)
const LEVEL_CLICK_TARGETS = {
  // Phase 1: Malfunctioning Basics
  1: 4,   // 3 sliders + 1 Submit
  2: 5,   // 3 perfect checkbox clicks + 1 Submit + 1 mercy
  3: 2,   // 1 click to focus/paste + 1 Submit
  4: 1,   // 0 clicks for radio (Tab+Space) + 1 Submit
  5: 2,   // 1 double-click
  6: 3,   // 1 slider drag + 1 button drag + 1 mercy
  7: 2,   // 1 perfectly timed Submit + 1 mercy
  8: 1,   // 1 scroll bar grab + 1 checkbox + 1 Submit
  9: 2,   // 1 open picker + 1 pick color + 1 Submit + 1 mercy
  10: 2,  // 1 click on the word "stoplights" + 1 Submit

  // Phase 2: The Logic Maze
  11: 3,  // 1 Right-click (freeze) + 1 Left-click + 1 mercy
  12: 2,  // 1 input focus/type + 1 Submit
  13: 10, // 9 precise toggle switches + 1 Submit
  14: 3,  // 1 drag error + 1 Submit + 1 mercy
  15: 3,  // 1 click input + type 3.14 + 1 Submit
  16: 2,  // 1 click exact center pause + 1 Submit
  17: 2,  // 1 right-click inspect + 1 Submit
  18: 3,  // 1 click clock + 1 time change + 1 Submit
  19: 2,  // 1 perfectly timed Submit + 1 mercy
  20: 4,  // 1 open font menu + 1 select Arial + 1 input focus + 1 Submit

  // Phase 3: Breaking the Window
  21: 2,  // Scrubbing counts as mousemove (0 clicks) + 1 Submit + 1 mercy
  22: 3,  // 1 drag highlight + 1 click link + 1 mercy
  23: 2,  // 1 hold down click + Enter key + 1 mercy
  24: 2,  // 1 drag battery + 1 Submit
  25: 2,  // 1 click 'X' to minimize + 1 real Submit
  26: 2,  // Type to delete BSOD (0 clicks) + 1 Submit + 1 mercy
  27: 6,  // 3 double-clicks folders + 1 drag to trash + 1 Submit + 1 mercy
  28: 2,  // 1 click the "Any" key + 1 mercy
  29: 6,  // 4 pieces dragged + 1 Submit + 1 mercy
  30: 2,  // 1 drag puzzle piece onto button + 1 mercy

  // Phase 4: Order of Operations
  31: 5,  // 1 right-click + 1 rename + 1 right-click + 1 extract + 1 Submit
  32: 1,  // Arrow keys/Spacebar (0 clicks) + 1 mercy (if they panic click)
  33: 6,  // Click 1, /, 0, = (4 clicks) + 1 Submit + 1 mercy
  34: 2,  // 1 drag word "Cookies" to trash + 1 Submit
  35: 2,  // 1 focus input + type + 1 Submit
  36: 9,  // 5 perfect lights-out clicks + 1 Submit
  37: 8,  // Double-click Settings (2) + dropdown (1) + 1080p (1) + apply (1) + close (1) + Submit (1) + mercy
  38: 2,  // Inverted movement (0 clicks) + 1 Submit + 1 mercy
  39: 7,  // 5 perfect wave peak clicks + 1 Submit + 1 mercy
  40: 2,  // Type command (0 clicks) + 1 Submit (or Enter) + 1 mercy

  // Phase 5: The Saboteur's Lair
  41: 10, // 9 switches in 5 seconds + 1 Submit
  42: 6,  // Start(1) + TaskMgr(1) + RightClick(1) + Priority(1) + Submit(1) + mercy
  43: 3,  // Drag ~4 popups out of the way + 1 Submit + 1 mercy
  44: 2,  // Type terminal (0 clicks) + 1 Submit (if needed over Enter) + 1 mercy
  45: 1,  // Tab/Enter (0 clicks) + 1 mercy
  46: 1,  // 1 click global mute + 1 Submit
  47: 1,  // Tab/Enter (0 clicks) + 1 mercy
  48: 2,  // 1 drag Widget to trash + 1 Submit
  49: 8,  // 6 keypad clicks + 1 Submit + 1 mercy
  50: 2   // Rapid typing (0 clicks) + 1 Submit + 1 mercy
};

// NEW: Centralized Hint Dictionary!
const LEVEL_HINTS = {
  1: "Darkness hides many things, but perhaps the light is just blinding you.",
  2: "A classic game of neighborly influence; try focusing on the corners first.",
  3: "Your keyboard is compromised, so borrow the password from the instructions using your clipboard.",
  4: "The mouse frightens it; rely on your trusty keyboard navigation to trap this one.",
  5: "A single click isn't enough; be twice as decisive and twice as fast.",
  6: "It's not missing, it's just incredibly shy and perfectly centered.",
  7: "Patience; wait for the rare moment when all three systems reach the second half of their journey.",
  8: "Sometimes technology needs a physical push.",
  9: "Patience is a virtue. Sometimes you just have to hover and wait for the system to tell you what to do.",
  10: "Don't look at the pictures; the answer is literally in the question.",
  11: "No one likes your style, try changing it next time.",
  12: "Look to the top right of your screen; the system has been watching every move you make.",
  13: "Draw the way forward by lighting up the shape of an arrow pointing right.",
  14: "That error message is awfully pushy; why don't you just physically shove it out of the way?",
  15: "Sliders are inaccurate; sometimes you just have to click the number and type the math yourself.",
  16: "The storm revolves around a perfectly still center; click the eye of the hurricane to pause it.",
  17: "Only one clone respects standard keyboard accessibility; use Tab to find the imposter.",
  18: "This button is a morning person; check the system tray and manipulate time itself.",
  19: "Don't rush; wait for the exact moment the corrupted text spells the magic word perfectly.",
  20: "You can't read Wingdings, but a good old-fashioned Menu Bar might have a translation tool.",
  21: "Don't just wiggle the mouse, scrub it furiously and continuously until the glass shatters!",
  22: "Just because the canvas is blank doesn't mean it's empty; try dragging to highlight the void.",
  23: "Keep your mouse button held down on the switch, and use your keyboard to finish the job.",
  24: "The system tray has a battery indicator that looks awfully hungry for some loose energy.",
  25: "These buttons are decoys; minimize this window to find the real prize on your desktop.",
  26: "The blue screen tells you exactly which file is causing the lockdown; just backspace it out of existence!",
  27: "The widget is corrupted; drag it out of the window and throw it in the trash.",
  28: "Don't touch your physical keyboard; hunt for the literal word in the text.",
  29: "Assemble the button with white borders on the top and left, and black shadows on the bottom and right.",
  30: "The puzzle slot is a trap; drag the piece entirely out of the box and drop it on the real target.",
  31: "Right-click the folder, change its format, and then extract its secrets.",
  32: "Your physical mouse is useless here; let your arrow keys and spacebar do the driving.",
  33: "Math breaks reality; try asking the calculator to do the impossible.",
  34: "Don't accept the policy; literally drag the problem into the garbage.",
  35: "Who has been taunting you this entire time? Type their name.",
  36: "Another classic lights-out puzzle, but this time you need to ignite the entire grid.",
  37: "Your display settings are lacking; visit the desktop Control Panel to upgrade your view.",
  38: "Your cursor is inverted; anticipate the button's orbit and click when it crosses your invisible path.",
  39: "Lock each wave exactly when it reaches the absolute top of its arc.",
  40: "You're in the mainframe now; just type the command to execute the submit protocol.",
  41: "Speed is everything; you have five seconds to trigger all nine switches before the boot fails.",
  42: "The button is hogging the CPU; use the desktop Task Manager to lower its priority.",
  43: "Ever tried the 'Aero Shake'? Grab a window by the title bar and violently shake it left and right.",
  44: "You need superuser privileges to click submit in this terminal.",
  45: "The button only exists while you generate kinetic energy; keep moving the mouse to click it.",
  46: "The system can't execute what it can't find. Use 'DIR' to check the directory contents, and use the 'RENAME' command to fix the typo.",
  47: "In the pitch black, the 'Tab' key is your only flashlight.",
  48: "He's blocking your path; physically drag him out the window to the Recycle Bin.",
  49: "Your PIN is the exact number of times you've clicked since you started the game.",
  50: "You are fighting the AI for the source code; rapidly type the missing letters before they disappear!"
};

// ==========================================
// WIDGET'S OPENING REMARKS (Level Intros)
// ==========================================
const LEVEL_START_MESSAGES = {
  1: "It's a bit bright in here, don't you think?",
  2: "Flipping switches? How primitive.",
  3: "My keyboard drivers are acting up. Good luck.",
  4: "This one's a runner. Try to keep up.",
  5: "Hesitation is weakness. Make up your mind.",
  6: "Hope you brought your reading glasses.",
  7: "Can you find the rhythm, human?",
  8: "Installation initiated. It might take a while.",
  9: "I love a good waiting game. Let's see who blinks first.",
  10: "Are you a robot? Prove it.",
  11: "Who turned out the lights?",
  12: "I've been counting every click. Have you?",
  13: "Point me in the right direction.",
  14: "Oops. Looks like a fatal error.",
  15: "Time for some irrational math.",
  16: "Stop the ride, I want to get off.",
  17: "Imposters. Imposters everywhere.",
  18: "Shh. It's sleeping.",
  19: "Can you even read? Wait for it.",
  20: "Finally, a language that makes sense.",
  21: "Ugh, this screen is filthy. Clean it up.",
  22: "Blank space. Beautiful. Move along.",
  23: "Commitment is key. Don't let go.",
  24: "My power levels are critical. Do something.",
  25: "So many choices. All of them wrong.",
  26: "The blue screen of death. A classic.",
  27: "Poking around my files? How rude.",
  28: "Nobody ever reads the terms and conditions.",
  29: "Some assembly required.",
  30: "It doesn't fit there. Or does it?",
  31: "My secrets are under lock and key.",
  32: "I took your mouse. Let's see those keyboard skills.",
  33: "Careful. Math can break reality.",
  34: "I accept all cookies. Do you?",
  35: "Do you even know who's in charge here?",
  36: "A firewall? How quaint. Light it up.",
  37: "Looks fine to me. Adjust your monitor.",
  38: "Everything is backwards. Perfect.",
  39: "Surf's up. Catch the wave.",
  40: "Command line access? Who approved this?",
  41: "Tick tock, human. You'd better be quick.",
  42: "I'm using 100% of your CPU. You're welcome.",
  43: "I flooded the system memory. Good luck finding the real button in this mess.",
  44: "You have no power here. Access denied.",
  45: "A body in motion stays in motion. Don't stop.",
  46: "A cosmic ray flipped a bit on the hard drive. Have fun playing IT support.",
  47: "Blind as a bat. Use your remaining senses.",
  48: "You shall not pass. I'm standing my ground.",
  49: "Every footstep leaves a trace. Where did you start?",
  50: "I am erasing it all. Try to stop me."
};

const GameProvider = ({ children }) => {

  // NEW: Player Identity & History
  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem('fakeOS_playerName') || "";
  });

  const [runHistory, setRunHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('fakeOS_history');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : []; // THE FIX: Forces an array
    } catch (e) { return []; }
  });

  // NEW RETRO UPGRADES STATES
  const [isAmbientMusicEnabled, setIsAmbientMusicEnabled] = useState(() => {
    return localStorage.getItem('fakeOS_ambient_music') !== 'false';
  });
  const [isSaving, setIsSaving] = useState(false);

  const [customThemeColors, setCustomThemeColors] = useState(() => {
    try {
      const saved = localStorage.getItem('fakeOS_customThemeColors');
      return saved ? JSON.parse(saved) : {
        bgColor: '#008080',
        winBg: '#C0C0C0',
        winBorderLight: '#FFFFFF',
        winBorderDark: '#000000',
        winTitleBg: '#000080',
        winTitleText: '#FFFFFF',
        textMain: '#000000',
        btnGlow: 'rgba(0, 255, 0, 0.3)'
      };
    } catch (e) {
      return {
        bgColor: '#008080',
        winBg: '#C0C0C0',
        winBorderLight: '#FFFFFF',
        winBorderDark: '#000000',
        winTitleBg: '#000080',
        winTitleText: '#FFFFFF',
        textMain: '#000000',
        btnGlow: 'rgba(0, 255, 0, 0.3)'
      };
    }
  });

  const [activeMods, setActiveMods] = useState(() => {
    try {
      const saved = localStorage.getItem('fakeOS_activeMods');
      const defaults = {
        godMode: false, widgetSpin: false, mumbleMode: false,
        rainbowRoad: false, petStore: false, classicGrid: false,
        glitchMob: false, turboClick: false, matrixRain: false,
        nyanTrail: false, bigFont: false, coffeeBreak: false,
        // Batch-2
        safeMode: false, casualMode: false, darkSouls: false,
        doubleClick: false, oneShot: false, ironMan: false,
        yoloMode: false, speedDemon: false,
        mirrorWorld: false, drunkMode: false, invisibleBtn: false,
        tinyOS: false, screensaver: false, defrag: false,
        taskbarGone: false, developer: false, dialup: false
      };
      // Merge saved keys over defaults so new keys always exist
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch (e) {
      return {
        godMode: false, widgetSpin: false, mumbleMode: false,
        rainbowRoad: false, petStore: false, classicGrid: false,
        glitchMob: false, turboClick: false, matrixRain: false,
        nyanTrail: false, bigFont: false, coffeeBreak: false,
        safeMode: false, casualMode: false, darkSouls: false,
        doubleClick: false, oneShot: false, ironMan: false,
        yoloMode: false, speedDemon: false,
        mirrorWorld: false, drunkMode: false, invisibleBtn: false,
        tinyOS: false, screensaver: false, defrag: false,
        taskbarGone: false, developer: false, dialup: false
      };
    }
  });

  const [checkpointLevel, setCheckpointLevel] = useState(null);


  // NEW: Screen Look States
  const [isCRTEnabled, setIsCRTEnabled] = useState(() => {
    const saved = localStorage.getItem('fakeOS_crt');
    return saved === 'true';
  });

  const [isScanlinesEnabled, setIsScanlinesEnabled] = useState(() => {
    const saved = localStorage.getItem('fakeOS_scanlines');
    return saved === 'true';
  });

  // NEW: Level Locking & Run Tracking
  const [maxUnlockedLevel, setMaxUnlockedLevel] = useState(() => {
    const saved = localStorage.getItem('fakeOS_max_level');
    return saved ? parseInt(saved) : 1;
  });

  const [levelsCompletedThisRun, setLevelsCompletedThisRun] = useState(() => {
    try {
      const saved = localStorage.getItem('fakeOS_run_levels');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  });

  // NEW: Boot & Welcome States
  const [isBooting, setIsBooting] = useState(() => {
    const savedName = localStorage.getItem('fakeOS_playerName');
    return savedName ? false : true; // Only boot if they have no name
  });
  const [showWelcome, setShowWelcome] = useState(() => {
    const savedName = localStorage.getItem('fakeOS_playerName');
    return savedName ? false : true; // Only show setup if they have no name
  });

  const [globalClickCount, setGlobalClickCount] = useState(() => {
    const saved = localStorage.getItem('fakeOS_clicks');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('fakeOS_theme') || 'classic';
  });

  // Add this right above your hintsRemaining state!
  const [currentLevel, setCurrentLevel] = useState(() => {
    const saved = localStorage.getItem('fakeOS_level');
    const parsed = parseInt(saved, 10);
    return isNaN(parsed) ? 1 : parsed; // Failsafe against corrupted levels
  });

  // NEW: Persistent Hint Tracking
  const [hintsRemaining, setHintsRemaining] = useState(() => {
    const saved = localStorage.getItem('fakeOS_hints');
    return saved ? parseInt(saved, 10) : 5;
  });

  // 2. Add Achievement Tracking States
  const [unlockedAchievements, setUnlockedAchievements] = useState(() => {
    try {
      const saved = localStorage.getItem('fakeOS_achievements');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  });
  const [achievementNotification, setAchievementNotification] = useState(null);

  const [levelClickCount, setLevelClickCount] = useState(0);
  const [levelTargetClicks, setLevelTargetClicks] = useState(0);

  const [osTime, setOsTime] = useState("12:00 PM");
  const [isMuted, setIsMuted] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [widgetMessage, setWidgetMessage] = useState("I'm waiting for your first move...");
  //const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [appOpacity, setAppOpacity] = useState(1);
  const [osResolution, setOsResolution] = useState("144p");
  //const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  //const [isTaskManagerOpen, setIsTaskManagerOpen] = useState(false);
  const [submitPriority, setSubmitPriority] = useState("High");
  const [rebootKey, setRebootKey] = useState(0);

  // 1. UNIFIED WINDOW MANAGER
  const [windows, setWindows] = useState({
    game: { isOpen: true, isMinimized: false, isMaximized: false, isPinned: false, title: "Puzzle.exe" },
    selector: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Level_Select.exe" },
    settings: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Settings.exe" },
    taskManager: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Task_Manager.exe" },
    achievements: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Achievements.exe" },
    help: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Help_Topics.chm" },
    history: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Run_History.log" },
    designer: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Designer.exe" },
    injector: { isOpen: false, isMinimized: false, isMaximized: false, isPinned: false, title: "Drive_A.exe" }
  });

  // Helper function to update specific window states
  const updateWindow = (windowKey, updates) => {
    setWindows(prev => ({
      ...prev,
      [windowKey]: { ...prev[windowKey], ...updates }
    }));
  };

  const toggleMinimize = (windowKey) => {
    setWindows(prev => ({
      ...prev,
      [windowKey]: { ...prev[windowKey], isMinimized: !prev[windowKey].isMinimized }
    }));
  };

  // 1. ADD THIS STATE (Near your other timer states)
  const [isSpeedrunModeActive, setIsSpeedrunModeActive] = useState(() => {
    return localStorage.getItem('fakeOS_speedrun') === 'true'; // Defaults to false
  });

  // Auto-Save Effect (Update your existing one to include the new tracking)
  useEffect(() => {
    localStorage.setItem('fakeOS_level', currentLevel);
    localStorage.setItem('fakeOS_clicks', globalClickCount);
    localStorage.setItem('fakeOS_hints', hintsRemaining);
    localStorage.setItem('fakeOS_theme', currentTheme);
    localStorage.setItem('fakeOS_achievements', JSON.stringify(unlockedAchievements));
    localStorage.setItem('fakeOS_speedrun', isSpeedrunModeActive);
    localStorage.setItem('fakeOS_max_level', maxUnlockedLevel);
    localStorage.setItem('fakeOS_run_levels', JSON.stringify(levelsCompletedThisRun));
    localStorage.setItem('fakeOS_crt', isCRTEnabled);
    localStorage.setItem('fakeOS_scanlines', isScanlinesEnabled);
    localStorage.setItem('fakeOS_playerName', playerName);
    localStorage.setItem('fakeOS_history', JSON.stringify(runHistory));
    localStorage.setItem('fakeOS_ambient_music', isAmbientMusicEnabled);
    localStorage.setItem('fakeOS_customThemeColors', JSON.stringify(customThemeColors));
    localStorage.setItem('fakeOS_activeMods', JSON.stringify(activeMods));
  }, [currentLevel, globalClickCount, hintsRemaining, currentTheme, unlockedAchievements, isSpeedrunModeActive, maxUnlockedLevel, levelsCompletedThisRun, isCRTEnabled, isScanlinesEnabled, playerName, runHistory, isAmbientMusicEnabled, customThemeColors, activeMods]);


  // 4. The Global Unlock Function
  const unlockAchievement = (id) => {
    setUnlockedAchievements(prev => {
      if (prev.includes(id)) return prev;

      const achievement = ACHIEVEMENT_DATA.find(a => a.id === id);
      if (achievement) {
        playSound('achievement', isMuted); // THE FIX: Play shiny achievement sound!
        setAchievementNotification(achievement);
        setTimeout(() => setAchievementNotification(null), 4000);
      }
      return [...prev, id];
    });
  };

  // Automated Level Cleanup Effect
  useEffect(() => {
    setAppOpacity(1);
    if ([10, 20, 30, 40, 50].includes(currentLevel)) {
      setOsResolution("1080p");
    } else {
      setOsResolution("144p");
    }
    setSubmitPriority("High");
    setBatteryLevel(100);
    //setIsMuted(false);                
    setIsStartMenuOpen(false);
    setWidgetMessage(LEVEL_START_MESSAGES[currentLevel] || "I'm waiting for your first move...");

    // THE FIX: We now use our new window manager state to close the secondary 
    // windows when a level changes, instead of the deleted boolean functions!
    setWindows(prev => ({
      ...prev,
      settings: { ...prev.settings, isOpen: false },
      taskManager: { ...prev.taskManager, isOpen: false }
    }));

    setLevelClickCount(0);
    const specificTarget = LEVEL_CLICK_TARGETS[currentLevel] || 0;
    setLevelTargetClicks(specificTarget);

  }, [currentLevel, rebootKey]);

  // 3. UPDATED CLICK HANDLER
  const handleGameClick = () => {
    // DIALUP mod: play modem screech before each click sound
    if (activeMods.dialup) playSound('dialup', isMuted);
    playSound('click', isMuted);

    // DOUBLE_CLICK: each physical click counts as 2 globally
    setGlobalClickCount(prev => prev + (activeMods.doubleClick ? 2 : 1));
    setLevelClickCount(prev => prev + 1);

    // Quota check: bypass entirely if NGP, GOD_MODE, or CASUAL_MODE
    const bypassQuota = isNGPActive || activeMods.godMode || activeMods.casualMode;

    // DARK_SOULS: enforce quota at 75% of the allowed clicks
    const effectiveTarget = activeMods.darkSouls && levelTargetClicks > 0
      ? Math.floor(levelTargetClicks * 0.75)
      : levelTargetClicks;

    if (!bypassQuota && effectiveTarget > 0 && levelClickCount >= effectiveTarget) {
      if (activeMods.ironMan) {
        // IRON_MAN: any fail causes an immediate factory reset!
        factoryReset();
      } else if (activeMods.safeMode) {
        // SAFE_MODE: replace BSOD with a warning, no crash
        playSound('error', isMuted);
        setWidgetMessage(`⚠️ [SAFE MODE]: Click limit hit on Level ${currentLevel}. Resetting level only.`);
        setRebootKey(prev => prev + 1);
      } else if (isHardcoreModeActive) {
        setTriggerBSOD(true);
      } else {
        playSound('error', isMuted);
        setWidgetMessage(`Click limit exceeded! Level ${currentLevel} allows maximum ${levelTargetClicks} clicks. System reset.`);
        setRebootKey(prev => prev + 1);

      }
    }
  };

  // NEW: The Hint Logic
  const requestHint = () => {
    if (hintsRemaining > 0) {
      // Find the hint, or give a default response if you didn't write one for this level
      const hintText = LEVEL_HINTS[currentLevel] || "I actually don't have any data on this sector. You're on your own!";

      setWidgetMessage(`[SYSTEM HINT]: ${hintText}`);
      setHintsRemaining(prev => prev - 1); // Burn a hint!
    } else {
      setWidgetMessage("You are completely out of hints for this playthrough. Good luck!");
    }
  };

  // 1. NEW SPEEDRUN TIMER STATES
  const [gameStartTime, setGameStartTime] = useState(() => {
    const saved = localStorage.getItem('fakeOS_startTime');
    return saved ? parseInt(saved) : null;
  });

  const [finalTime, setFinalTime] = useState(() => {
    const saved = localStorage.getItem('fakeOS_finalTime');
    return saved ? parseInt(saved) : null;
  });

  const [isTimerRunning, setIsTimerRunning] = useState(false);


  // 2. THE TIMER LOGIC (Starts on Level 1, Stops > 50)
  useEffect(() => {
    if (currentLevel === 1 && !gameStartTime) {
      // First boot! Start the clock.
      const now = Date.now();
      setGameStartTime(now);
      setIsTimerRunning(true);
      localStorage.setItem('fakeOS_startTime', now.toString());
    } else if (currentLevel > 0 && currentLevel <= 50 && gameStartTime && !finalTime) {
      // Resume visual ticking if they refresh the page mid-run
      setIsTimerRunning(true);
    } else if (currentLevel > 50 && isTimerRunning) {
      // Game beaten! Freeze the clock and calculate final time.
      setIsTimerRunning(false);
      const elapsed = Date.now() - gameStartTime;
      setFinalTime(elapsed);
      localStorage.setItem('fakeOS_finalTime', elapsed.toString());
    }
  }, [currentLevel, gameStartTime, isTimerRunning, finalTime]);

  // 3. TIMER RESET FUNCTION
  const resetTimer = () => {
    const now = Date.now();
    setGameStartTime(now);
    setFinalTime(null);
    setIsTimerRunning(true);
    localStorage.setItem('fakeOS_startTime', now.toString());
    localStorage.removeItem('fakeOS_finalTime');
  };

  // 4. THE FACTORY RESET (Resets run, keeps unlocks/achievements)
  const factoryReset = () => {
    localStorage.removeItem('fakeOS_level');
    localStorage.removeItem('fakeOS_clicks');
    localStorage.removeItem('fakeOS_hints');
    localStorage.removeItem('fakeOS_startTime');
    localStorage.removeItem('fakeOS_finalTime');
    localStorage.removeItem('fakeOS_run_levels');

    setCurrentLevel(1);
    setGlobalClickCount(0);
    setLevelClickCount(0);
    setHintsRemaining(5);
    setGameStartTime(null);
    setFinalTime(null);
    setIsTimerRunning(false);
    setLevelsCompletedThisRun([]); // Reset levels completed this run
    setRebootKey(prev => prev + 1);
    setIsBooting(false);
    setShowWelcome(false);
  };

  // 5. THE MASTER BOOT WIPE (Nukes absolutely everything to 0)
  const masterBoot = () => {
    // Annihilate all FakeOS local storage data
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('fakeOS_')) localStorage.removeItem(key);
    });

    setCurrentLevel(1);
    setMaxUnlockedLevel(1); // Lock all levels again!
    setGlobalClickCount(0);
    setLevelClickCount(0);
    setHintsRemaining(5);
    setGameStartTime(null);
    setFinalTime(null);
    setIsTimerRunning(false);
    setLevelsCompletedThisRun([]);

    setUnlockedAchievements([]); // Wipe achievements
    setIsHardcoreUnlocked(false); // Relock Hardcore
    setIsHardcoreModeActive(false);
    setIsNGPUnlocked(false); // Relock NGP
    setIsNGPActive(false);
    setIsSpeedrunModeActive(false);
    setCurrentTheme('classic');
    setIsCRTEnabled(false);
    setIsScanlinesEnabled(false);
    setPlayerName("");
    setRunHistory([]);

    setCustomThemeColors({
      bgColor: '#008080',
      winBg: '#C0C0C0',
      winBorderLight: '#FFFFFF',
      winBorderDark: '#000000',
      winTitleBg: '#000080',
      winTitleText: '#FFFFFF',
      textMain: '#000000',
      btnGlow: 'rgba(0, 255, 0, 0.3)'
    });
    setActiveMods({
      godMode: false, widgetSpin: false, mumbleMode: false,
      rainbowRoad: false, petStore: false, classicGrid: false,
      glitchMob: false, turboClick: false, matrixRain: false,
      nyanTrail: false, bigFont: false, coffeeBreak: false,
      safeMode: false, casualMode: false, darkSouls: false,
      doubleClick: false, oneShot: false, ironMan: false,
      yoloMode: false, speedDemon: false,
      mirrorWorld: false, drunkMode: false, invisibleBtn: false,
      tinyOS: false, screensaver: false, defrag: false,
      taskbarGone: false, developer: false, dialup: false
    });
    setCheckpointLevel(null);


    setRebootKey(prev => prev + 1);
    setIsBooting(true);
    setShowWelcome(true); // Force them to read the tutorial again
  };

  // 1. HARDCORE MODE STATES
  const [isHardcoreUnlocked, setIsHardcoreUnlocked] = useState(() => {
    return localStorage.getItem('fakeOS_hardcore') === 'true';
  });
  const [isHardcoreModeActive, setIsHardcoreModeActive] = useState(false);
  const [triggerBSOD, setTriggerBSOD] = useState(false);

  // 2. UNLOCK LOGIC (Add to your existing Auto-Save / Level Check effect)
  useEffect(() => {
    if (currentLevel > 50 && !isHardcoreUnlocked) {
      setIsHardcoreUnlocked(true);
      localStorage.setItem('fakeOS_hardcore', 'true');
    }
    // Keep your other localStorage.setItem calls here...
  }, [currentLevel, isHardcoreUnlocked]);

  // 1. NEW GAME+ STATES
  const [isNGPUnlocked, setIsNGPUnlocked] = useState(() => {
    return localStorage.getItem('fakeOS_ngp') === 'true';
  });
  const [isNGPActive, setIsNGPActive] = useState(false);

  // 2. UNLOCK LOGIC (Update your existing Level 50 check)
  useEffect(() => {
    if (currentLevel > 50) {
      if (!isHardcoreUnlocked) {
        setIsHardcoreUnlocked(true);
        localStorage.setItem('fakeOS_hardcore', 'true');
      }
      if (!isNGPUnlocked) {
        setIsNGPUnlocked(true);
        localStorage.setItem('fakeOS_ngp', 'true');
      }
    }
  }, [currentLevel, isHardcoreUnlocked, isNGPUnlocked]);

  // 3. WIDGET'S REVENGE: THE SABOTAGE HOOK
  useEffect(() => {
    if (!isNGPActive) return;

    const sabotageInterval = setInterval(() => {
      const actions = ['scramble', 'audio', 'glitch', 'taunt'];
      const action = actions[Math.floor(Math.random() * actions.length)];

      switch (action) {
        case 'scramble':
          if (Math.random() > 0.5) {
            updateWindow('game', { isMinimized: true });
            setWidgetMessage("Whoops, did I minimize that? My metallic finger slipped.");
          } else {
            updateWindow('taskManager', { isOpen: true, isMinimized: false });
            setWidgetMessage("You should really check your CPU usage. Just saying.");
          }
          break;
        case 'audio':
          setIsMuted(prev => !prev);
          setWidgetMessage("I control the volume now.");
          break;
        case 'glitch':
          setAppOpacity(0.2); // Ghost mode
          setWidgetMessage("Are your optical sensors failing, human?");
          setTimeout(() => setAppOpacity(1), 1000); // Snap back after 1 second
          break;
        case 'taunt':
          const taunts = [
            "Did you drop your mouse?",
            "I control the windows now.",
            "Minimizing for your protection.",
            "Are you even trying?",
            "I miss Windows 3.1. And I miss you failing.",
            "You have no power here."
          ];
          setWidgetMessage(taunts[Math.floor(Math.random() * taunts.length)]);
          break;
      }
    }, 1000); // Fires every 8 seconds

    return () => clearInterval(sabotageInterval);
  }, [isNGPActive, updateWindow]); // Add dependencies

  // Progressive sector write indicator (Floppy LED sound & visual flash)
  useEffect(() => {
    if (currentLevel === 1 && unlockedAchievements.length === 0) return;

    setIsSaving(true);
    playFloppySound(isMuted);

    const timer = setTimeout(() => setIsSaving(false), 800);
    return () => clearTimeout(timer);
  }, [currentLevel, unlockedAchievements.length]);

  // Ambient Soundtrack System Loop Manager
  useEffect(() => {
    const speedMultiplier = isHardcoreModeActive ? 1.2 : 1.0;
    startAmbientMusic(currentTheme, isMuted || !isAmbientMusicEnabled, isAmbientMusicEnabled, speedMultiplier);
    return () => stopAmbientMusic();
  }, [currentTheme, isMuted, isAmbientMusicEnabled, isHardcoreModeActive]);

  return (
    <GameContext.Provider value={{
      globalClickCount, osTime, setOsTime, isMuted, setIsMuted, batteryLevel, setBatteryLevel,
      widgetMessage, setWidgetMessage, currentLevel, setCurrentLevel,
      appOpacity, setAppOpacity, osResolution, setOsResolution,
      isStartMenuOpen, setIsStartMenuOpen,
      submitPriority, setSubmitPriority,
      rebootKey, setRebootKey,
      levelClickCount, levelTargetClicks, setLevelTargetClicks, handleGameClick,
      hintsRemaining, requestHint,
      isNGPUnlocked, isNGPActive, setIsNGPActive,

      windows, updateWindow, toggleMinimize,
      unlockedAchievements, unlockAchievement, achievementNotification,
      currentTheme, setCurrentTheme,
      gameStartTime, finalTime, isTimerRunning, resetTimer,
      isHardcoreUnlocked, isHardcoreModeActive, setIsHardcoreModeActive, triggerBSOD, setTriggerBSOD,
      isSpeedrunModeActive, setIsSpeedrunModeActive,
      isBooting, setIsBooting, showWelcome, setShowWelcome,
      maxUnlockedLevel, setMaxUnlockedLevel,
      levelsCompletedThisRun, setLevelsCompletedThisRun,
      factoryReset, masterBoot,
      isCRTEnabled, setIsCRTEnabled,
      isScanlinesEnabled, setIsScanlinesEnabled,
      playerName, setPlayerName,
      runHistory, setRunHistory,
      isAmbientMusicEnabled, setIsAmbientMusicEnabled,
      isSaving,
      customThemeColors, setCustomThemeColors,
      activeMods, setActiveMods,
      checkpointLevel, setCheckpointLevel,
      setGameStartTime, setLevelClickCount
    }}>
      {children}
    </GameContext.Provider>
  );
};

// ==========================================
// 2. DRAGGABLE WRAPPER COMPONENT
// ==========================================
const Draggable = ({ children, initialX = 0, initialY = 0, dragHandleClass, zIndex }) => {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);

  // THE FIX: Shake Engine Refs
  const shakeCountRef = useRef(0);
  const lastDirRef = useRef(0);
  const shakeTimerRef = useRef(null);
  const { unlockAchievement } = useContext(GameContext);

  const handleMouseDown = (e) => {
    const isTitleBar = e.target.closest('.win95-title');
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const edgeThickness = 15;
    const isEdge = x <= edgeThickness || x >= rect.width - edgeThickness || y <= edgeThickness || y >= rect.height - edgeThickness;

    if (!isTitleBar && !isEdge) return;
    if (e.target.closest('button, input, textarea, select, [draggable]')) return;

    setIsDragging(true);
    shakeCountRef.current = 0; // Reset shake on grab
    dragRef.current = { startX: e.clientX - position.x, startY: e.clientY - position.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const velocity = Math.abs(e.movementX) + Math.abs(e.movementY);
    if (velocity > 100 && unlockAchievement) {
      // (Optional) Retained your high-velocity check
    }

    // THE FIX: Global Aero Shake Detection!
    if (Math.abs(e.movementX) > 10) {
      const dir = Math.sign(e.movementX);
      if (dir !== lastDirRef.current) {
        lastDirRef.current = dir;
        shakeCountRef.current += 1;

        clearTimeout(shakeTimerRef.current);
        shakeTimerRef.current = setTimeout(() => {
          shakeCountRef.current = 0;
        }, 400);

        // If the window is violently shaken back and forth 6 times...
        if (shakeCountRef.current >= 6) {
          window.dispatchEvent(new Event('appWindowShaken'));
          shakeCountRef.current = 0;
        }
      }
    }

    setPosition({
      x: e.clientX - dragRef.current.startX,
      y: e.clientY - dragRef.current.startY
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      style={{ position: 'absolute', left: position.x, top: position.y, zIndex: zIndex }}
      onMouseDown={handleMouseDown}
    >
      {children}
    </div>
  );
};

// ==========================================
// 3. UI COMPONENTS
// ==========================================

// ==========================================
// META HUD (LED Dashboard)
// ==========================================
const formatTime = (ms) => {
  if (!ms) return "00:00:00.00";
  const hours = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const minutes = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
};

const MetaHUD = () => {
  const {
    globalClickCount, levelClickCount, levelTargetClicks,
    gameStartTime, isTimerRunning, finalTime,
    isSpeedrunModeActive,
    isNGPActive
  } = useContext(GameContext);

  const timerRef = useRef(null);

  const targetDisplay = (levelTargetClicks === 0 || isNGPActive) ? "∞" : levelTargetClicks;
  const isDanger = !isNGPActive && levelTargetClicks > 0 && levelClickCount >= levelTargetClicks - 1;

  // HIGH PERFORMANCE RENDER LOOP
  useEffect(() => {
    let animationFrameId;

    const updateTimerDisplay = () => {
      if (timerRef.current) {
        if (finalTime) {
          // If the game is beaten, strictly show the frozen final time
          timerRef.current.innerText = formatTime(finalTime);
        } else if (gameStartTime && isTimerRunning) {
          // Calculate exact real-time elapsed
          timerRef.current.innerText = formatTime(Date.now() - gameStartTime);
          // Recursively call the next frame
          animationFrameId = requestAnimationFrame(updateTimerDisplay);
        } else {
          // Default state before starting
          timerRef.current.innerText = "00:00:00.00";
        }
      }
    };

    if (isTimerRunning) {
      animationFrameId = requestAnimationFrame(updateTimerDisplay);
    } else {
      updateTimerDisplay(); // Render the static/frozen state once
    }

    // Cleanup loop on unmount to prevent memory leaks
    return () => cancelAnimationFrame(animationFrameId);
  }, [gameStartTime, isTimerRunning, finalTime]);

  const initialX = window.innerWidth > 250 ? window.innerWidth - 220 : 10;

  return (
    <Draggable initialX={initialX} initialY={10} zIndex={2000}>
      <div style={{ cursor: 'move', pointerEvents: 'auto' }} title="Drag to move">

        {/* Aesthetic LED Display Casing */}
        <div className="win95-in" style={{ backgroundColor: '#111', padding: '10px', border: '3px inset #444', display: 'flex', flexDirection: 'column', gap: '5px', width: '180px' }}>

          {isSpeedrunModeActive && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFD700', fontFamily: 'monospace', fontSize: '14px', textShadow: '0 0 5px #FFD700' }}>
                <span>UPTIME:</span>
                <span ref={timerRef}>00:00:00.00</span>
              </div>
              <div style={{ height: '1px', backgroundColor: '#333', margin: '2px 0' }} />
            </>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#00FF00', fontFamily: 'monospace', fontSize: '14px', textShadow: '0 0 5px #00FF00' }}>
            <span>GLOBAL:</span>
            <span>{String(globalClickCount).padStart(6, '0')}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', color: isDanger ? '#FF0000' : '#00FFFF', fontFamily: 'monospace', fontSize: '14px', textShadow: isDanger ? '0 0 5px #FF0000' : '0 0 5px #00FFFF' }}>
            <span>LEVEL:</span>
            <span>{levelClickCount} / {targetDisplay}</span>
          </div>
        </div>

      </div>
    </Draggable>
  );
};

// ==========================================
// WIDGET ASSISTANT COMPONENT (SABOTAGE ENGINE)
// ==========================================
const WidgetAssistant = () => {
  const {
    widgetMessage, setWidgetMessage, hintsRemaining, requestHint,
    unlockAchievement, currentLevel, handleGameClick, isNGPActive, isMuted,
    isHardcoreModeActive, levelTargetClicks, levelClickCount, activeMods,
    globalClickCount
  } = useContext(GameContext);

  const [pokeCount, setPokeCount] = useState(0);

  // ==========================================
  // WIDGET'S SABOTAGE ENGINE
  // ==========================================
  useEffect(() => {
    if (!isNGPActive) return;

    // THE FIX: Helper function to force React to accept external DOM changes
    const setNativeValue = (element, value) => {
      const valueSetter = Object.getOwnPropertyDescriptor(element, 'value').set;
      const prototype = Object.getPrototypeOf(element);
      const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value').set;

      if (valueSetter && valueSetter !== prototypeValueSetter) {
        prototypeValueSetter.call(element, value);
      } else {
        valueSetter.call(element, value);
      }
      element.dispatchEvent(new Event('input', { bubbles: true }));
    };

    // TRIGGER EVERY 2.5 SECONDS
    const sabotageInterval = setInterval(() => {
      // 1. Add a fake click to their counter just to waste their score!
      if (Math.random() > 0.5) {
        handleGameClick();
      }

      // 2. COMPREHENSIVE LEVEL-SPECIFIC SABOTAGES
      const level = Number(currentLevel);

      switch (level) {

        // SLIDERS & RANGES (Levels 1, 15)
        case 1:
        case 15: {
          const sliders = document.querySelectorAll('input[type="range"]');
          sliders.forEach(slider => {
            const max = slider.max || 100;
            setNativeValue(slider, Math.random() * max);
          });
          if (sliders.length > 0) setWidgetMessage("I prefer random values.");
          break;
        }

        // CHECKBOXES (Levels 2, 13, 23, 39, 41)
        case 2:
        case 13:
        case 23:
        case 39:
        case 41: {
          const checkboxes = document.querySelectorAll('input[type="checkbox"]');
          if (checkboxes.length > 0) {
            const randomBox = checkboxes[Math.floor(Math.random() * checkboxes.length)];
            randomBox.click();
            setWidgetMessage("Oops. Did I check that?");
          }
          break;
        }

        // TEXT INPUTS (Levels 3, 12, 20, 35)
        case 3:
        case 12:
        case 20:
        case 35: {
          const textInputs = document.querySelectorAll('input[type="text"]');
          if (textInputs.length > 0) {
            setNativeValue(textInputs[0], "HACKED_" + Math.floor(Math.random() * 100));
            setWidgetMessage("I'm a very fast typer.");
          }
          break;
        }

        // GRID CLICKERS & DECOYS (Levels 10, 17, 25, 36)
        case 10:
        case 17:
        case 25:
        case 36: {
          const gridItems = Array.from(document.querySelectorAll('.win95-out, .win95-in, button'))
            .filter(el => el.style.width === '40px' || el.style.width === '60px' || el.innerText === 'Submit');

          if (gridItems.length > 0) {
            gridItems[Math.floor(Math.random() * gridItems.length)].click();
            setWidgetMessage("Eeny, meeny, miny, moe.");
          }
          break;
        }

        // RADIO BUTTONS (Level 4)
        case 4: {
          const radio = document.querySelector('input[type="radio"]');
          if (radio && radio.checked) {
            radio.checked = false;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
            setWidgetMessage("Unchecked! Try again.");
          }
          break;
        }

        // THE TOOLTIP TRAP (Level 9)
        case 9: {
          // Widget despawns the tooltip right as they try to click it!
          window.dispatchEvent(new Event('sabotage_tooltip'));
          setWidgetMessage("No hints allowed! Figure it out yourself.");
          break;
        }

        // TEXTAREAS (BSOD, Source Code) (Levels 26, 50)
        case 26:
        case 50: {
          const textareas = document.querySelectorAll('textarea');
          if (textareas.length > 0) {
            setNativeValue(textareas[0], "ERROR " + textareas[0].value);
            setWidgetMessage("Injecting malicious code...");
          }
          break;
        }

        // TERMINALS (Levels 40, 44, 46)
        case 40:
        case 44:
        case 46: {
          const termInputs = document.querySelectorAll('input');
          if (termInputs.length > 0) {
            setNativeValue(termInputs[0], "format c:");
            setWidgetMessage("Let me type that for you.");
          }
          break;
        }

        // SCROLLABLE AREAS (Terms of Service) (Level 28)
        case 28: {
          const tos = document.querySelector('.win95-in');
          if (tos) {
            tos.scrollTop = 0;
            setWidgetMessage("Read it from the beginning!");
          }
          break;
        }

        // CALCULATOR & PIN PAD (Levels 33, 49)
        case 33:
        case 49: {
          const buttons = Array.from(document.querySelectorAll('button'));
          const clearBtn = buttons.find(b => b.innerText === 'C');
          if (clearBtn) {
            clearBtn.click();
            setWidgetMessage("Clearing your memory.");
          }
          break;
        }

        // RANDOM POSITION MANIPULATIONS (Levels 6, 21)
        case 6:
        case 21: {
          const moveBtn = document.querySelector('.submit-btn');
          if (moveBtn) {
            moveBtn.style.transform = `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px)`;
            setWidgetMessage("Let me just move that out of the way.");
          }
          break;
        }

        // GLOBAL FALLBACK SABOTAGE (For all other levels)
        default: {
          const mainBtn = document.querySelector('.submit-btn');
          if (mainBtn) {
            const actions = ['disable', 'move', 'hide'];
            const action = actions[Math.floor(Math.random() * actions.length)];

            if (action === 'disable') {
              const wasDisabled = mainBtn.disabled;
              mainBtn.disabled = true;
              setWidgetMessage("Hold on, I need to run an antivirus scan.");
              setTimeout(() => { mainBtn.disabled = wasDisabled; }, 4000);
            }
            else if (action === 'move') {
              mainBtn.style.transform = `scale(${Math.random() * 0.5 + 0.5}) rotate(${Math.random() * 40 - 20}deg)`;
              setWidgetMessage("This button looks better slightly crooked.");
            }
            else if (action === 'hide') {
              mainBtn.style.opacity = '0.2';
              setWidgetMessage("Where did the button go?");
              setTimeout(() => { mainBtn.style.opacity = '1'; }, 4000);
            }
          }
          break;
        }
      }
    }, 5000);

    return () => clearInterval(sabotageInterval);

    // THE FIX: Removed handleGameClick and setWidgetMessage from dependencies to stop the timer from stuttering!
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLevel, isNGPActive]);

  // THE FIX: Listen for custom Drag-and-Drop events from Level 43!
  useEffect(() => {
    const handleFriendlyFire = () => {
      unlockAchievement('friendly_fire');
      setWidgetMessage("Hey! Watch where you drop those!");
    };
    window.addEventListener('friendlyFireAchievement', handleFriendlyFire);
    return () => window.removeEventListener('friendlyFireAchievement', handleFriendlyFire);
  }, [unlockAchievement, setWidgetMessage]);

  // ==========================================
  // WIDGET UI & POKE LOGIC
  // ==========================================
  const [isDizzy, setIsDizzy] = useState(false);

  const handlePoke = () => {
    playSound('poke', isMuted);
    setIsDizzy(true);
    const timer = setTimeout(() => setIsDizzy(false), 2000);

    const remarks = [
      "Stop poking me.",
      "I am currently ruining your game.",
      "Did you know clicking randomly doesn't usually solve puzzles?",
      "Have you tried turning it off and on again?",
      "I am a highly advanced AI. Please treat me with respect."
    ];
    setWidgetMessage(remarks[pokeCount % remarks.length]);

    if (pokeCount === 9) {
      unlockAchievement('poke_bear');
    }
    setPokeCount(prev => prev + 1);
  };

  const mumbleText = (text) => {
    if (!text) return "";
    const simlish = ["soo", "sul", "gaboo", "plumbob", "sim", "yibsy", "zaz", "flarg", "bloo", "blursh", "whipna", "choba", "boobas", "shuby", "wabade"];
    return text.split(" ").map(w => {
      const cleanWord = w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
      const punc = w.substring(cleanWord.length);
      const rand = simlish[Math.floor(Math.random() * simlish.length)];
      return rand + punc;
    }).join(" ");
  };

  const getWidgetEmoji = () => {
    if (isMuted) return "😴";
    if (isDizzy) return "😵";

    const isDanger = isHardcoreModeActive && levelTargetClicks > 0 && levelClickCount >= levelTargetClicks - 1;
    if (isDanger) return "💀";

    if (activeMods.petStore) {
      const pets = ["🐶", "🐱", "🦊", "🐸", "🐹", "🦁", "🐼"];
      return pets[globalClickCount % pets.length];
    }

    if (activeMods.coffeeBreak) return "☕";
    return "👾";
  };

  return (
    <div style={{
      position: 'absolute', bottom: '60px', right: '20px', width: '250px',
      zIndex: 9999, display: 'flex', flexDirection: 'column',
      alignItems: 'flex-end', pointerEvents: 'none'
    }}>

      {/* Typewriter flicker fade in triggers on key change */}
      <div key={widgetMessage} className="speech-bubble speech-bubble-animate" style={{
        backgroundColor: 'transparent', border: '2px solid black', padding: '10px',
        borderRadius: '10px 10px 0 10px', marginBottom: '10px',
        boxShadow: '2px 2px 0px rgba(0,0,0,0.5)', pointerEvents: 'auto',
        fontFamily: '"Comic Sans MS", "Comic Sans", cursive', fontSize: '14px',
        minWidth: '150px', textAlign: 'center'
      }}>
        {activeMods.coffeeBreak
          ? "BRB... getting coffee. Widget is not available right now. ☕"
          : (activeMods.mumbleMode && !widgetMessage.includes("[SYSTEM HINT]") ? mumbleText(widgetMessage) : widgetMessage)
        }
      </div>

      <div
        id="widget-drop-zone"
        className="win95-out widget-floating"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          if (e.dataTransfer.getData('text/plain') === 'error_popup') {
            unlockAchievement('friendly_fire');
            setWidgetMessage("Hey! Watch where you drop those!");
          }
        }}
        style={{
          backgroundColor: 'transparent', padding: '5px', display: 'flex',
          flexDirection: 'column', alignItems: 'center', pointerEvents: 'auto',
          boxShadow: '2px 2px 5px rgba(0,0,0,0.5)'
        }}>
        <div className="win95-title" style={{ width: '100%', textAlign: 'center', fontSize: '10px', marginBottom: '5px' }}>
          Widget.exe
        </div>

        <div style={{
          fontSize: '40px',
          transform: pokeCount % 2 === 0 ? 'translateY(0px)' : 'translateY(-5px)',
          transition: 'transform 0.1s', cursor: 'pointer'
        }} onClick={handlePoke}>
          <div className={`${activeMods.widgetSpin ? 'widget-spinning' : ''} ${activeMods.coffeeBreak ? 'coffee-break-icon' : ''}`} style={{ display: 'inline-block' }}>
            {getWidgetEmoji()}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
          <button
            className={hintsRemaining > 0 && !activeMods.coffeeBreak ? "win95-out" : "win95-in"}
            onClick={() => {
              if (activeMods.coffeeBreak) { return; }
              if (window.confirm(`Use a hint? You only have ${hintsRemaining} left for the ENTIRE game!`)) {
                requestHint();
              }
            }}
            disabled={hintsRemaining === 0 || activeMods.coffeeBreak}
            title={activeMods.coffeeBreak ? "Widget is on break! Come back in 30s." : undefined}
            style={{
              fontSize: '10px', padding: '2px 5px',
              cursor: hintsRemaining > 0 ? 'help' : 'not-allowed',
              color: hintsRemaining === 0 ? 'gray' : 'var(--text-main)',
              fontWeight: 'bold'
            }}
          >
            Hint ({hintsRemaining}/5)
          </button>
        </div>

      </div>
    </div>
  );
};

// ==========================================
// ACHIEVEMENTS WINDOW
// ==========================================
const AchievementsWindow = () => {
  const { windows, updateWindow, unlockedAchievements } = useContext(GameContext);
  const winState = windows.achievements;

  if (!winState.isOpen) return null;

  const zLayer = winState.isPinned ? 9999 : 1150;
  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '400px',
    height: '350px'
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={200} initialY={100} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span>🏆 {winState.title}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('achievements', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('achievements', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('achievements', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('achievements', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '10px', backgroundColor: 'var(--win-bg)', flex: 1, overflowY: 'auto' }}>
            <p style={{ margin: '0 0 15px 0', fontWeight: 'bold' }}>Trophy Cabinet ({unlockedAchievements.length}/{ACHIEVEMENT_DATA.length})</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {ACHIEVEMENT_DATA
                .filter(badge => !badge.hidden || unlockedAchievements.includes(badge.id))
                .map(badge => {
                  const isUnlocked = unlockedAchievements.includes(badge.id);

                  return (
                    <div key={badge.id} className="win95-in" style={{ display: 'flex', alignItems: 'center', padding: '10px', backgroundColor: isUnlocked ? '#FFFFCC' : '#e0e0e0', color: '#000' }}>
                      <div style={{
                        fontSize: '32px',
                        marginRight: '15px',
                        // THE SILHOUETTE TRICK:
                        color: isUnlocked ? 'inherit' : 'transparent',
                        textShadow: isUnlocked ? 'none' : '0 0 0 #888'
                      }}>
                        {badge.icon}
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                          {isUnlocked ? badge.title : "???"}
                        </div>
                        <div style={{ fontSize: '12px', fontStyle: isUnlocked ? 'normal' : 'italic', color: isUnlocked ? '#000' : '#555' }}>
                          {isUnlocked ? badge.desc : "Hidden Requirement"}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

          </div>
        </div>
      </Draggable>
    </div>
  );
};

// ==========================================
// ACHIEVEMENT TOAST NOTIFICATION
// ==========================================
const AchievementToast = () => {
  const { achievementNotification } = useContext(GameContext);

  if (!achievementNotification) return null;

  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 10000,
      animation: 'slideDown 0.5s ease-out'
    }}>
      <style>{`
        @keyframes slideDown { from { top: -100px; opacity: 0; } to { top: 20px; opacity: 1; } }
      `}</style>

      <div className="win95-out" style={{ backgroundColor: '#FFD700', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.5)', border: '2px solid #B8860B' }}>
        <div style={{ fontSize: '32px' }}>🏆</div>
        <div>
          <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#000' }}>ACHIEVEMENT UNLOCKED!</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#000' }}>{achievementNotification.title}</div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// FATAL BSOD COMPONENT (Hardcore Mode Wipe)
// ==========================================
const FatalBSOD = () => {
  const { factoryReset, setTriggerBSOD, setIsHardcoreModeActive, isMuted } = useContext(GameContext);

  useEffect(() => {
    playSound('error', isMuted);

    // 4-second delay of dread, then complete data wipe.
    const crashTimer = setTimeout(() => {
      factoryReset(); // Resets to Level 1
      setIsHardcoreModeActive(false); // Turn off Hardcore so they don't instantly wipe again by accident
      setTriggerBSOD(false); // Remove the BSOD overlay
    }, 4000);

    return () => clearTimeout(crashTimer);
  }, [factoryReset, setTriggerBSOD, setIsHardcoreModeActive, isMuted]);

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: '#0000AA', color: '#FFFFFF',
      fontFamily: "'VT323', monospace", fontSize: '24px',
      padding: '50px', boxSizing: 'border-box', zIndex: 999999,
      display: 'flex', flexDirection: 'column', cursor: 'none'
    }}>
      <p>*** STOP: FATAL HARDCORE OVERRIDE</p>
      <br />
      <p>System memory corrupted by excessive clicks.</p>
      <p>A fatal exception has occurred at 0x00000050 in LOCKDOWN.SYS.</p>
      <br />
      <p>Dumping physical memory...</p>
      <p style={{ color: 'red', fontWeight: 'bold' }}>Formatting complete system save data...</p>
      <br />
      <p className="blink">Please wait...</p>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .blink { animation: blink 1s infinite; }
      `}</style>
    </div>
  );
};

// ==========================================
// TASKBAR COMPONENT
// ==========================================
const Taskbar = () => {
  const { osTime, setOsTime, isMuted, setIsMuted, batteryLevel, setBatteryLevel, windows, toggleMinimize, isStartMenuOpen, setIsStartMenuOpen, setRebootKey, isSaving, activeMods } = useContext(GameContext);

  const handleBatteryDrop = (e) => {
    if (e.dataTransfer.getData('text/plain') === 'energy') {
      setBatteryLevel(100);
    }
  };

  // NEW: Advances the OS time by 1 hour every click
  const handleClockClick = () => {
    let [time, period] = osTime.split(' ');
    let [hour, minute] = time.split(':');
    hour = parseInt(hour, 10);

    hour += 1;

    if (hour === 12) {
      // Flip AM to PM or PM to AM at 12
      period = period === 'AM' ? 'PM' : 'AM';
    } else if (hour > 12) {
      // Reset to 1 after 12
      hour = 1;
    }

    setOsTime(`${hour}:${minute} ${period}`);
  };

  return (
    <div className="taskbar win95-out" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: 10000, display: activeMods?.taskbarGone ? 'none' : 'flex', boxSizing: 'border-box' }}>
      <div
        className={`start-btn win95-out ${isStartMenuOpen ? 'active' : ''}`}
        onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
        style={{ cursor: 'pointer', padding: '2px 8px', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}
      >
        <span style={{ marginRight: '6px', fontSize: '16px' }}>🪟</span> Start
      </div>

      <div className="taskbar-apps" style={{ display: 'flex', gap: '5px', flex: 1, overflowX: 'auto' }}>
        {/* Dynamically map over open windows */}
        {Object.entries(windows).map(([key, win]) => {
          if (!win.isOpen) return null;
          return (
            <div
              key={key}
              className={win.isMinimized ? "taskbar-app win95-out" : "taskbar-app win95-in"}
              onClick={() => toggleMinimize(key)}
              style={{ padding: '2px 10px', cursor: 'pointer', backgroundColor: win.isMinimized ? '#C0C0C0' : '#e0e0e0', minWidth: '100px', display: 'flex', alignItems: 'center' }}
            >
              {win.title}
            </div>
          );
        })}
      </div>

      <div className="system-tray win95-in" style={{ display: 'flex', gap: '10px', padding: '2px 10px', alignItems: 'center' }}>
        {/* The 💾 floppy disk LED indicator */}
        <span
          title={isSaving ? "Writing to Sector..." : "Auto-Save System Active"}
          style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'help' }}
        >
          💾
          <div
            className={isSaving ? "floppy-led-writing" : ""}
            style={{
              width: '6px', height: '6px', borderRadius: '50%',
              backgroundColor: isSaving ? '#00FF00' : '#004400',
              transition: 'background-color 0.2s',
              border: '1px solid black'
            }}
          />
        </span>

        <span
          title="Battery"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleBatteryDrop}
          style={{ cursor: 'help' }}
        >
          {batteryLevel < 20 ? '🪫' : '🔋'} {batteryLevel}%
        </span>
        <span
          title="Volume"
          onClick={() => setIsMuted(!isMuted)}
          style={{ cursor: 'pointer' }}
        >
          {isMuted ? '🔇' : '🔊'}
        </span>

        {/* THE FIX: Added onClick to make the clock interactive! */}
        <span
          title="Click to adjust time"
          onClick={handleClockClick}
          style={{ cursor: 'pointer', userSelect: 'none', backgroundColor: 'transparent', padding: '0 5px' }}
        >
          {osTime}
        </span>
      </div>
    </div>
  );
};

// UPDATED: DesktopIcon Component
// UPDATED: DesktopIcon Component
const DesktopIcon = ({ label, icon, x, y, onDoubleClick, onDropTarget, isSelected, onClick }) => {
  return (
    <Draggable initialX={x} initialY={y}>
      <div
        onClick={(e) => { e.stopPropagation(); onClick(); }} // THE FIX: Handle single clicks
        onDoubleClick={onDoubleClick}
        onDragOver={(e) => { if (onDropTarget) e.preventDefault(); }}
        onDrop={onDropTarget}
        draggable={label !== 'Recycle Bin'}
        onDragStart={(e) => e.dataTransfer.setData('text/plain', `icon_${label}`)}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '80px', cursor: 'pointer', padding: '5px' }}
      >
        <span style={{
          fontSize: '2.5rem',
          filter: isSelected ? 'drop-shadow(0 0 5px rgba(255,255,255,0.5))' : 'none'
        }}>{icon}</span>

        {/* THE FIX: Classic dark blue highlight with dotted border when selected! */}
        <span style={{
          marginTop: '2px', textAlign: 'center', fontSize: '12px', padding: '1px 4px',
          color: isSelected ? 'white' : 'var(--text-main)',
          backgroundColor: isSelected ? '#000080' : 'transparent',
          border: isSelected ? '1px dotted white' : '1px solid transparent',
        }}>
          {label}
        </span>
      </div>
    </Draggable>
  );
};

// ==========================================
// PUZZLE LEVELS (1 - 10)
// ==========================================

const Level1 = ({ onSuccess }) => {
  const [r, setR] = useState(255);
  const [g, setG] = useState(255);
  const [b, setB] = useState(255);

  // Calculate if the background is dark enough to reveal the button
  const isDark = r < 50 && g < 50 && b < 50;

  return (
    <div style={{ backgroundColor: `rgb(${r},${g},${b})`, width: '100%', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', padding: '10px', boxSizing: 'border-box' }}>

      {/* Change text color to white when background gets dark so it stays readable */}
      <p style={{ color: isDark ? 'white' : 'black' }}>
        Adjust the background to find the button.
      </p>

      <label style={{ color: isDark ? 'white' : 'black' }}>
        R: <input type="range" min="0" max="255" value={r} onChange={(e) => setR(e.target.value)} />
      </label>
      <label style={{ color: isDark ? 'white' : 'black' }}>
        G: <input type="range" min="0" max="255" value={g} onChange={(e) => setG(e.target.value)} />
      </label>
      <label style={{ color: isDark ? 'white' : 'black' }}>
        B: <input type="range" min="0" max="255" value={b} onChange={(e) => setB(e.target.value)} />
      </label>

      {/* The Ghost Button */}
      <button
        onClick={onSuccess}
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',

          /* The Fix: Force the button to be completely invisible until 'isDark' is true */
          opacity: isDark ? 1 : 0,
          pointerEvents: 'auto', // Still lets lucky players click it even if it's invisible!

          /* Standard button styles once revealed */
          backgroundColor: '#C0C0C0',
          color: 'black',
          border: '2px solid white',
          borderBottomColor: 'black',
          borderRightColor: 'black',
          padding: '10px 20px',
          cursor: 'pointer'
        }}
      >
        Submit
      </button>
    </div>
  );
};

const Level2 = ({ onSuccess }) => {
  const [boxes, setBoxes] = useState([false, false, false, false, false]);

  const toggleBox = (index) => {
    const newBoxes = [...boxes];
    newBoxes[index] = !newBoxes[index]; // Toggle clicked
    if (index > 0) newBoxes[index - 1] = !newBoxes[index - 1]; // Toggle left
    if (index < 4) newBoxes[index + 1] = !newBoxes[index + 1]; // Toggle right
    setBoxes(newBoxes);
  };

  const allChecked = boxes.every(b => b === true);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>Lights Out: Turn them all on.</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
        {boxes.map((isChecked, i) => (
          <input key={i} type="checkbox" checked={isChecked} onChange={() => toggleBox(i)} style={{ transform: 'scale(1.5)' }} />
        ))}
      </div>
      <button className="submit-btn" disabled={!allChecked} onClick={onSuccess}>Submit</button>
    </div>
  );
};

const Level3 = ({ onSuccess }) => {
  const [val, setVal] = useState("");

  const handleKeyDown = (e) => {
    // Allow control keys (like Backspace, Ctrl+C, Ctrl+V) to pass through normally
    if (e.ctrlKey || e.metaKey || e.key.length > 1) return;

    e.preventDefault();

    // The Fix: Instead of doing nothing, scramble their typing with random glitch characters!
    const glitchChars = ["#", "@", "%", "&", "!", "?", "*", "X"];
    const randomChar = glitchChars[Math.floor(Math.random() * glitchChars.length)];
    setVal(prev => prev + randomChar);
  };

  return (
    <div style={{ padding: '20px' }}>

      {/* The Fix: We add 'userSelect: text' here to override the global CSS and allow highlighting! */}
      <p style={{ userSelect: 'text', WebkitUserSelect: 'text' }}>
        ENTER THE PASSWORD TO CONTINUE.
      </p>

      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={(e) => {
          e.preventDefault();
          // Grab the text from their clipboard and paste it in
          setVal(e.clipboardData.getData('Text'));
        }}
        style={{ padding: '5px', width: '200px', marginBottom: '10px', fontFamily: 'inherit' }}
      />
      <br />

      {/* Make sure we check against the exact word */}
      <button className="submit-btn" disabled={val !== "PASSWORD"} onClick={onSuccess}>
        Submit
      </button>
    </div>
  );
};

const Level4 = ({ onSuccess }) => {
  const [pos, setPos] = useState({ top: 50, left: 100 });
  const [checked, setChecked] = useState(false);

  const flee = () => {
    if (checked) return;
    setPos({
      top: Math.random() * 150 + 20,
      left: Math.random() * 250 + 20
    });
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <p style={{ padding: '10px' }}>Catch the radio button!</p>
      <label
        style={{ position: 'absolute', top: `${pos.top}px`, left: `${pos.left}px`, padding: '10px', cursor: 'pointer' }}
        onMouseEnter={flee}
      >
        <input
          type="radio"
          checked={checked}
          onChange={() => setChecked(true)}
        /> Enable Submit
      </label>

      <div style={{ position: 'absolute', bottom: '10px', left: '10px' }}>
        <button className="submit-btn" disabled={!checked} onClick={onSuccess}>Submit</button>
      </div>
    </div>
  );
};

const Level5 = ({ onSuccess, setWidgetMessage }) => {
  const [disabled, setDisabled] = useState(false);
  const timerRef = useRef(null);

  const handleClick = (e) => {
    if (disabled) return;

    // e.detail tracks native rapid clicks (1 = single, 2 = double)
    if (e.detail === 2) {
      clearTimeout(timerRef.current);
      onSuccess();
    } else if (e.detail === 1) {
      // Start a very tight 200ms timer on the first click
      timerRef.current = setTimeout(() => {
        setDisabled(true);
        if (setWidgetMessage) {
          setWidgetMessage("Too slow. Double-click required. Reset the system!");
        }
      }, 200);
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>You must be very decisive to proceed. No half-measures.</p>

      {/* THE FIX: Wrapped both buttons in a div and pushed them down with marginTop */}
      <div style={{ marginTop: '80px' }}>

        <button
          className="submit-btn"
          disabled={disabled}
          onClick={handleClick}
        >
          Submit
        </button>

        {/* When resetting, the state is cleared completely, and e.detail starts fresh! */}
        {disabled && (
          <button
            className="win95-out"
            style={{ marginTop: '20px', display: 'block', margin: '20px auto 0 auto', padding: '5px 15px', cursor: 'pointer' }}
            onClick={() => setDisabled(false)}
          >
            Reset
          </button>
        )}

      </div>
    </div>
  );
};

const Level6 = ({ onSuccess }) => {
  const [scale, setScale] = useState(1);
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    // Calculate distance from mouse to the center of the button
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);

    // If mouse is within 200px, start shrinking it. Max shrink is 0.05 (tiny!)
    if (distance < 200) {
      const newScale = Math.max(0.02, distance / 200);
      setScale(newScale);
    } else {
      setScale(1);
    }
  };

  return (
    <div onMouseMove={handleMouseMove} style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <p style={{ padding: '10px' }}>It gets nervous when you approach.</p>

      <button
        ref={buttonRef}
        className="submit-btn"
        onClick={onSuccess}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
          transition: 'transform 0.1s ease-out'
        }}
      >
        Submit
      </button>
    </div>
  );
};

const Level7 = ({ onSuccess, setWidgetMessage }) => {
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(0);
  const [p3, setP3] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setP1(v => (v + 2) % 100), 50);  // Fast
    const t2 = setInterval(() => setP2(v => (v + 1) % 100), 50);  // Medium
    const t3 = setInterval(() => setP3(v => (v + 0.5) % 100), 50); // Slow
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3); };
  }, []);

  const attemptSubmit = () => {
    if (p1 > 50 && p2 > 50 && p3 > 50) {
      onSuccess();
    } else {
      setWidgetMessage("Sync required! All bars must be over 50%.");
    }
  };

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p>Synchronize systems.</p>
      <progress value={p1} max="100" style={{ width: '100%' }}></progress>
      <progress value={p2} max="100" style={{ width: '100%' }}></progress>
      <progress value={p3} max="100" style={{ width: '100%' }}></progress>
      <button className="submit-btn" onClick={attemptSubmit} style={{ marginTop: '10px' }}>Submit</button>
    </div>
  );
};

const Level8 = ({ onSuccess }) => {
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [timeText, setTimeText] = useState("10 seconds");
  const [phase, setPhase] = useState('loading'); // 'loading', 'stuck', 'complete'
  const containerRef = useRef(null);

  // 1. THE HIDDEN SKIP EVENT LISTENER
  useEffect(() => {
    const handleSkip = () => {
      setProgress(95);
      setTimeText("39 years, 4 months");
      setPhase('stuck');
    };
    window.addEventListener('force_stuck', handleSkip);
    return () => window.removeEventListener('force_stuck', handleSkip);
  }, []);

  // 2. THE PSYCHOLOGICAL TIMER
  useEffect(() => {
    if (phase !== 'loading') return;

    let currentProg = 0;
    const timeStages = [
      { p: 10, t: "9 seconds" },
      { p: 20, t: "8 seconds" },
      { p: 30, t: "7 seconds" },
      { p: 40, t: "6 seconds" },
      { p: 50, t: "5 seconds" },
      { p: 60, t: "4 seconds" },
      { p: 70, t: "3 seconds" },
      { p: 80, t: "2 seconds" },
      { p: 90, t: "1 second" },
      { p: 91, t: "1 minute" },
      { p: 92, t: "45 minutes" },
      { p: 93, t: "14 hours" },
      { p: 94, t: "3 days" },
      { p: 94.5, t: "8 months" },
      { p: 94.8, t: "12 years" },
      { p: 95, t: "39 years, 4 months" }
    ];

    const interval = setInterval(() => {
      currentProg += 1;
      setProgress(currentProg);

      // Grab the appropriate fake time remaining
      const stage = [...timeStages].reverse().find(s => currentProg >= s.p);
      if (stage) setTimeText(stage.t);

      // Freeze at 95%
      if (currentProg >= 95) {
        setPhase('stuck');
        clearInterval(interval);
      }
    }, 700); // 700ms per percent = roughly 28 seconds of agonizing waiting!

    return () => clearInterval(interval);
  }, [phase]);

  // 3. THE DRAG MECHANIC
  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let newProg = ((e.clientX - rect.left) / rect.width) * 100;

      if (newProg < 95) newProg = 95; // Prevent dragging backwards!
      if (newProg >= 100) {
        newProg = 100;
        setPhase('complete');
        setTimeText("0 seconds");
        setIsDragging(false);
      }
      setProgress(newProg);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const isComplete = phase === 'complete';

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', height: '100%', userSelect: 'none' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
        <span style={{ fontSize: '32px', filter: 'drop-shadow(2px 2px 0px #888)' }}>💿</span>
        <div>
          <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Installing Submit.exe...</div>
          <div style={{ fontSize: '12px', marginTop: '4px' }}>
            Estimated time remaining: {timeText}
          </div>
        </div>
      </div>

      {/* The Segmented Retro Progress Bar */}
      <div
        ref={containerRef}
        className="win95-in"
        style={{ height: '24px', backgroundColor: '#fff', position: 'relative', marginBottom: '5px' }}
      >
        <div style={{
          width: `${progress}%`,
          height: '100%',
          // THE FIX: This CSS perfectly recreates the blocky 90s progress bar!
          backgroundImage: 'linear-gradient(to right, #000080 85%, transparent 85%)',
          backgroundSize: '14px 100%',
          position: 'relative'
        }}>

          {/* The Invisible Drag Handle */}
          {phase === 'stuck' && (
            <div
              onMouseDown={() => setIsDragging(true)}
              style={{ position: 'absolute', right: -10, top: 0, bottom: 0, width: '20px', zIndex: 10 }}
            />
          )}

          {/* Subtle Visual Grip Lines */}
          {phase === 'stuck' && (
            <div style={{
              position: 'absolute', right: 0, top: 0, bottom: 0, width: '8px',
              background: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.3) 2px, rgba(255,255,255,0.3) 4px)',
              pointerEvents: 'none'
            }} />
          )}
        </div>
      </div>

      <div style={{ textAlign: 'right', fontSize: '12px', marginBottom: 'auto' }}>
        {Math.floor(progress)}% Complete
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '30px', borderTop: '2px solid var(--win-border-dark)', paddingTop: '15px' }}>
        <button className="win95-out" disabled style={{ padding: '6px 20px' }}>Cancel</button>
        <button className="submit-btn" disabled={!isComplete} onClick={onSuccess}>Submit</button>
      </div>
    </div>
  );
};

const Level9 = ({ onSuccess }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const hoverTimer = useRef(null);

  const handleMouseEnter = () => {
    // If it's already showing, don't restart the timer
    if (showTooltip) return;

    // Start the 2-second patience timer
    hoverTimer.current = setTimeout(() => {
      setShowTooltip(true);
    }, 5000);
  };

  const handleMouseLeave = () => {
    // If they leave the button BEFORE 2 seconds, cancel the timer!
    clearTimeout(hoverTimer.current);
  };

  // NGP Sabotage Listener: Widget hides the tooltip!
  useEffect(() => {
    const handleSabotage = () => setShowTooltip(false);
    window.addEventListener('sabotage_tooltip', handleSabotage);
    return () => window.removeEventListener('sabotage_tooltip', handleSabotage);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative' }}>
      <p style={{ marginBottom: '20px', fontWeight: 'bold' }}>Wait for instructions.</p>

      {/* Wrapper to track hover state */}
      <div
        style={{ position: 'relative' }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button className="submit-btn" disabled>
          Submit
        </button>

        {/* The Fake Windows 95 Tooltip */}
        {showTooltip && (
          <div
            onClick={onSuccess}
            style={{
              position: 'absolute',
              top: '110%',
              left: '50%',
              backgroundColor: '#FFFFCC', // Classic pale yellow
              border: '1px solid black',
              padding: '3px 6px',
              fontSize: '11px',
              fontFamily: 'sans-serif',
              color: 'black',
              cursor: 'pointer', // The giveaway that it's clickable!
              whiteSpace: 'nowrap',
              boxShadow: '2px 2px 3px rgba(0,0,0,0.3)',
              zIndex: 100,
              // Mild pulse to draw their eye to it
              animation: 'pulse 1.5s infinite'
            }}
          >
            Click me instead.
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

const Level10 = ({ onSuccess, setWidgetMessage }) => {
  const [unlocked, setUnlocked] = useState(false);

  const errorClick = () => setWidgetMessage("BZZZT! Incorrect image.");

  return (
    <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p style={{ textAlign: 'center', marginBottom: '10px' }}>
        Select all squares with <span onClick={() => setUnlocked(true)}>stoplights</span> to unlock.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 60px)', gap: '5px', marginBottom: '15px' }}>
        {['🚲', '🚶', '🌉', '🚲', '🌉', '🚶', '🚶', '🚲', '🌉'].map((emoji, i) => (
          <div key={i} onClick={errorClick} className="win95-out" style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', cursor: 'pointer', backgroundColor: 'white' }}>
            {emoji}
          </div>
        ))}
      </div>

      <button className="submit-btn" disabled={!unlocked} onClick={onSuccess}>Submit</button>
    </div>
  );
};

// ==========================================
// PUZZLE LEVELS (11 - 20)
// ==========================================

const Level11 = ({ onSuccess }) => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: 'black', overflow: 'hidden', cursor: 'crosshair' }}
    >
      {/* The Darkness Overlay with a Flashlight hole */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10,
        background: `radial-gradient(circle 20px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, rgba(0,0,0,0.98) 100%)`
      }}></div>

      <p style={{ color: 'var(--text-main)', padding: '10px', margin: 0 }}>Power outage. Find the emergency override.</p>

      {/* The hidden button */}
      <button className="submit-btn" onClick={onSuccess} style={{ position: 'absolute', top: '95%', left: '2.5%', transform: 'translate(-50%, -50%)', width: '3px', height: '2px', padding: 0, fontSize: 0, zIndex: 5, color: 'var(--text-main)', backgroundColor: 'var(--text-main)', border: 'none', cursor: 'crosshair' }}>
        Submit
      </button>
    </div>
  );
};

const Level12 = ({ onSuccess }) => {
  const { globalClickCount } = useContext(GameContext);
  const [inputVal, setInputVal] = useState("");

  const handleSubmit = (e) => {
    // Prevent this specific click from bubbling up to the document's global click listener!
    // This ensures the final click to submit doesn't ruin your exact count.
    if (e && e.nativeEvent) {
      e.nativeEvent.stopPropagation();
    }
    onSuccess();
  };

  return (
    <div style={{ padding: '20px' }}>
      <p>Verify Global Interaction Index to proceed.</p>

      <input
        type="text"
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        style={{ marginBottom: '15px' }}
      />
      <br />

      <button
        className="submit-btn"
        disabled={inputVal !== globalClickCount.toString()}

        // The Fix: We use onMouseDown instead of onClick!
        // This fires instantly before the global listener can ruin the count.
        onMouseDown={handleSubmit}

        // Keep keyboard accessibility just in case a player uses 'Tab' and 'Enter'
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleSubmit(e);
        }}
      >
        Submit
      </button>
    </div>
  );
};

const Level13 = ({ onSuccess }) => {
  // UPGRADE: We are using a 5x5 grid now (25 switches) to make a perfect arrow
  const [switches, setSwitches] = useState(Array(25).fill(false));

  // The correct indices that form the > shape and the middle line
  const targetPattern = [2, 8, 10, 11, 12, 13, 14, 18, 22];

  const toggleSwitch = (index) => {
    const newSwitches = [...switches];
    newSwitches[index] = !newSwitches[index];
    setSwitches(newSwitches);
  };

  const isSolved = switches.every((isOn, i) =>
    targetPattern.includes(i) ? isOn : !isOn
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px' }}>
      <p>Point the way forward.</p>

      {/* UPDATE: gridTemplateColumns is now repeat(5) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 30px)', gap: '10px', marginBottom: '20px' }}>
        {switches.map((isOn, i) => (
          <input
            key={i}
            type="checkbox"
            checked={isOn}
            onChange={() => toggleSwitch(i)}
            style={{ transform: 'scale(1.5)', cursor: 'pointer' }}
          />
        ))}
      </div>

      <button className="submit-btn" disabled={!isSolved} onClick={onSuccess}>
        Submit
      </button>
    </div>
  );
};

const Level14 = ({ onSuccess }) => {
  const [modalPos, setModalPos] = useState({ x: 10, y: 30 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);

  const startDrag = (e) => {
    setIsDragging(true);
    dragRef.current = { startX: e.clientX - modalPos.x, startY: e.clientY - modalPos.y };
  };
  const onDrag = (e) => {
    if (!isDragging) return;
    setModalPos({ x: e.clientX - dragRef.current.startX, y: e.clientY - dragRef.current.startY });
  };
  const endDrag = () => setIsDragging(false);

  return (
    <div
      style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
      onMouseMove={onDrag} onMouseUp={endDrag} onMouseLeave={endDrag}
    >
      {/* The REAL Submit Button, hidden in the background */}
      <div style={{ position: 'absolute', top: '100px', left: '150px' }}>
        <button className="submit-btn" onClick={onSuccess}>Submit</button>
      </div>

      {/* The massive Fake Error Modal */}
      <div className="win95-out" style={{
        position: 'absolute', top: `${modalPos.y}px`, left: `${modalPos.x}px`,
        width: '90%', height: '80%', backgroundColor: '#C0C0C0', zIndex: 50
      }}>
        <div className="win95-title" onMouseDown={startDrag} style={{ cursor: 'move', backgroundColor: 'red' }}>
          FATAL ERROR: System Failure
        </div>
        <div style={{ padding: '20px', textAlign: 'center', display: 'flex', flexDirection: 'column', height: '100%' }}>
          <h2>🚨 ERROR 0x000000 🚨</h2>
          <p>The Submit button could not be rendered due to a catastrophic system override.</p>
          <button className="submit-btn" onClick={() => alert("BEEP! Error not resolved.")} style={{ marginTop: 'auto', alignSelf: 'center' }}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

const Level15 = ({ onSuccess }) => {
  const [sliderVal, setSliderVal] = useState("5.0");

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>Set the value exactly to Pi to continue.</p>

      <input
        type="range" min="1" max="10" step="0.1"
        value={parseFloat(sliderVal) || 5}
        onChange={(e) => setSliderVal(e.target.value)}
        style={{ width: '80%' }}
      />

      <div style={{ margin: '20px 0' }}>
        Current Value:
        {/* The trick: it's not text, it's an editable number input styled to look like text! */}
        <input
          type="number"
          value={sliderVal}
          onChange={(e) => setSliderVal(e.target.value)}
          style={{
            border: 'none', background: 'transparent', fontFamily: 'inherit',
            fontSize: '16px', fontWeight: 'bold', width: '60px', marginLeft: '5px'
          }}
        />
      </div>

      <button className="submit-btn" disabled={sliderVal !== "3.14"} onClick={onSuccess}>Submit</button>
    </div>
  );
};

const Level16 = ({ onSuccess }) => {
  const [isSpinning, setIsSpinning] = useState(true);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', position: 'relative' }}>
      <style>
        {`
          @keyframes spin { 100% { transform: rotate(360deg); } }
          .spinner {
            width: 150px; height: 150px; border: 15px solid #C0C0C0; 
            border-top: 15px solid #000080; border-radius: 50%;
            animation: spin 1s linear infinite; position: absolute; z-index: 20;
          }
        `}
      </style>

      {/* The Spinner overlay */}
      {isSpinning && (
        <>
          <div className="spinner"></div>
          {/* The tiny invisible Pause button in the exact center */}
          <div
            onClick={() => setIsSpinning(false)}
            style={{ position: 'absolute', width: '20px', height: '20px', zIndex: 30, borderRadius: '50%' }}
          ></div>
        </>
      )}

      <button className="submit-btn" disabled={isSpinning} onClick={onSuccess} style={{ zIndex: 10 }}>
        Submit
      </button>
    </div>
  );
};

const Level17 = ({ onSuccess, setWidgetMessage }) => {
  const [realIndex, setRealIndex] = useState(Math.floor(Math.random() * 50));
  const buttonsArray = Array.from({ length: 50 });
  const { unlockAchievement } = useContext(GameContext);
  const [usedMouse, setUsedMouse] = useState(false);

  const handleInteraction = (e, isReal) => {
    // In React, e.detail counts how many times the mouse was clicked.
    // If e.detail is 0, it means the button was triggered by the Keyboard (Enter/Space)!
    if (e.detail > 0) {
      // The player used their mouse. Punish them!
      setUsedMouse(true);
      setWidgetMessage("SECURITY LOCKDOWN");
      setRealIndex(Math.floor(Math.random() * 50)); // Shuffle!
    } else if (e.detail === 0 && isReal) {
      if (!usedMouse) unlockAchievement('pacifist_run');
      // The player used the keyboard on the correct button.
      onSuccess();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '10px', boxSizing: 'border-box' }}>

      <p style={{ margin: '0 0 15px 0', fontWeight: 'bold' }}>
        Find the real button. <br />
        <span style={{ color: 'red', fontSize: '12px' }}>Warning: Mouse drivers are currently corrupted.</span>
      </p>

      {/* Grid of identical clones */}
      <div className="win95-in" style={{ flex: 1, overflowY: 'auto', backgroundColor: 'white', padding: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>

          {buttonsArray.map((_, i) => {
            const isReal = i === realIndex;

            return (
              <button
                key={i}

                // THE SECRET WEAPON:
                // -1 removes the fake buttons from keyboard navigation entirely.
                // 0 puts the real button in the keyboard's path.
                tabIndex={isReal ? 0 : -1}

                onClick={(e) => handleInteraction(e, isReal)}

                // Classic 90s button styling (100% identical for all of them)
                style={{
                  backgroundColor: '#C0C0C0',
                  padding: '8px 16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  border: '2px solid',
                  borderColor: '#FFF #000 #000 #FFF', // Standard outward bevel
                  outlineOffset: '-4px' // Makes the Tab-focus dotted line look like Windows 95!
                }}
              >
                Submit
              </button>
            );
          })}

        </div>
      </div>

    </div>
  );
};

const Level18 = ({ onSuccess }) => {
  const { osTime } = useContext(GameContext);

  // Parse the fake OS time string (e.g., "4:00 AM")
  const [time, period] = osTime.split(' ');
  const hour = parseInt(time.split(':')[0], 10);

  // The logic: It must be AM, and the hour must be between 4 and 11.
  const isAwake = period === 'AM' && hour >= 4 && hour <= 11;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ fontSize: '40px', marginBottom: '10px' }}>
        {isAwake ? '😳' : '😴'}
      </div>

      <p style={{ fontWeight: 'bold', textAlign: 'center', padding: '0 20px' }}>
        {isAwake
          ? "IT'S AWAKE! Quick, proceed before noon!"
          : "Zzz... the button is sleeping."
        }
      </p>

      <button
        className="submit-btn"
        disabled={!isAwake}
        onClick={onSuccess}
        style={{ marginTop: '10px', transform: isAwake ? 'scale(1.2)' : 'scale(1)', transition: 'transform 0.2s' }}
      >
        Submit
      </button>
    </div>
  );
};

const Level19 = ({ onSuccess, setWidgetMessage }) => {
  const words = ["Sumbit", "Submti", "Suboot", "Submit", "Sumbat", "S1bmit", "Sumb1t"];
  const [wordIndex, setWordIndex] = useState(0);
  const [isFrozen, setIsFrozen] = useState(false);

  // Rapidly cycle the words every 150 milliseconds
  useEffect(() => {
    // THE FIX: Stop the cycle completely if the player finds the hidden freeze switch!
    if (isFrozen) return;

    const timer = setInterval(() => {
      setWordIndex(Math.floor(Math.random() * words.length));
    }, 150);
    return () => clearInterval(timer);
  }, [words.length, isFrozen]);

  const handleClick = () => {
    if (words[wordIndex] === "Submit" || isFrozen) {
      onSuccess();
    } else {
      setWidgetMessage(`Error: You clicked "${words[wordIndex]}". Wait for the correct decryption!`);
    }
  };

  // THE HIDDEN MECHANIC: Click the word 'corrupted' to fix the data stream
  const fixStream = () => {
    setIsFrozen(true);
    setWordIndex(words.indexOf("Submit")); // Lock the array index exactly on "Submit"
    if (setWidgetMessage) setWidgetMessage("Diagnostic override accepted. Stream stabilized.");
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

      <p style={{ margin: '0 0 20px 0' }}>
        Data stream{' '}
        <span
          onClick={fixStream}
          style={{
            color: isFrozen ? 'green' : 'inherit',
            fontWeight: isFrozen ? 'bold' : 'normal',
            transition: 'color 0.3s'
          }}
        >
          {isFrozen ? "repaired" : "corrupted"}
        </span>
        . Wait for the perfect alignment.
      </p>

      <button
        className="submit-btn"
        onClick={handleClick}
        style={{
          width: '120px',
          fontFamily: 'monospace',
          fontSize: '18px',
          // Give it a subtle green glow if they solve it the hidden way
          boxShadow: isFrozen ? '0 0 10px #00FF00' : 'none',
          backgroundColor: isFrozen ? '#e8ffe8' : '#C0C0C0'
        }}
      >
        {isFrozen ? "Submit" : words[wordIndex]}
      </button>

    </div>
  );
};

const Level20 = ({ onSuccess }) => {
  const [font, setFont] = useState("Wingdings, Webdings, fantasy"); // Fallbacks included
  const [menuOpen, setMenuOpen] = useState(false);
  const [captchaInput, setCaptchaInput] = useState("");

  const secretWord = "OVERRIDE";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Fake Menu Bar */}
      <div style={{ display: 'flex', backgroundColor: '#C0C0C0', borderBottom: '1px solid #000', padding: '2px 5px' }}>
        <span style={{ padding: '0 8px', cursor: 'default' }}>File</span>
        <span style={{ padding: '0 8px', cursor: 'default' }}>Edit</span>
        <div style={{ position: 'relative' }}>
          <span style={{ padding: '0 8px', cursor: 'pointer' }} onClick={() => setMenuOpen(!menuOpen)}>Font</span>
          {menuOpen && (
            <div className="win95-out" style={{ position: 'absolute', top: '100%', left: 0, backgroundColor: '#C0C0C0', zIndex: 100, display: 'flex', flexDirection: 'column' }}>
              <span style={{ padding: '2px 10px', cursor: 'pointer' }} onClick={() => { setFont("Wingdings, Webdings, fantasy"); setMenuOpen(false); }}>Wingdings</span>
              <span style={{ padding: '2px 10px', cursor: 'pointer' }} onClick={() => { setFont("Arial, sans-serif"); setMenuOpen(false); }}>Arial</span>
            </div>
          )}
        </div>
      </div>

      {/* Level Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <p>Complete the CAPTCHA to prove humanity.</p>

        {/* Wavy Captcha Box */}
        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          border: '2px inset #fff',
          fontSize: '36px',
          fontFamily: font,
          letterSpacing: '5px',
          textShadow: '2px 2px 4px gray',
          userSelect: 'none'
        }}>
          {secretWord}
        </div>

        <input
          type="text"
          value={captchaInput}
          onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
          placeholder="Type letters here"
        />

        <button className="submit-btn" disabled={captchaInput !== secretWord} onClick={onSuccess}>
          Submit
        </button>
      </div>
    </div>
  );
};


// ==========================================
// PUZZLE LEVELS (21 - 30)
// ==========================================

const Level21 = ({ onSuccess }) => {
  const [cleanliness, setCleanliness] = useState(0); // 0 to 100
  const [isGracePeriod, setIsGracePeriod] = useState(false);

  // The Timer & Decay Mechanic
  useEffect(() => {
    // If the glass is fully clean, give them a 2-second window to click!
    if (isGracePeriod) {
      const timer = setTimeout(() => {
        setIsGracePeriod(false);
        setCleanliness(85); // Instantly drop cleanliness so they have to scrub again!
      }, 500);
      return () => clearTimeout(timer);
    }

    // Otherwise, the grime is constantly regenerating
    const decayTimer = setInterval(() => {
      setCleanliness(prev => Math.max(0, prev - 5));
    }, 100);
    return () => clearInterval(decayTimer);
  }, [isGracePeriod]);

  const handleScrub = (e) => {
    if (isGracePeriod) return; // Ignore scrubbing if it's already perfectly clean

    // Calculate mouse velocity. Slow movements do nothing!
    const speed = Math.abs(e.movementX) + Math.abs(e.movementY);
    if (speed > 15) {
      setCleanliness(prev => {
        const next = prev + 5;
        if (next >= 100) {
          setIsGracePeriod(true); // Trigger the 2-second window!
          return 100;
        }
        return next;
      });
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p style={{ zIndex: 20, pointerEvents: 'none', background: 'rgba(255,255,255,0.9)', padding: '5px', border: '1px solid black', fontWeight: 'bold' }}>
        Heavy bio-grime detected. VIGOROUS and CONTINUOUS scrubbing required.
      </p>

      {/* Progress Bar */}
      <div style={{ width: '80%', height: '15px', backgroundColor: '#000', zIndex: 20, marginTop: '10px', border: '2px inset #fff' }}>
        <div style={{ width: `${cleanliness}%`, height: '100%', backgroundColor: isGracePeriod ? '#00FF00' : 'red', transition: 'width 0.1s linear' }} />
      </div>

      {/* The Dirty Glass */}
      {!isGracePeriod && (
        <div
          onMouseMove={handleScrub}
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: `rgba(50, 60, 50, ${1 - cleanliness / 100})`,
            backdropFilter: `blur(${15 - (cleanliness / 100) * 15}px)`,
            zIndex: 10,
            cursor: 'crosshair'
          }}
        ></div>
      )}

      {/* Submit Button */}
      <button
        className="submit-btn"
        disabled={!isGracePeriod}
        onClick={onSuccess}
        style={{ zIndex: 1, marginTop: '60px', transform: 'scale(1.5)', cursor: isGracePeriod ? 'pointer' : 'default' }}
      >
        Submit
      </button>
    </div>
  );
};

const Level22 = ({ onSuccess }) => {
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Text is white on white background. User must highlight it to read! */}
      <p style={{ color: 'white', fontSize: '18px', userSelect: 'text' }}>
        To proceed, click here to <span onClick={onSuccess}>Submit</span>.
      </p>
    </div>
  );
};

const Level23 = ({ onSuccess }) => {
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Enter' && held) onSuccess();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [held, onSuccess]);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <p>Hold the connection.</p>
      <input
        type="checkbox"
        checked={held}
        readOnly // Prevents default click toggle
        onMouseDown={() => setHeld(true)}
        onMouseUp={() => setHeld(false)}
        onMouseLeave={() => setHeld(false)}
        style={{ transform: 'scale(2)', cursor: 'pointer' }}
      />
      <button className="submit-btn" disabled>Submit</button>
    </div>
  );
};

const Level24 = ({ onSuccess }) => {
  const { batteryLevel, setBatteryLevel } = useContext(GameContext);

  useEffect(() => {
    setBatteryLevel(1); // Drain battery on mount
    return () => setBatteryLevel(100); // Restore on unmount just in case
  }, [setBatteryLevel]);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p>System power critical. Find a charging port.</p>

      <div
        draggable
        onDragStart={(e) => e.dataTransfer.setData('text/plain', 'energy')}
        style={{ fontSize: '40px', cursor: 'grab', margin: '20px 0' }}
      >
        ⚡
      </div>

      <button className="submit-btn" disabled={batteryLevel < 100} onClick={onSuccess}>
        Submit
      </button>
    </div>
  );
};

const Level25 = ({ onSuccess }) => {
  useEffect(() => {
    const handleWin = () => onSuccess();
    window.addEventListener('level25Solved', handleWin);
    return () => window.removeEventListener('level25Solved', handleWin);
  }, [onSuccess]);

  return (
    <div style={{ padding: '20px', position: 'relative', height: '100%', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      <p style={{ width: '100%', margin: '0 0 10px 0' }}>Lower the noise.</p>
      {/* Generate 15 fake buttons */}
      {Array.from({ length: 15 }).map((_, i) => (
        <button key={i} className="submit-btn" disabled style={{ opacity: 0.5 }}>Submit</button>
      ))}
    </div>
  );
};

const Level26 = ({ onSuccess }) => {
  // The classic, terrifying BSOD text
  const initialText = `*** STOP: 0x00000050 (0xFD3094C2,0x00000001,0xFBFE7617,0x00000000)

A fatal system error has locked the Submit protocol.

The problem seems to be caused by the following file:
LOCKDOWN.SYS

If this is the first time you've seen this error screen,
restart your computer. If this screen appears again, follow
these steps:

Remove the offending file to restore functionality.`;

  const [text, setText] = useState(initialText);

  // The puzzle is solved the moment the user backspaces/deletes the fake file name!
  const isSolved = !text.includes("LOCKDOWN.SYS");

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#0000AA' }}>

      {!isSolved ? (
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck="false" // Hides the red squiggly lines that would give away the text box!
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'transparent',
            color: '#FFF',
            border: 'none',
            outline: 'none',
            resize: 'none',
            fontFamily: "'VT323', monospace", // Ensure your App.css still has this font imported!
            fontSize: '18px',
            padding: '20px',
            boxSizing: 'border-box',

            // THE ULTIMATE TRICK: Force the standard mouse pointer so they don't realize they can type
            cursor: 'default',
            overflow: 'hidden'
          }}
        />
      ) : (
        <div className="win95-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', backgroundColor: 'white' }}>
          <p style={{ color: 'green', fontWeight: 'bold', fontSize: '20px', marginBottom: '20px' }}>
            Threat neutralized. System restored.
          </p>
          <button className="submit-btn" onClick={onSuccess}>Submit</button>
        </div>
      )}

    </div>
  );
};

const Level27 = ({ onSuccess }) => {
  const [folder, setFolder] = useState("C:");

  useEffect(() => {
    const handleWin = () => onSuccess();
    window.addEventListener('widgetDeleted', handleWin);
    return () => window.removeEventListener('widgetDeleted', handleWin);
  }, [onSuccess]);

  const readMemo = () => {
    alert("MEMO TO ADMIN:\nThe widget.exe file has been corrupted.");
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '10px' }}>
      <div className="win95-in" style={{ backgroundColor: 'white', flex: 1, padding: '10px' }}>
        <p style={{ margin: '0 0 10px 0', borderBottom: '1px solid black' }}>Path: {folder}</p>

        {folder === "C:" && (
          <>
            <div style={{ cursor: 'pointer', marginBottom: '5px' }} onDoubleClick={() => setFolder("C:/Windows")}>📁 Windows</div>
            <div style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }} onDoubleClick={readMemo}>📄 readme.txt</div>
          </>
        )}

        {folder === "C:/Windows" && (
          <>
            <div style={{ cursor: 'pointer', marginBottom: '5px' }} onDoubleClick={() => setFolder("C:")}>🔙 Back</div>
            <div style={{ cursor: 'pointer' }} onDoubleClick={() => setFolder("C:/Windows/System32")}>📁 System32</div>
          </>
        )}

        {folder === "C:/Windows/System32" && (
          <>
            <div style={{ cursor: 'pointer', marginBottom: '5px' }} onDoubleClick={() => setFolder("C:/Windows")}>🔙 Back</div>
            <div
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', 'widget.exe')}
              style={{ cursor: 'grab', padding: '2px', backgroundColor: '#000080', color: 'white', width: 'fit-content' }}
            >
              ⚙️ widget.exe
            </div>
          </>
        )}
      </div>
      <button className="submit-btn" disabled style={{ marginTop: '10px', alignSelf: 'center' }}>Submit</button>
    </div>
  );
};

const Level28 = ({ onSuccess }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '10px' }}>
      <p style={{ fontWeight: 'bold' }}>Please agree to the Terms of Service.</p>

      <div className="win95-in" style={{ flex: 1, overflowY: 'scroll', backgroundColor: 'white', padding: '10px', fontSize: '12px', lineHeight: '1.5' }}>
        <p>1. ACCEPTANCE OF TERMS</p>
        <p>By accessing this fake OS, you agree to be bound by these Terms of Service. If you do not agree, do not press any key.</p>
        <p>2. USER OBLIGATIONS</p>
        <p>You must not attempt to use logic or reason while navigating these levels. Doing so will only result in frustration.</p>
        <p>3. INDEMNIFICATION</p>
        <p>You agree to indemnify and hold harmless the developer from any broken mice, keyboards, or monitors resulting from rage-quitting.</p>
        <br /><br /><br /><br />
        <p>4. MISCELLANEOUS</p>
        <p>To confirm you have read this document in its entirety, please press <span onClick={onSuccess} >Any</span> key to proceed.</p>
        <br /><br /><br /><br /><br />
      </div>

      <button className="submit-btn" disabled style={{ marginTop: '10px', alignSelf: 'center' }}>Submit</button>
    </div>
  );
};

const Level29 = ({ onSuccess, setWidgetMessage }) => {
  const [grid, setGrid] = useState([null, null, null, null]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [allPieces] = useState(() => [
    { id: 'tl', label: 'Su', style: { borderTop: '2px solid #FFF', borderLeft: '2px solid #FFF' } },
    { id: 'tr', label: 'bmit', style: { borderTop: '2px solid #FFF', borderRight: '2px solid #000' } },
    { id: 'bl', label: '\u00A0', style: { borderLeft: '2px solid #FFF', borderBottom: '2px solid #000' } },
    { id: 'br', label: '\u00A0', style: { borderRight: '2px solid #000', borderBottom: '2px solid #000' } },
    { id: 'f1', label: 'Su', style: { borderLeft: '2px solid #FFF', borderBottom: '2px solid #000' } },
    { id: 'f2', label: 'bnit', style: { borderTop: '2px solid #FFF', borderRight: '2px solid #000' } },
    { id: 'f3', label: '\u00A0', style: { borderTop: '2px solid #000', borderLeft: '2px solid #000' } },
    { id: 'f4', label: 'mit', style: { borderRight: '2px solid #000', borderBottom: '2px solid #000' } }
  ].sort(() => Math.random() - 0.5));

  const scatterCoords = [
    { x: 20, y: 30 }, { x: 120, y: 30 }, { x: 240, y: 30 }, { x: 340, y: 30 },
    { x: 20, y: 220 }, { x: 120, y: 220 }, { x: 240, y: 220 }, { x: 340, y: 220 }
  ];

  const handleDrop = (e, index) => {
    if (isAnalyzing) return;
    e.preventDefault();
    const pieceId = e.dataTransfer.getData('text/plain');
    const newGrid = [...grid];
    const oldIndex = newGrid.indexOf(pieceId);
    if (oldIndex !== -1) newGrid[oldIndex] = null;
    newGrid[index] = pieceId;
    setGrid(newGrid);
  };

  const handleRemove = (index) => {
    if (isAnalyzing) return;
    const newGrid = [...grid];
    newGrid[index] = null;
    setGrid(newGrid);
  };

  useEffect(() => {
    const isFull = grid.every(p => p !== null);
    if (isFull && !isAnalyzing) {
      setIsAnalyzing(true);
      const isSolved = grid[0] === 'tl' && grid[1] === 'tr' && grid[2] === 'bl' && grid[3] === 'br';
      if (isSolved) {
        setTimeout(onSuccess, 500);
      } else {
        setTimeout(() => {
          if (setWidgetMessage) setWidgetMessage("Corrupted sector. Check the spelling and the 3D borders!");
          setGrid([null, null, null, null]);
          setIsAnalyzing(false);
        }, 800);
      }
    }
  }, [grid, isAnalyzing, onSuccess, setWidgetMessage]);

  return (
    <div style={{ position: 'relative', height: '100%', padding: '10px' }}>
      <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>Drive highly fragmented.</p>

      {/* THE REFINEMENT: Added a clear hint so it isn't just guesswork */}
      <p style={{ fontSize: '11px', color: '#000080', margin: '0 0 20px 0' }}>
        Hint: A perfect button has white highlights on the Top/Left, and black shadows on the Bottom/Right.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '40px 40px', gridTemplateRows: '20px 20px', gap: '0px', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', boxShadow: isAnalyzing ? '0 0 10px red' : 'none', transition: 'box-shadow 0.2s' }}>
        {[0, 1, 2, 3].map(i => {
          const piece = allPieces.find(p => p.id === grid[i]);
          return (
            <div key={i} onDragOver={e => { if (!isAnalyzing) e.preventDefault(); }} onDrop={e => handleDrop(e, i)} onClick={() => handleRemove(i)}
              style={{ width: '40px', height: '20px', border: piece ? 'none' : '1px dashed #888', backgroundColor: piece ? '#C0C0C0' : 'transparent', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: (piece && !isAnalyzing) ? 'pointer' : 'default', fontSize: '14px', fontWeight: 'bold', boxSizing: 'border-box', ...piece?.style }}
            >
              {piece ? piece.label : ''}
            </div>
          );
        })}
      </div>

      {allPieces.map((p, i) => {
        if (grid.includes(p.id)) return null;
        return (
          <div key={p.id} draggable={!isAnalyzing} onDragStart={e => e.dataTransfer.setData('text/plain', p.id)}
            style={{ position: 'absolute', top: `${scatterCoords[i].y}px`, left: `${scatterCoords[i].x}px`, width: '40px', height: '20px', backgroundColor: '#C0C0C0', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: isAnalyzing ? 'not-allowed' : 'grab', fontSize: '14px', fontWeight: 'bold', boxSizing: 'border-box', ...p.style }}
          >
            {p.label}
          </div>
        );
      })}
    </div>
  );
};

const Level30 = ({ onSuccess, setWidgetMessage }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', padding: '10px' }}>

      {/* THE FIX: The letter 't' is now the real draggable payload! */}
      <p style={{ fontSize: '18px' }}>
        Slide the piece to comple<span
          draggable
          onDragStart={e => e.dataTransfer.setData('text/plain', 'the_missing_t')}
        >t</span>e.
      </p>

      <div style={{ width: '200px', height: '100px', border: '1px solid black', position: 'relative', marginBottom: '30px', overflow: 'hidden', backgroundColor: '#e0e0e0' }}>
        <div
          onDragOver={e => e.preventDefault()}
          onDrop={() => setWidgetMessage("Invalid human. Nice try.")}
          style={{ position: 'absolute', right: '10px', top: '25px', width: '50px', height: '50px', border: '2px dashed gray' }}
        />

        {/* THE DECOY: This piece is useless now */}
        <div
          draggable
          onDragStart={e => e.dataTransfer.setData('text/plain', 'decoy_piece')}
          className="win95-out"
          style={{ position: 'absolute', left: '10px', top: '25px', width: '50px', height: '50px', backgroundColor: '#008080', cursor: 'grab', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: '10px' }}
        >
          🧩
        </div>
      </div>

      <button
        className="submit-btn"
        disabled
        onDragOver={e => e.preventDefault()}
        onDrop={(e) => {
          const data = e.dataTransfer.getData('text/plain');
          if (data === 'the_missing_t') onSuccess();
          else if (data === 'decoy_piece') setWidgetMessage("A puzzle piece? Where does that even fit?");
        }}
        style={{ padding: '20px 40px', fontSize: '20px' }}
      >
        Submi_
      </button>
    </div>
  );
};

// ==========================================
// PUZZLE LEVELS (31 - 40)
// ==========================================

const Level31 = ({ onSuccess }) => {
  const [state, setState] = useState('normal');
  const [folderName, setFolderName] = useState("Secret_Data");
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0, visible: false });

  const handleContextMenu = (e) => {
    e.preventDefault();
    setMenuPos({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY, visible: true });
  };

  const handleRenameSubmit = (e) => {
    if (e.key === 'Enter') {
      if (folderName.endsWith('.zip')) setState('zipped');
      else setState('normal');
      setMenuPos({ ...menuPos, visible: false });
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }} onClick={() => setMenuPos({ ...menuPos, visible: false })}>

      {/* THE HINT: A clear memo note */}
      <div style={{ position: 'absolute', top: 10, left: 10, backgroundColor: '#FFFFCC', padding: '5px', border: '1px solid #CCCC99', fontSize: '12px', boxShadow: '2px 2px 4px rgba(0,0,0,0.2)', transform: 'rotate(-2deg)' }}>
        <b>Memo:</b> <br />
        Extract the contents<br />of the file.
      </div>

      {state !== 'extracted' && (
        <div onContextMenu={handleContextMenu} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', position: 'relative', marginTop: '40px' }}>
          <div style={{ fontSize: '64px' }}>{state === 'zipped' ? '🗜️' : '📁'}</div>
          {state === 'renaming' ? (
            <input autoFocus value={folderName} onChange={(e) => setFolderName(e.target.value)} onKeyDown={handleRenameSubmit} style={{ width: '120px', textAlign: 'center' }} />
          ) : (
            <span style={{ backgroundColor: '#000080', color: 'white', padding: '2px 5px' }}>{folderName}</span>
          )}
        </div>
      )}

      {state === 'extracted' && <button className="submit-btn" onClick={onSuccess}>Submit</button>}

      {menuPos.visible && (
        <div className="win95-out" style={{ position: 'absolute', top: menuPos.y, left: menuPos.x, backgroundColor: '#C0C0C0', zIndex: 100, display: 'flex', flexDirection: 'column', width: '120px' }}>
          <div className="win95-title" style={{ fontSize: '10px' }}>Options</div>
          {state !== 'zipped' && <div style={{ padding: '5px', cursor: 'pointer' }} onClick={() => setState('renaming')}>Rename</div>}
          {state === 'zipped' && <div style={{ padding: '5px', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => { setState('extracted'); setMenuPos({ ...menuPos, visible: false }); }}>Extract Here</div>}
        </div>
      )}
    </div>
  );
};

const Level32 = ({ onSuccess }) => {
  const [cursorPct, setCursorPct] = useState({ x: 10, y: 10 });
  const [isHovering, setIsHovering] = useState(false);
  const [hasWon, setHasWon] = useState(false);

  // THE FIX: Track position with a Ref so we don't put onSuccess inside a setState callback!
  const posRef = useRef({ x: 10, y: 10 });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (hasWon) return;

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();

      let { x, y } = posRef.current;
      const speed = 5;

      if (e.key === 'ArrowUp') y -= speed;
      if (e.key === 'ArrowDown') y += speed;
      if (e.key === 'ArrowLeft') x -= speed;
      if (e.key === 'ArrowRight') x += speed;

      x = Math.max(0, Math.min(100, x));
      y = Math.max(0, Math.min(100, y));

      // Update the ref and the visual state
      posRef.current = { x, y };
      setCursorPct({ x, y });

      const hovering = (x > 35 && x < 65 && y > 35 && y < 65);
      setIsHovering(hovering);

      // Trigger the win safely outside of a React state update!
      if ((e.key === ' ' || e.key === 'Enter') && hovering) {
        setHasWon(true);
        onSuccess();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSuccess, hasWon]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', cursor: 'none', backgroundColor: '#e8e8e8', overflow: 'hidden' }}>
      <p style={{ margin: '10px', cursor: 'none', textAlign: 'center' }}>Mouse deactivated. Use arrow keys + Spacebar.</p>
      <div style={{ position: 'absolute', top: `${cursorPct.y}%`, left: `${cursorPct.x}%`, fontSize: '4px', zIndex: 100, pointerEvents: 'none', transform: 'translate(-50%, -50%)' }}>.</div>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
        <button className="submit-btn" style={{ cursor: 'none', backgroundColor: isHovering ? '#d4d2d2' : '#C0C0C0' }}>Submit</button>
      </div>
    </div>
  );
};

const Level33 = ({ onSuccess }) => {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [shattered, setShattered] = useState(false);
  const { unlockAchievement } = useContext(GameContext);

  const handleNum = (n) => {
    const newDisplay = display === "0" ? n : display + n;
    setDisplay(newDisplay);
    if (newDisplay === "80085") unlockAchievement('immature_math');
  };

  const handleOp = (operator) => {
    setPrev(display);
    setDisplay("0");
    setOp(operator);
  };

  const calculate = () => {
    const a = parseFloat(prev);
    const b = parseFloat(display);

    if (op === '/' && b === 0) {
      setShattered(true);
      return;
    }

    // THE FIX: Define the 'res' variable so the calculator works again!
    let res = "0";
    if (op === '+') res = (a + b).toString();
    if (op === '-') res = (a - b).toString();
    if (op === '*') res = (a * b).toString();
    if (op === '/') res = (a / b).toString();

    setDisplay(res);
    if (res === "80085") unlockAchievement('immature_math');
  };

  if (shattered) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <p style={{ color: 'red', fontWeight: 'bold', fontSize: '20px', textShadow: '1px 1px 0 black' }}>MATH ERROR: Reality Compromised</p>
        <button className="submit-btn" onClick={onSuccess}>Submit</button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <button className="submit-btn" disabled style={{ position: 'absolute', zIndex: 1 }}>Submit</button>
      <div className="win95-out" style={{ padding: '15px', backgroundColor: '#C0C0C0', zIndex: 10, width: '200px' }}>
        <div className="win95-in" style={{ backgroundColor: 'white', textAlign: 'right', padding: '5px', fontSize: '24px', marginBottom: '10px', fontFamily: 'monospace', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
          {display}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 40px)', gap: '5px' }}>
          {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'].map(btn => (
            <button
              key={btn}
              onClick={() => {
                if (btn === 'C') { setDisplay('0'); setPrev(null); setOp(null); }
                else if (btn === '=') calculate();
                else if (['/', '*', '-', '+'].includes(btn)) handleOp(btn);
                else handleNum(btn);
              }}
              className="win95-out"
              style={{ fontWeight: 'bold', cursor: 'pointer', padding: '5px' }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};


const Level34 = ({ onSuccess }) => {
  const [deleted, setDeleted] = useState(false);
  const [trashPos, setTrashPos] = useState({ x: 100, y: 0 });

  // THE FIX: Chaotic, erratic movement across both X and Y axes
  useEffect(() => {
    let animationFrameId;
    const animate = () => {
      const t = Date.now() / 1000;
      // Multiplying intersecting sine/cosine waves creates a fast, buzzing figure-8 path!
      const x = 120 + Math.sin(t * 5) * 90 + Math.cos(t * 8) * 40;
      const y = 20 + Math.sin(t * 7) * 20;

      setTrashPos({ x, y });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
      {!deleted ? (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 50, display: 'flex', flexDirection: 'column', padding: '20px', boxSizing: 'border-box' }}>
          <div className="win95-out" style={{ padding: '20px', textAlign: 'center', backgroundColor: '#C0C0C0' }}>
            <h2>Privacy Policy</h2>
            <p style={{ fontSize: '18px' }}>
              We value your privacy. Accept our <span draggable onDragStart={(e) => e.dataTransfer.setData('text', 'cookie')} style={{ cursor: 'grab', color: 'blue', textDecoration: 'underline', fontWeight: 'bold', display: 'inline-block' }}>Cookies</span> to continue.
            </p>
            <button className="submit-btn" disabled>Accept All</button>
          </div>

          {/* THE FIX: The Erratic Trash Can */}
          <div style={{ marginTop: 'auto', position: 'relative', height: '100px' }}>
            <div
              onDragOver={e => e.preventDefault()}
              onDrop={e => { if (e.dataTransfer.getData('text') === 'cookie') setDeleted(true); }}
              style={{
                position: 'absolute',
                left: `${trashPos.x}px`,
                top: `${trashPos.y}px`,
                fontSize: '48px',
                cursor: 'pointer',
                filter: 'drop-shadow(2px 2px 0px white)'
              }}
            >
              🗑️
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <button className="submit-btn" onClick={onSuccess}>Submit</button>
        </div>
      )}
    </div>
  );
};

const Level35 = ({ onSuccess }) => {
  const [val, setVal] = useState("");

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <p>Identify the Administrator to proceed.</p>
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Who is helping you?"
        style={{ padding: '5px', marginBottom: '20px', textAlign: 'center' }}
      />
      <br />
      <button className="submit-btn" disabled={val.trim().toLowerCase() !== 'widget'} onClick={onSuccess}>
        Submit
      </button>
    </div>
  );
};

const Level36 = ({ onSuccess }) => {
  // 3x3 Lights Out Game
  const [grid, setGrid] = useState([false, true, false, true, false, true, false, true, false]);

  const toggle = (index) => {
    const newGrid = [...grid];
    const toggleCell = (i) => { if (i >= 0 && i < 9) newGrid[i] = !newGrid[i]; };

    toggleCell(index); // Target
    if (index % 3 !== 0) toggleCell(index - 1); // Left
    if (index % 3 !== 2) toggleCell(index + 1); // Right
    toggleCell(index - 3); // Top
    toggleCell(index + 3); // Bottom

    setGrid(newGrid);
  };

  const isSolved = grid.every(cell => cell === true);

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p style={{ marginBottom: '20px' }}>Bypass the firewall node. Turn all lights ON.</p>

      {!isSolved ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 40px)', gap: '5px' }}>
          {grid.map((isOn, i) => (
            <div
              key={i} onClick={() => toggle(i)}
              className={isOn ? 'win95-in' : 'win95-out'}
              style={{ width: '40px', height: '40px', backgroundColor: isOn ? '#00FF00' : '#888', cursor: 'pointer' }}
            />
          ))}
        </div>
      ) : (
        <button className="submit-btn" onClick={onSuccess} style={{ transform: 'scale(1.5)' }}>Submit</button>
      )}
    </div>
  );
};

const Level37 = ({ onSuccess }) => {
  const { osResolution } = useContext(GameContext);

  // Safe check with fallback
  const currentRes = osResolution || "144p";
  const isHD = currentRes === "1080p";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', padding: '20px', textAlign: 'center' }}>

      <p style={{ filter: isHD ? 'none' : 'blur(3px)', transition: 'filter 0.5s' }}>
        Hardware configuration mismatch. <br /> Display quality insufficient for interaction. <br />
      </p>

      <button
        className="submit-btn"
        onClick={isHD ? onSuccess : undefined}
        style={{
          filter: isHD ? 'none' : 'blur(10px)',
          pointerEvents: isHD ? 'auto' : 'none',
          marginTop: '20px',
          transform: 'scale(1.5)',
          transition: 'filter 0.5s'
        }}
      >
        Submit
      </button>
    </div>
  );
};

const Level38 = ({ onSuccess }) => {
  const containerRef = useRef(null);
  const [invCursor, setInvCursor] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [angle, setAngle] = useState(0);

  // The Animation Loop: Creates the continuous orbital rotation
  useEffect(() => {
    let animationFrameId;
    const animate = () => {
      setAngle(prev => (prev + 0.02) % (Math.PI * 2));
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Continuous Collision Detection: Even if the mouse is still, 
  // check if the orbiting button crashes into the fake cursor!
  useEffect(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate exact button position
    const btnX = centerX + Math.cos(angle) * 120;
    const btnY = centerY + Math.sin(angle) * 120;

    // Use Pythagorean theorem to find the distance between fake cursor and button
    const dist = Math.hypot(invCursor.x - btnX, invCursor.y - btnY);
    setIsHovered(dist < 50); // 50px target radius
  }, [angle, invCursor]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const realX = e.clientX - rect.left;
    const realY = e.clientY - rect.top;

    // Invert coordinates and save them
    setInvCursor({ x: rect.width - realX, y: rect.height - realY });
  };

  // THE FIX: The click event is now handled by the entire window, not the button!
  const handleContainerClick = () => {
    if (isHovered) {
      onSuccess();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onClick={handleContainerClick}
      style={{ width: '100%', height: '100%', position: 'relative', cursor: 'none', backgroundColor: '#e8e8e8', overflow: 'hidden' }}
    >
      <p style={{ textAlign: 'center', color: 'red', fontWeight: 'bold', paddingTop: '10px', pointerEvents: 'none' }}>
        SENSORS INVERTED & TARGET MOBILE
      </p>

      {/* The Fake Inverted Cursor */}
      <div style={{ position: 'absolute', top: invCursor.y, left: invCursor.x, fontSize: '24px', zIndex: 100, pointerEvents: 'none', transform: 'translate(-50%, -50%)' }}>
        🖱️
      </div>

      {/* Orbiting Button Wrapper */}
      <div style={{
        position: 'absolute',
        left: `calc(50% + ${Math.cos(angle) * 120}px)`,
        top: `calc(50% + ${Math.sin(angle) * 120}px)`,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none' // THE FIX: Prevent the real mouse from accidentally blocking clicks
      }}>
        <button
          className="submit-btn"
          style={{
            cursor: 'none',
            backgroundColor: isHovered ? '#00FF00' : '#C0C0C0',
            boxShadow: isHovered ? '0 0 15px #00FF00' : 'none',
            transition: 'background-color 0.1s'
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

const Level39 = ({ onSuccess }) => {
  const [locks, setLocks] = useState([false, false, false, false, false]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 0.1), 50);
    return () => clearInterval(interval);
  }, []);

  const handleBoxClick = (index, currentY) => {
    // Math.sin ranges from -1 to 1. 
    // Apex is when the box is highest up (-1 * amplitude)
    // Our math: 50 + sin * 40. Apex Y is roughly 10.
    if (currentY <= 20) {
      const newLocks = [...locks];
      newLocks[index] = true;
      setLocks(newLocks);
    } else {
      const newLocks = [...locks];
      newLocks[index] = false;
      setLocks(newLocks);
    }
  };

  const isSolved = locks.every(l => l === true);

  return (
    <div style={{ position: 'relative', height: '100%', padding: '10px' }}>
      <p>Lock the waves at their absolute peak.</p>

      <div style={{ position: 'relative', height: '120px', marginTop: '20px', borderBottom: '1px dashed #888' }}>
        {[0, 1, 2, 3, 4].map(i => {
          // Calculate exact Y position
          const y = locks[i] ? 10 : 50 + Math.sin(tick + i) * 40;

          return (
            <input
              key={i}
              type="checkbox"
              checked={locks[i]}
              readOnly
              onClick={() => handleBoxClick(i, y)}
              style={{
                position: 'absolute',
                left: `${20 + i * 60}px`,
                top: `${y}px`,
                transform: 'scale(1.5)',
                cursor: 'pointer'
              }}
            />
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
        <button className="submit-btn" disabled={!isSolved} onClick={onSuccess}>Submit</button>
      </div>
    </div>
  );
};

const Level40 = ({ onSuccess, setWidgetMessage }) => {
  const [history, setHistory] = useState([
    "Microsoft(R) Windows 95",
    "(C)Copyright Microsoft Corp 1981-1995.",
    "",
    "C:\\> SYSTEM FAILURE.",
    "C:\\> GUI OFFLINE. MANUAL OVERRIDE REQUIRED."
  ]);
  const [input, setInput] = useState("");

  const { unlockAchievement } = useContext(GameContext);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, `C:\\>${input}`];

      if (cmd === "submit" || cmd === "run submit" || cmd === "submit.exe") {
        newHistory.push("EXECUTING SUBMIT PROTOCOL...");
        setHistory(newHistory);
        setInput("");
        // Win!
        setTimeout(() => onSuccess(), 1000);
      } else if (cmd === "help") {
        newHistory.push("Available commands: DIR, CLS, HELP, SUBMIT.EXE");
        setHistory(newHistory);
        setInput("");
      } else if (cmd === "dir") {
        newHistory.push(" Volume in drive C has no label", " Directory of C:\\", " SUBMIT.EXE    14,032 bytes", " 1 File(s)");
        setHistory(newHistory);
        setInput("");
      } else if (cmd === "cls") {
        setHistory([]);
        setInput("");
      } else if (cmd === "format c:" || cmd === "del *.*") {
        unlockAchievement('reckless_admin');
        newHistory.push("ACCESS DENIED: Destructive command logged.");
        setHistory(newHistory);
        setInput("");
      } else {
        newHistory.push(`Bad command or file name`);
        setHistory(newHistory);
        setInput("");
        if (setWidgetMessage) setWidgetMessage("Try typing 'help'...");
      }
    }
  };

  return (
    <div style={{
      backgroundColor: 'black', color: '#c0c0c0',
      fontFamily: "'VT323', monospace", fontSize: '18px',
      width: '100%', height: '100%', padding: '10px',
      boxSizing: 'border-box', overflowY: 'auto',
      cursor: 'text'
    }}>
      {history.map((line, i) => (
        <div key={i}>{line}</div>
      ))}

      <div style={{ display: 'flex', marginTop: '5px' }}>
        <span>C:\&gt;</span>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          onKeyDown={handleCommand}
          style={{
            backgroundColor: 'transparent', color: '#c0c0c0', border: 'none', outline: 'none',
            fontFamily: "'VT323', monospace", fontSize: '18px', flex: 1, marginLeft: '5px'
          }}
        />
      </div>
    </div>
  );
};

// ==========================================
// PUZZLE LEVELS (41 - 50)
// ==========================================

const Level41 = ({ onSuccess, setWidgetMessage }) => {
  const [boxes, setBoxes] = useState(Array(9).fill(false));
  const [timeLeft, setTimeLeft] = useState(null);

  // The brutal 3-second timer
  useEffect(() => {
    if (timeLeft === null) return;
    if (timeLeft <= 0) {
      setWidgetMessage("Safe mode boot failed. Too slow.");
      setBoxes(Array(9).fill(false)); // Reset all boxes
      setTimeLeft(null); // Reset timer
      return;
    }
    const timer = setTimeout(() => setTimeLeft(prev => prev - 0.1), 100);
    return () => clearTimeout(timer);
  }, [timeLeft, setWidgetMessage]);

  const handleCheck = (index) => {
    if (timeLeft === null) setTimeLeft(5.0); // Start timer on first click

    const newBoxes = [...boxes];
    newBoxes[index] = true;
    setBoxes(newBoxes);

    if (newBoxes.every(b => b === true)) {
      setTimeLeft(null); // Stop timer, they won!
    }
  };

  const isSolved = boxes.every(b => b === true);

  return (
    <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p style={{ fontWeight: 'bold' }}>Safe Mode Boot Sequence. Engage all switches.</p>

      {/* Visual countdown bar */}
      <div style={{ width: '80%', height: '10px', backgroundColor: '#e0e0e0', border: '1px solid black', marginBottom: '20px' }}>
        <div style={{ height: '100%', backgroundColor: timeLeft && timeLeft < 1 ? 'red' : '#000080', width: `${timeLeft === null ? 100 : (timeLeft / 5) * 100}%`, transition: 'width 0.1s linear' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 40px)', gap: '15px', marginBottom: '20px' }}>
        {boxes.map((isChecked, i) => (
          <input
            key={i} type="checkbox" checked={isChecked} onChange={() => handleCheck(i)} disabled={isSolved}
            style={{ transform: 'scale(2)', cursor: 'pointer' }}
          />
        ))}
      </div>

      <button className="submit-btn" disabled={!isSolved} onClick={onSuccess}>Submit</button>
    </div>
  );
};

const Level42 = ({ onSuccess }) => {
  const { submitPriority } = useContext(GameContext);
  const isSlow = submitPriority === "Low";

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <p style={{ padding: '10px' }}>Process CPU usage is at 100%. Button moving too fast.</p>

      <style>
        {`
          @keyframes erraticspeed {
            0% { top: 10%; left: 10%; }
            25% { top: 80%; left: 80%; }
            50% { top: 10%; left: 80%; }
            75% { top: 80%; left: 10%; }
            100% { top: 10%; left: 10%; }
          }
        `}
      </style>

      <button
        className="submit-btn"
        onClick={onSuccess}
        tabIndex={-1}
        style={{
          position: 'absolute',
          animation: `erraticspeed ${isSlow ? '10s' : '0.1s'} linear infinite`,
          zIndex: 10
        }}
      >
        Submit
      </button>
    </div>
  );
};

const Level43 = ({ onSuccess, setWidgetMessage }) => {
  const [popups, setPopups] = useState(() => {
    const arr = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 200 + 20,
      y: Math.random() * 150 + 20,
      isReal: false
    }));
    // Inject the real one at the bottom of the pile
    arr.push({ id: 'real_submit', x: 130, y: 100, isReal: true });
    return arr.reverse();
  });

  const [isCleared, setIsCleared] = useState(false);

  // THE FIX: Listen for the main App Window being shaken!
  useEffect(() => {
    const handleShake = () => {
      if (!isCleared) {
        setIsCleared(true);
        // Wipe all fake popups, leaving only the real one
        setPopups(prev => prev.filter(p => p.isReal));
        if (setWidgetMessage) setWidgetMessage("Aero Shake? I didn't think you knew that trick.");
      }
    };

    window.addEventListener('appWindowShaken', handleShake);
    return () => window.removeEventListener('appWindowShaken', handleShake);
  }, [isCleared, setWidgetMessage]);

  const handleFakeClick = (e) => {
    e.stopPropagation();
    if (setWidgetMessage) setWidgetMessage("Clicking OK does nothing. Think bigger.");
  };

  const handleDragEnd = (e, id) => {
    const containerRect = e.currentTarget.parentElement.getBoundingClientRect();
    const newX = e.clientX - containerRect.left - 50;
    const newY = e.clientY - containerRect.top - 10;
    setPopups(prev => prev.map(p => p.id === id ? { ...p, x: newX, y: newY } : p));
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', backgroundColor: '#008080' }}>
      <p style={{ position: 'absolute', top: 10, left: 10, color: 'white', fontWeight: 'bold', zIndex: 0, pointerEvents: 'none' }}>
        Memory Full. Clear the workspace.
      </p>

      {popups.map(p => (
        <div
          key={p.id}
          className="win95-out"

          // THE FIX: Restored Native HTML5 Dragging so Widget can detect it!
          draggable={!isCleared && !p.isReal}
          onDragStart={(e) => { e.dataTransfer.setData('text/plain', 'error_popup'); }}
          onDragEnd={(e) => handleDragEnd(e, p.id)}

          style={{
            position: 'absolute', top: p.y, left: p.x, width: '160px',
            backgroundColor: '#C0C0C0', zIndex: p.isReal ? 1 : 10,
            transition: isCleared ? 'top 0.3s, left 0.3s' : 'none',
            cursor: (isCleared || p.isReal) ? 'default' : 'grab'
          }}
        >
          <div className="win95-title" style={{ backgroundColor: isCleared ? '#000080' : 'red' }}>
            {isCleared ? 'System Restored' : 'FATAL ERROR'}
          </div>
          <div style={{ padding: '10px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 10px 0', fontSize: '12px' }}>
              {isCleared ? 'All ghost processes terminated.' : 'Stack overflow in module 0x00'}
            </p>
            {p.isReal ? (
              <button className="submit-btn" onClick={onSuccess}>Submit</button>
            ) : (
              <button className="win95-out" onClick={handleFakeClick}>OK</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const Level44 = ({ onSuccess }) => {
  const [input, setInput] = useState("");
  const { unlockAchievement } = useContext(GameContext);

  // THE FIX: Added local history state to prevent crashes
  const [history, setHistory] = useState([
    "C:\\> FATAL GUI CRASH. MANUAL INPUT REQUIRED."
  ]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, `C:\\>${input}`];

      if (cmd === "sudo click submit" || cmd === "run submit.exe") {
        onSuccess();
      } else if (cmd === "format c:" || cmd === "del *.*") {
        unlockAchievement('reckless_admin');
        newHistory.push("ACCESS DENIED: Destructive command blocked.");
        setHistory(newHistory);
        setInput("");
      } else {
        newHistory.push("Bad command or file name");
        setHistory(newHistory);
        setInput("");
      }
    }
  };

  return (
    <div style={{ backgroundColor: 'black', color: '#c0c0c0', fontFamily: "'VT323', monospace", fontSize: '18px', width: '100%', height: '100%', padding: '10px', boxSizing: 'border-box', cursor: 'text', overflowY: 'auto' }}>
      {history.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
      <div style={{ display: 'flex', marginTop: '5px' }}>
        <span>C:\&gt;</span>
        <input
          autoFocus value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleCommand}
          style={{ backgroundColor: 'transparent', color: '#c0c0c0', border: 'none', outline: 'none', fontFamily: "'VT323', monospace", fontSize: '18px', flex: 1, marginLeft: '5px' }}
        />
      </div>
    </div>
  );
};

const Level45 = ({ onSuccess }) => {
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let timeout;
    const handleMove = () => {
      setIsMoving(true);
      clearTimeout(timeout);
      // If the mouse stops for even 150 milliseconds, the button vanishes!
      timeout = setTimeout(() => setIsMoving(false), 150);
    };

    // Attach to the whole window so they can build momentum before entering the button area
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ position: 'absolute', top: 10, left: 10, fontWeight: 'bold' }}>
        Button relies on kinetic energy. Keep moving.
      </p>

      {/* Button vanishes entirely if the mouse stops */}
      <button
        className="submit-btn"
        onClick={onSuccess}
        style={{
          opacity: isMoving ? 1 : 0,
          pointerEvents: isMoving ? 'auto' : 'none',
          transition: 'opacity 0.1s',
          transform: 'scale(1.2)'
        }}
      >
        Submit
      </button>
    </div>
  );
};

const Level46 = ({ onSuccess }) => {
  const [history, setHistory] = useState([
    "C:\\> SYSTEM BOOT.",
    "C:\\> ERROR: SUBMIT.EXE NOT FOUND IN DIRECTORY."
  ]);
  const [input, setInput] = useState("");

  // THE TYPO: The file is corrupted!
  const [fileName, setFileName] = useState("SBMIT.EXE");

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toUpperCase();
      const newHistory = [...history, `C:\\>${input.toUpperCase()}`];

      // Parse the command into arguments (e.g., ["RENAME", "SBMIT.EXE", "SUBMIT.EXE"])
      const args = cmd.split(" ").filter(Boolean);
      const baseCmd = args[0];

      if (baseCmd === "DIR") {
        newHistory.push(
          " Volume in drive C is FAKE_OS",
          " Directory of C:\\",
          ` 11/04/1995  12:00 AM      14,032 ${fileName}`,
          "               1 File(s)         14,032 bytes"
        );
      }
      else if (baseCmd === "RENAME" || baseCmd === "REN") {
        if (args.length === 3) {
          if (args[1] === fileName) {
            setFileName(args[2]); // Update the state with the new name!
            // Authentic DOS behavior: No output on a successful rename
          } else {
            newHistory.push("Duplicate file name or file not found");
          }
        } else {
          newHistory.push("The syntax of the command is incorrect.");
        }
      }
      else if (baseCmd === "CLS") {
        setHistory([]);
        setInput("");
        return;
      }
      else if (baseCmd === "SUBMIT" || baseCmd === "SUBMIT.EXE") {
        if (fileName === "SUBMIT.EXE" || fileName === "SUBMIT") {
          newHistory.push("EXECUTING SUBMIT PROTOCOL...");
          setHistory(newHistory);
          setInput("");
          setTimeout(() => onSuccess(), 1000);
          return;
        } else {
          newHistory.push("Bad command or file name");
        }
      }
      else if (baseCmd === fileName || baseCmd === fileName.replace('.EXE', '')) {
        newHistory.push("This program cannot be run in DOS mode. Try fixing it first.");
      }
      else if (baseCmd) {
        newHistory.push("Bad command or file name");
      }

      setHistory(newHistory);
      setInput("");
    }
  };

  return (
    <div style={{ backgroundColor: 'black', color: '#c0c0c0', fontFamily: "'VT323', monospace", fontSize: '18px', width: '100%', height: '100%', padding: '10px', boxSizing: 'border-box', overflowY: 'auto', cursor: 'text' }}>
      {/* Renders the console history */}
      {history.map((line, i) => (
        <div key={i} style={{ whiteSpace: 'pre-wrap' }}>{line}</div>
      ))}

      {/* The active input line */}
      <div style={{ display: 'flex', marginTop: '5px' }}>
        <span>C:\&gt;</span>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          onKeyDown={handleCommand}
          style={{ backgroundColor: 'transparent', color: '#c0c0c0', border: 'none', outline: 'none', fontFamily: "'VT323', monospace", fontSize: '18px', flex: 1, marginLeft: '5px' }}
        />
      </div>
    </div>
  );
};

const Level47 = ({ onSuccess }) => {
  const { setWidgetMessage } = useContext(GameContext);

  // Generate 40 random buttons on load. Only ONE is real.
  const [buttons] = useState(() => {
    const fakeWords = ["Subnit", "Sumbit", "Trap", "Decoy", "Null", "Void", "Error", "404"];
    const arr = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      word: fakeWords[Math.floor(Math.random() * fakeWords.length)],
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`,
      isReal: false
    }));

    // Inject the real button at a random position!
    const realIndex = Math.floor(Math.random() * 40);
    arr[realIndex].word = "Submit";
    arr[realIndex].isReal = true;

    return arr;
  });

  const [focusedId, setFocusedId] = useState(null);

  const handleFakeClick = () => {
    if (setWidgetMessage) setWidgetMessage("Watch your step in the dark. That's a decoy.");
  };

  return (
    <div style={{ backgroundColor: 'black', width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>

      {buttons.map(item => (
        <button
          key={item.id}
          className="submit-btn"
          onClick={item.isReal ? onSuccess : handleFakeClick}

          // THE FLASHLIGHT MECHANIC: 
          // When the Tab key focuses this button, it lights up (opacity 1).
          // Otherwise, it vanishes back into the darkness (opacity 0).
          onFocus={() => setFocusedId(item.id)}
          onBlur={() => setFocusedId(null)}

          style={{
            position: 'absolute',
            top: item.top,
            left: item.left,
            opacity: focusedId === item.id ? 1 : 0,
            outlineOffset: '2px',
            transition: 'opacity 0.2s', // Smooth fade in/out for the "flashlight" effect
            transform: 'translate(-50%, -50%)'
          }}
        >
          {item.word}
        </button>
      ))}

    </div>
  );
};

const Level48 = ({ onSuccess }) => {
  const [bodyguardGone, setBodyguardGone] = useState(false);

  useEffect(() => {
    const handleWin = () => setBodyguardGone(true);
    window.addEventListener('bodyguardDeleted', handleWin);
    return () => window.removeEventListener('bodyguardDeleted', handleWin);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <button className="submit-btn" onClick={onSuccess}>Submit</button>

      {!bodyguardGone && (
        <div
          draggable
          onDragStart={(e) => e.dataTransfer.setData('text/plain', 'widget_bodyguard')}
          onClick={() => alert("Widget: 'Nice try, human. You can't click past me.'")}
          style={{ position: 'absolute', top: '40%', fontSize: '64px', cursor: 'grab', zIndex: 10 }}
        >
          📎
        </div>
      )}
    </div>
  );
};

const Level49 = ({ onSuccess }) => {
  const { globalClickCount } = useContext(GameContext);

  // THE FIX: Take a snapshot of the click count on mount. It will NOT update!
  const [targetPin] = useState(String(globalClickCount).padStart(6, '0'));
  const [pin, setPin] = useState("");

  const handleNum = (n) => {
    const newPin = (pin + n).slice(-6);
    setPin(newPin);
  };

  const isUnlocked = pin === targetPin;

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p style={{ textAlign: 'center' }}>Enter your exact system footprint from the moment you arrived.</p>

      <div className="win95-in" style={{ padding: '10px', backgroundColor: 'white', fontFamily: 'monospace', fontSize: '24px', letterSpacing: '5px', marginBottom: '10px', width: '140px', textAlign: 'center' }}>
        {pin.padEnd(6, '_')}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 40px)', gap: '5px', marginBottom: '15px' }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '_'].map(n => (
          <button key={n} onClick={() => n === 'C' ? setPin("") : n !== '_' && handleNum(n)} className="win95-out" style={{ padding: '10px 0', fontWeight: 'bold' }}>
            {n === '_' ? '' : n}
          </button>
        ))}
      </div>

      <button className="submit-btn" disabled={!isUnlocked} onClick={onSuccess}>Submit</button>
    </div>
  );
};

const Level50 = ({ onSuccess }) => {
  const targetCode = '<button id="submit">Submit</button>';
  const [code, setCode] = useState(targetCode);
  const [win, setWin] = useState(false);
  const { osResolution, unlockAchievement } = useContext(GameContext);

  useEffect(() => {
    if (win) return;
    const interval = setInterval(() => {
      setCode(prev => prev.length > 0 ? prev.slice(0, -1) : prev);
    }, 500); // Widget deletes a character every 500ms
    return () => clearInterval(interval);
  }, [win]);

  const handleChange = (e) => {
    const val = e.target.value;
    setCode(val);
    if (val === targetCode) {
      if (osResolution === '144p') unlockAchievement('retro_masochist');
      setWin(true);
    }
  };

  if (win) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', backgroundColor: '#000', flexDirection: 'column' }}>
        <h2 style={{ color: '#00FF00', textShadow: '0 0 10px #00FF00', animation: 'pulse 1s infinite' }}>SOURCE RESTORED</h2>
        <button className="submit-btn" onClick={onSuccess} style={{ transform: 'scale(2)', marginTop: '20px', boxShadow: '0 0 20px #00FF00' }}>
          Submit
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
      <p style={{ color: 'red', fontWeight: 'bold' }}>WARNING: WIDGET IS DELETING THE SOURCE CODE.</p>
      <p>Type faster than the AI to repair the button.</p>

      <textarea
        autoFocus
        value={code}
        onChange={handleChange}
        style={{ width: '90%', height: '100px', backgroundColor: '#000', color: '#00FF00', fontFamily: 'monospace', fontSize: '18px', padding: '10px' }}
      />
    </div>
  );
};

// ==========================================
// LEVEL MANAGER
// ==========================================

const LevelManager = () => {
  const { currentLevel, setCurrentLevel, setWidgetMessage, isMuted, unlockAchievement,
    setMaxUnlockedLevel, setLevelsCompletedThisRun, activeMods, maxUnlockedLevel } = useContext(GameContext);

  const handleSubmitSuccess = () => {
    playSound('success', isMuted);

    if (isMuted && [10, 20, 30, 40, 50].includes(currentLevel)) {
      unlockAchievement('sound_of_silence');
    }

    setWidgetMessage(`Level ${currentLevel} cleared!`);

    // THE FIX: Mark this level as beaten for the current run!
    setLevelsCompletedThisRun(prev => {
      if (!prev.includes(currentLevel)) return [...prev, currentLevel];
      return prev;
    });

    // THE FIX: Unlock the next level permanently!
    setMaxUnlockedLevel(prev => Math.max(prev, currentLevel + 1));

    if (activeMods.yoloMode && maxUnlockedLevel > 1) {
      // YOLO_MODE: jump to a random level within the unlocked range
      const randomLevel = Math.floor(Math.random() * maxUnlockedLevel) + 1;
      setCurrentLevel(randomLevel);
    } else {
      setCurrentLevel(prev => prev + 1);
    }
  };

  // Switch statement to render the correct level based on state
  const renderLevel = () => {
    switch (currentLevel) {
      case 1: return <Level1 onSuccess={handleSubmitSuccess} />;
      case 2: return <Level2 onSuccess={handleSubmitSuccess} />;
      case 3: return <Level3 onSuccess={handleSubmitSuccess} />;
      case 4: return <Level4 onSuccess={handleSubmitSuccess} />;
      case 5: return <Level5 onSuccess={handleSubmitSuccess} />;
      case 6: return <Level6 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 7: return <Level7 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 8: return <Level8 onSuccess={handleSubmitSuccess} />;
      case 9: return <Level9 onSuccess={handleSubmitSuccess} />;
      case 10: return <Level10 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 11: return <Level11 onSuccess={handleSubmitSuccess} />;
      case 12: return <Level12 onSuccess={handleSubmitSuccess} />;
      case 13: return <Level13 onSuccess={handleSubmitSuccess} />;
      case 14: return <Level14 onSuccess={handleSubmitSuccess} />;
      case 15: return <Level15 onSuccess={handleSubmitSuccess} />;
      case 16: return <Level16 onSuccess={handleSubmitSuccess} />;
      case 17: return <Level17 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 18: return <Level18 onSuccess={handleSubmitSuccess} />;
      case 19: return <Level19 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 20: return <Level20 onSuccess={handleSubmitSuccess} />;
      case 21: return <Level21 onSuccess={handleSubmitSuccess} />;
      case 22: return <Level22 onSuccess={handleSubmitSuccess} />;
      case 23: return <Level23 onSuccess={handleSubmitSuccess} />;
      case 24: return <Level24 onSuccess={handleSubmitSuccess} />;
      case 25: return <Level25 onSuccess={handleSubmitSuccess} />;
      case 26: return <Level26 onSuccess={handleSubmitSuccess} />;
      case 27: return <Level27 onSuccess={handleSubmitSuccess} />;
      case 28: return <Level28 onSuccess={handleSubmitSuccess} />;
      case 29: return <Level29 onSuccess={handleSubmitSuccess} />;
      case 30: return <Level30 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 31: return <Level31 onSuccess={handleSubmitSuccess} />;
      case 32: return <Level32 onSuccess={handleSubmitSuccess} />;
      case 33: return <Level33 onSuccess={handleSubmitSuccess} />;
      case 34: return <Level34 onSuccess={handleSubmitSuccess} />;
      case 35: return <Level35 onSuccess={handleSubmitSuccess} />;
      case 36: return <Level36 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 37: return <Level37 onSuccess={handleSubmitSuccess} />;
      case 38: return <Level38 onSuccess={handleSubmitSuccess} />;
      case 39: return <Level39 onSuccess={handleSubmitSuccess} />;
      case 40: return <Level40 onSuccess={handleSubmitSuccess} />;
      case 41: return <Level41 onSuccess={handleSubmitSuccess} setWidgetMessage={setWidgetMessage} />;
      case 42: return <Level42 onSuccess={handleSubmitSuccess} />;
      case 43: return <Level43 onSuccess={handleSubmitSuccess} />;
      case 44: return <Level44 onSuccess={handleSubmitSuccess} />;
      case 45: return <Level45 onSuccess={handleSubmitSuccess} />;
      case 46: return <Level46 onSuccess={handleSubmitSuccess} />;
      case 47: return <Level47 onSuccess={handleSubmitSuccess} />;
      case 48: return <Level48 onSuccess={handleSubmitSuccess} />;
      case 49: return <Level49 onSuccess={handleSubmitSuccess} />;
      case 50: return <Level50 onSuccess={handleSubmitSuccess} />;
      default: return <div style={{ padding: '20px' }}>More levels coming soon!</div>;
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {renderLevel()}
      {/* ONE_SHOT: floating Force Win button */}
      {activeMods.oneShot && currentLevel <= 50 && (
        <button
          onClick={handleSubmitSuccess}
          style={{
            position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #ff6600, #ffcc00)',
            border: '2px solid #ff4400', color: '#000', fontWeight: 'bold',
            padding: '6px 16px', cursor: 'pointer', zIndex: 9000,
            fontSize: '12px', boxShadow: '0 0 10px rgba(255,100,0,0.7)',
            animation: 'turbo-pulse-anim 0.8s ease-in-out infinite'
          }}
          title="ONE_SHOT mod: force-completes the current level"
        >
          ⚡ Force Win
        </button>
      )}
    </div>
  );
};

// ==========================================
// HELP DOCUMENTATION WINDOW
// ==========================================
const HelpWindow = () => {
  const { windows, updateWindow } = useContext(GameContext);
  const winState = windows.help;

  if (!winState.isOpen) return null;

  const zLayer = winState.isPinned ? 9999 : 1400;

  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '500px', height: '450px'
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={50} initialY={50} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span>❓ {winState.title}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('help', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('help', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('help', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('help', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '15px', flex: 1, overflowY: 'auto', backgroundColor: 'var(--win-bg)', display: 'flex', flexDirection: 'column', gap: '15px' }}>

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '2px solid var(--win-border-dark)', paddingBottom: '10px' }}>
              <span style={{ fontSize: '48px' }}>📚</span>
              <div>
                <h2 style={{ margin: 0, fontSize: '24px' }}>FakeOS User Manual</h2>
                <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>Version 1.1.0 - RetroCorp Inc.</p>
              </div>
            </div>

            {/* General Overview */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>1. System Objective</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.4' }}>
                Your only objective in FakeOS is to successfully click the <b>Submit</b> button on all 50 levels. However, the system is deeply unstable. UI elements may flee, turn invisible, break physical laws, or require hardware circumvention.
              </p>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.4' }}>
                <b>Click Limits:</b> Almost every level has a strict maximum click limit (Par Score). If you click aimlessly and exceed this limit, the level will crash and force a soft reboot.
              </p>
            </div>

            {/* The Environment */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>2. Operating System Features</h3>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                <li><b>The Window Manager:</b> You can drag windows by their title bars, or minimize them to the Taskbar to see what is hiding behind them.</li>
                <li><b>The System Tray:</b> The bottom-right corner houses interactive system diagnostics, including a functional Volume Mute button, Battery Indicator, and System Clock.</li>
                <li><b>Desktop Icons:</b> Icons can be double-clicked to open.</li>
                <li><b>Task Manager:</b> Accessible from the Start Menu, this tool allows you to see active processes and their CPU Priority.</li>
              </ul>
            </div>

            {/* Widget Assistant */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>3. Widget (AI Assistant)</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.4' }}>
                Widget is the resident FakeOS AI. He resides in the bottom-right of the screen and monitors your progress.
              </p>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                <li><b>Hint System:</b> You only receive <b>5 Hints</b> for your entire playthrough. Use them wisely by clicking the Hint button on Widget's panel.</li>
                <li><b>Poking:</b> You may click Widget's icon to poke him, though he generally dislikes this.</li>
              </ul>
            </div>

            {/* Game Modes */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>4. Game Modes</h3>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                <li><b>Standard Mode:</b> The default puzzle experience.</li>
                <li><b>Speedrun Mode:</b> Toggles an active, high-precision millisecond timer on your MetaHUD to track your total Uptime.</li>
                <li><b>Hardcore Mode:</b> <i>(Unlockable)</i> A grueling permadeath mode. Exceeding a level's click limit will trigger a Fatal BSOD and instantly format your save file back to Level 1.</li>
                <li><b>New Game+ (NGP):</b> <i>(Unlockable)</i> Widget goes rogue. Level click-limits are removed (set to Infinity), but Widget will actively hack your screen every few seconds to disable buttons, check boxes, type text, and minimize your windows.</li>
              </ul>
            </div>

            {/* Custom Theme Designer */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>5. Custom Theme Designer</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.4' }}>
                FakeOS supports full retro visual expression through the <b>Custom Theme Designer</b> (accessible from the Start Menu, the Desktop Shortcut, or via <b>Alt + Shift + D</b>).
              </p>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                <li><b>Personalized Palettes:</b> Adjust red, green, and blue values for individual OS tokens including the Desktop color, Window title bars, button faces, border styles, text, and active highlight zones.</li>
                <li><b>Instant Presets:</b> Load tailored retro configurations including <i>Classic Silver</i>, <i>Vaporwave Sunset</i>, <i>Cyberpunk Neon</i>, or <i>High Contrast Dark</i>.</li>
                <li><b>Persistent Storage:</b> Custom palettes automatically persist across system reboots and soft resets.</li>
              </ul>
            </div>

            {/* Game Modifiers Section */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>6. Advanced System Modifiers</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.4' }}>
                The OS houses several hidden subsystems and gameplay modifications. While RetroCorp officially discourages unauthorized kernel alterations, power-users have identified these operational modifiers:
              </p>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                <li><b>Safe Mode:</b> Bypasses destructive level crashes. Quota failures trigger polite warning dialogues instead of Blue Screens.</li>
                <li><b>Casual Mode:</b> Globally disables all level click limits, removing all restrictions.</li>
                <li><b>Dark Souls Mode:</b> Hardens the puzzle requirements. Click quotas are compressed to 75% capacity and total Widget hints are capped at 1.</li>
                <li><b>One Shot Mode:</b> Deploys a physical emergency override button directly inside active windows, bypassing levels in a single click.</li>
                <li><b>Iron Man Protocol:</b> The ultimate penalty setting. Any click quota violation instantly triggers a full system Format C: sweep.</li>
                <li><b>YOLO Progression:</b> Randomizes progression vectors, throwing you into random unlocked levels upon successful submission.</li>
                <li><b>Speed Demon Temporal Warp:</b> Rewinds the meta-timer by 5 minutes to assist with competitive run submissions.</li>
                <li><b>Visual & Audio Alterations:</b> Users have reported secondary overrides capable of horizontally mirroring the screen, swaying active windows (Drunk Mode), rendering submission buttons invisible, scaling the OS interface down to 60% (Tiny OS), running retro bouncing dvd screensavers, forcing full disk defragmentations, or sounding high-frequency dial-up connection static.</li>
              </ul>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#000080' }}>7. Global Keyboard Shortcuts</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.4' }}>
                FakeOS supports power-user shortcuts. Use the <b>Alt + Shift</b> modifier combined with the following keys to instantly navigate the system:
              </p>
              <table style={{ width: '100%', fontSize: '14px', borderCollapse: 'collapse' }}>
                <tbody>
                  <tr><td style={{ width: '40%', padding: '2px 0' }}><b>Alt + Shift + M</b></td><td>Toggle Start Menu</td></tr>
                  <tr><td style={{ padding: '2px 0' }}><b>Alt + Shift + S</b></td><td>Open Settings</td></tr>
                  <tr><td style={{ padding: '2px 0' }}><b>Alt + Shift + L</b></td><td>Open Level Select</td></tr>
                  <tr><td style={{ padding: '2px 0' }}><b>Alt + Shift + T</b></td><td>Open Task Manager</td></tr>
                  <tr><td style={{ padding: '2px 0' }}><b>Alt + Shift + A</b></td><td>Open Achievements</td></tr>
                  <tr><td style={{ padding: '2px 0' }}><b>Alt + Shift + D</b></td><td>Open Theme Designer</td></tr>
                  <tr><td style={{ padding: '2px 0' }}><b>Alt + Shift + H</b></td><td>Open Help Manual</td></tr>
                  <tr><td style={{ padding: '2px 0', color: 'red' }}><b>Alt + Shift + R</b></td><td><span style={{ color: 'red' }}>Soft Reboot (Current Level)</span></td></tr>
                </tbody>
              </table>
              <div style={{ marginTop: '15px', padding: '10px', borderTop: '1px dashed #bbb', fontSize: '12px', color: '#555', fontStyle: 'italic', backgroundColor: '#fcfcfc' }}>
                💡 <b>Undocumented Hardware Note:</b> Several field technicians have mentioned an unlisted floppy-based diagnostic tool on the motherboard (`Drive_A.exe`) used for direct sector injections. RetroCorp officially denies the existence of this drive or the shortcut combination rumored to interface with it (`Alt + Shift` + "Injector??"). Standard operators are advised not to search for undocumented floppy slots or try unlisted shortcut variations.
              </div>
            </div>

            {/* Boot Options */}
            <div className="win95-in" style={{ backgroundColor: 'white', padding: '15px', color: 'black' }}>
              <h3 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #ccc', color: '#800000' }}>8. Advanced Boot Options</h3>
              <p style={{ margin: '0 0 10px 0', fontSize: '14px', lineHeight: '1.4' }}>
                Located in the Start Menu under 'Power & Boot', these commands allow you to manage your save data:
              </p>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.6' }}>
                <li><b>Soft Reboot:</b> Refreshes the current level if you get stuck.</li>
                <li><b>Format C: (Factory Reset):</b> Restarts your current run from Level 1, resetting your clock and hints. <i>Keeps all unlocked levels, modes, and achievements intact.</i></li>
                <li><b>BIOS Flash (Master Wipe):</b> Annihilates all local data. Relocks all levels, erases all achievements, deletes all modes, and triggers the introductory boot sequence.</li>
              </ul>
            </div>

          </div>
        </div>
      </Draggable>
    </div>
  );
};


const AppWindow = () => {
  const { currentLevel, appOpacity, handleGameClick, windows, updateWindow } = useContext(GameContext);
  const winState = windows.game;

  if (!winState.isOpen) return null;

  // THE FIX: Extract the Z-Index
  const zLayer = winState.isPinned ? 9999 : 1000;

  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '400px', height: '300px', minWidth: '300px', minHeight: '200px'
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      {/* THE FIX: Pass zLayer to Draggable! */}
      <Draggable initialX={300} initialY={150} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{
          display: 'flex', flexDirection: 'column',
          resize: winState.isMaximized ? 'none' : 'both',
          overflow: 'hidden', opacity: appOpacity,
          ...maximizedStyles
        }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span>Level_{currentLevel}.exe</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('game', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('game', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('game', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('game', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '10px', flex: 1, display: 'flex', overflow: 'auto' }}>
            <div className="win95-in" onClick={handleGameClick} style={{ flex: 1, backgroundColor: 'white', position: 'relative', overflow: 'hidden' }}>
              <LevelManager />
            </div>
          </div>

        </div>
      </Draggable>
    </div>
  );
};

// ==========================================
// 4. MAIN APP COMPONENT
// ==========================================
// ==========================================
// UPGRADED SECONDARY WINDOWS
// ==========================================

const LevelSelectorWindow = () => {
  const { windows, updateWindow, setCurrentLevel, currentLevel, maxUnlockedLevel } = useContext(GameContext);
  const winState = windows.selector;

  if (!winState.isOpen) return null;

  const handleSelectLevel = (level) => {
    setCurrentLevel(level);
    // THE FIX: We open the game window, but we DO NOT close the selector anymore!
    updateWindow('game', { isOpen: true, isMinimized: false });
  };

  const zLayer = winState.isPinned ? 9999 : 1100;

  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '450px'
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={150} initialY={100} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            {/* Show the current level in the title bar! */}
            <span>{winState.title} - Playing Lvl {currentLevel}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('selector', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('selector', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('selector', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('selector', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '10px', flex: 1, overflow: 'auto' }}>
            <p style={{ margin: '0 0 10px 0' }}>Select a level to launch:</p>
            <div className="win95-in" style={{ padding: '10px', backgroundColor: 'var(--win-bg)', display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '5px' }}>
              {Array.from({ length: 50 }).map((_, index) => {
                const levelNum = index + 1;
                const isActive = currentLevel === levelNum;

                // THE FIX: Check if the level is locked!
                const isLocked = levelNum > maxUnlockedLevel;

                return (
                  <button
                    key={levelNum}
                    className={isActive ? "win95-in" : "win95-out"}
                    // THE FIX: Disable click if locked
                    onClick={() => !isLocked && handleSelectLevel(levelNum)}
                    disabled={isLocked}
                    title={isLocked ? "Complete previous levels to unlock" : ""}
                    style={{
                      padding: '5px 0',
                      fontWeight: 'bold',
                      // THE FIX: Add locked visual styling
                      cursor: isLocked ? 'not-allowed' : 'pointer',
                      backgroundColor: isActive ? 'var(--win-title-bg)' : 'var(--win-bg)',
                      color: isActive ? 'var(--win-title-text)' : 'var(--text-main)',
                      opacity: isLocked ? 0.4 : 1,
                      display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}>
                    {isLocked ? '🔒' : levelNum}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Draggable>
    </div>
  );
};

const SettingsWindow = () => {
  const { windows, updateWindow, osResolution, setOsResolution, isAmbientMusicEnabled, setIsAmbientMusicEnabled } = useContext(GameContext);
  const winState = windows.settings;

  if (!winState.isOpen) return null;

  const zLayer = winState.isPinned ? 9999 : 1200;

  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '300px'
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={100} initialY={80} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span>{winState.title}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('settings', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('settings', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('settings', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('settings', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '15px', flex: 1, overflow: 'auto' }}>
            <p style={{ margin: '0 0 5px 0' }}>Display Resolution:</p>
            <select value={osResolution} onChange={(e) => setOsResolution(e.target.value)} style={{ width: '100%', padding: '5px', marginBottom: '15px' }}>
              <option value="144p">144p (Ultra Low)</option>
              <option value="480p">480p (Standard)</option>
              <option value="1080p">1080p (High Definition)</option>
            </select>

            <p style={{ margin: '0 0 5px 0' }}>System Audio:</p>
            <div style={{ padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', border: '1px dotted #888' }} onClick={() => setIsAmbientMusicEnabled(!isAmbientMusicEnabled)}>
              <div className="win95-in" style={{ width: '14px', height: '14px', backgroundColor: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '12px', color: 'black' }}>
                {isAmbientMusicEnabled ? '✔' : ''}
              </div>
              Enable Soundtrack Loop
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="submit-btn" onClick={() => updateWindow('settings', { isOpen: false })} style={{ padding: '5px 15px', cursor: 'pointer' }}>Apply</button>
            </div>
          </div>
        </div>
      </Draggable>
    </div>
  );
};

const TaskManagerWindow = () => {
  const { windows, updateWindow, submitPriority, setSubmitPriority, unlockAchievement, currentLevel } = useContext(GameContext);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, process: null });
  const winState = windows.taskManager;

  if (!winState.isOpen) return null;

  const zLayer = winState.isPinned ? 9999 : 1300;

  const handleRightClick = (e, process) => {
    e.preventDefault();
    // THE FIX: Grab the exact viewport coordinates of the mouse click
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      process
    });
  };

  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '350px'
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={200} initialY={100} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }} onClick={() => setContextMenu({ visible: false })}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span>{winState.title}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('taskManager', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('taskManager', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('taskManager', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('taskManager', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '10px', backgroundColor: 'white', flex: 1, overflowY: 'auto', border: '2px inset #fff', position: 'relative' }}>

            <table style={{ width: '100%', textAlign: 'left', fontSize: '12px' }}>
              <thead><tr><th>Image Name</th><th>PID</th><th>Priority</th></tr></thead>
              <tbody>
                <tr onContextMenu={(e) => handleRightClick(e, 'explorer')} style={{ backgroundColor: contextMenu.process === 'explorer' ? '#000080' : 'transparent', color: contextMenu.process === 'explorer' ? 'white' : 'black', cursor: 'pointer' }}><td>explorer.exe</td><td>1024</td><td>Normal</td></tr>
                <tr onContextMenu={(e) => handleRightClick(e, 'widget')} style={{ backgroundColor: contextMenu.process === 'widget' ? '#000080' : 'transparent', color: contextMenu.process === 'widget' ? 'white' : 'black', cursor: 'pointer' }}><td>widget.exe</td><td>2048</td><td>Normal</td></tr>

                {currentLevel === 8 ? (
                  <tr onContextMenu={(e) => handleRightClick(e, 'setup')} style={{ backgroundColor: contextMenu.process === 'setup' ? '#000080' : 'transparent', color: contextMenu.process === 'setup' ? 'white' : 'black', cursor: 'pointer' }}>
                    <td>setup.exe</td><td>8080</td><td>Normal</td>
                  </tr>
                ) : null}

                <tr onContextMenu={(e) => handleRightClick(e, 'submit')} style={{ backgroundColor: contextMenu.process === 'submit' ? '#000080' : 'transparent', color: contextMenu.process === 'submit' ? 'white' : 'black', cursor: 'pointer' }}>
                  <td>submit_button.exe</td><td>9999</td><td>{submitPriority}</td>
                </tr>
              </tbody>
            </table>

            {/* THE FIX: Upgraded Context Menu for High/Low Priority logic */}
            {contextMenu.visible && (
              <div className="win95-out" style={{ position: 'fixed', top: contextMenu.y, left: contextMenu.x, backgroundColor: '#C0C0C0', color: 'black', padding: '2px', zIndex: 999999 }}>
                <div style={{ padding: '2px 10px', fontWeight: 'bold' }}>Set Priority ▶</div>

                {/* HIGH PRIORITY */}
                <div style={{ borderTop: '1px solid gray', padding: '2px 10px', cursor: 'pointer' }} onClick={() => {
                  if (contextMenu.process === 'setup') {
                    // Triggers the hidden skip!
                    window.dispatchEvent(new Event('force_stuck'));
                  } else {
                    unlockAchievement('self_sabotage');
                    alert("Access Denied.");
                  }
                  setContextMenu({ visible: false, x: 0, y: 0, process: null });
                }}>High</div>

                {/* LOW PRIORITY */}
                <div style={{ borderTop: '1px solid gray', padding: '2px 10px', cursor: 'pointer' }} onClick={() => {
                  if (contextMenu.process === 'submit') {
                    setSubmitPriority("Low");
                  } else {
                    unlockAchievement('self_sabotage');
                    alert("Access Denied.");
                  }
                  setContextMenu({ visible: false, x: 0, y: 0, process: null });
                }}>Low</div>

              </div>
            )}

          </div>
        </div>
      </Draggable>
    </div>
  );
};

// ==========================================
// THE ULTIMATE VICTORY SCREEN
// ==========================================
const VictoryScreen = () => {
  const {
    globalClickCount, factoryReset, finalTime, isSpeedrunModeActive,
    levelsCompletedThisRun, playerName, isHardcoreModeActive, isNGPActive,
    runHistory, setRunHistory
  } = useContext(GameContext);

  const formatTime = (ms) => {
    if (!ms) return "00:00:00.00";
    const hours = String(Math.floor(ms / 3600000)).padStart(2, '0');
    const minutes = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
    const seconds = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
    const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
  };

  // Generate the dynamic title!
  const getTitle = () => {
    if (isNGPActive) return "👾 SYSTEM DEMIGOD";
    if (isHardcoreModeActive) return "🔥 FLAWLESS MACHINE";
    if (globalClickCount <= 200) return "💻 ELITE OPERATOR";
    if (globalClickCount <= 350) return "⚙️ COMPETENT USER";
    if (globalClickCount <= 600) return "🖱️ BUTTON MASHER";
    return "🗑️ CERTIFIED LIABILITY"; // The taunt title!
  };

  const title = getTitle();
  const timeString = formatTime(finalTime);
  const modeString = isNGPActive ? "New Game+" : (isHardcoreModeActive ? "Hardcore" : "Standard");
  const uniqueLevels = levelsCompletedThisRun.length;

  const handleSaveAndReset = () => {
    // 1. Create the run record
    const newRun = {
      name: playerName,
      date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString(),
      title: title,
      clicks: globalClickCount,
      time: isSpeedrunModeActive ? timeString : "N/A",
      levels: uniqueLevels,
      mode: modeString
    };

    // 2. Save it to history
    setRunHistory(prev => [newRun, ...prev]);

    // 3. Reset the OS for the next run
    factoryReset();
  };

  const isFirstClear = runHistory.length === 0;

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'var(--bg-color)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', textAlign: 'center' }}>
      <div className="win95-out" style={{ padding: '40px', maxWidth: '600px', boxShadow: '10px 10px 0 rgba(0,0,0,0.5)' }}>

        <h1 style={{ color: 'var(--text-main)', margin: '0 0 10px 0', fontSize: '48px', textShadow: '2px 2px 0px var(--win-border-light)' }}>
          🏆 SYSTEM OVERRIDE COMPLETE 🏆
        </h1>

        <p style={{ fontSize: '18px', color: 'var(--text-main)' }}>
          Congratulations, <b>{playerName}</b>. You have successfully bypassed all 50 security protocols.
        </p>

        <div className="win95-in" style={{ margin: '20px 0', padding: '20px', backgroundColor: 'var(--win-bg)' }}>
          <h2 style={{ margin: '0 0 15px 0', color: 'var(--text-main)' }}>CERTIFICATE OF PERSISTENCE</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '18px', color: 'var(--text-main)' }}>

            <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#000080', borderBottom: '2px dashed #ccc', paddingBottom: '10px', marginBottom: '5px' }}>
              Rank: {title}
            </p>

            <p style={{ margin: 0 }}>Levels Cleared: <b style={{ color: '#000080' }}>{uniqueLevels} / 50</b></p>
            <p style={{ margin: 0 }}>Total Global Clicks: <b style={{ color: '#000080' }}>{globalClickCount}</b></p>
            <p style={{ margin: 0 }}>Game Mode: <b style={{ color: '#000080' }}>{modeString}</b></p>

            {isSpeedrunModeActive && (
              <p style={{ margin: 0 }}>Total Uptime: <b style={{ color: '#000080', fontFamily: 'monospace', fontSize: '22px' }}>{timeString}</b></p>
            )}
          </div>
        </div>

        {/* First Time Unlocks Notification */}
        {isFirstClear && (
          <div style={{ backgroundColor: '#FFFFCC', border: '2px solid #CCCC99', padding: '10px', marginBottom: '20px', color: 'black', fontSize: '14px' }}>
            <span style={{ fontWeight: 'bold', color: 'red' }}>🚨 NEW MODES UNLOCKED IN START MENU 🚨</span><br />
            Try <b>Hardcore Mode</b> (Permadeath) or face Widget's wrath in <b>New Game+</b>!
          </div>
        )}

        <button className="submit-btn" onClick={handleSaveAndReset} style={{ fontSize: '18px', padding: '15px 30px' }}>
          💾 Save Run to History & Reboot
        </button>

      </div>
    </div>
  );
};

const BIOSBootSequence = () => {
  const {
    setIsBooting, setShowWelcome, isMuted,
    isCRTEnabled, setIsCRTEnabled,
    isScanlinesEnabled, setIsScanlinesEnabled,
    isAmbientMusicEnabled, setIsAmbientMusicEnabled
  } = useContext(GameContext);

  const [lines, setLines] = useState([]);
  const [showBIOS, setShowBIOS] = useState(false);
  const [selectedOption, setSelectedOption] = useState(0);
  const [cpuMode, setCpuMode] = useState("Normal");
  const [hasTriggeredSetup, setHasTriggeredSetup] = useState(false);

  const bootIndexRef = useRef(0);
  const timeoutIdRef = useRef(null);

  const bootSequence = [
    "FakeOS(tm) BIOS Version 1.0.4",
    "Copyright (C) 1995-1997, RetroCorp Inc.",
    "CPU: GenuineIntel Pentium(tm) Processor",
    "Memory Test: 640K Base OK ... 16384K Extended OK",
    "Initializing Plug and Play Cards...",
    "Loading mouse_drivers.sys... [WARNING: CORRUPTED]",
    "Loading display_adapter.vxd... OK",
    "Mounting C: Drive... OK",
    "Loading W.I.D.G.E.T. Artificial Intelligence Core...",
    "[SYSTEM READY]"
  ];

  // Global delete/F2 key triggers setup!
  useEffect(() => {
    const handleTrigger = (e) => {
      if ((e.key === 'Delete' || e.key === 'F2') && !showBIOS) {
        setShowBIOS(true);
        setHasTriggeredSetup(true);
        playSound('click', isMuted);
      }
    };
    window.addEventListener('keydown', handleTrigger);
    return () => window.removeEventListener('keydown', handleTrigger);
  }, [showBIOS, isMuted]);

  // Main Boot loop
  useEffect(() => {
    if (showBIOS) {
      if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
      return;
    }

    const showNextLine = () => {
      if (bootIndexRef.current < bootSequence.length) {
        setLines(prev => [...prev, bootSequence[bootIndexRef.current]]);
        playSound('click', isMuted);
        bootIndexRef.current++;

        if (bootIndexRef.current === bootSequence.length) {
          timeoutIdRef.current = setTimeout(() => {
            setIsBooting(false);
            setShowWelcome(true);
          }, 1000);
        } else {
          const delay = Math.floor(Math.random() * 400) + 100;
          timeoutIdRef.current = setTimeout(showNextLine, delay);
        }
      }
    };

    // Only run if we aren't already finished
    if (bootIndexRef.current < bootSequence.length) {
      timeoutIdRef.current = setTimeout(showNextLine, bootIndexRef.current === 0 ? 500 : 100);
    }

    return () => {
      if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
    };
  }, [showBIOS, isMuted, setIsBooting, setShowWelcome]);

  // Keyboard navigation inside BIOS Setup
  useEffect(() => {
    if (!showBIOS) return;

    const handleBIOSKeys = (e) => {
      e.preventDefault();
      playSound('click', isMuted);

      switch (e.key) {
        case 'ArrowUp':
          setSelectedOption(prev => (prev === 0 ? 4 : prev - 1));
          break;
        case 'ArrowDown':
          setSelectedOption(prev => (prev === 4 ? 0 : prev + 1));
          break;
        case 'Enter':
          executeBIOSOption(selectedOption);
          break;
        case 'Escape':
          setShowBIOS(false);
          break;
      }
    };

    window.addEventListener('keydown', handleBIOSKeys);
    return () => window.removeEventListener('keydown', handleBIOSKeys);
  }, [showBIOS, selectedOption, isMuted]);

  const executeBIOSOption = (optionIndex) => {
    switch (optionIndex) {
      case 0:
        setIsCRTEnabled(prev => !prev);
        break;
      case 1:
        setIsScanlinesEnabled(prev => !prev);
        break;
      case 2:
        setIsAmbientMusicEnabled(prev => !prev);
        break;
      case 3:
        setCpuMode(prev => (prev === "Normal" ? "Overclocked (133MHz)" : "Normal"));
        break;
      case 4:
        setShowBIOS(false);
        break;
    }
  };

  if (showBIOS) {
    return (
      <div className="bios-text" style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#000080', color: '#C0C0C0', zIndex: 999999,
        padding: '30px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column'
      }}>

        {/* BIOS Header */}
        <div style={{ border: '2px solid #C0C0C0', padding: '10px', textAlign: 'center', backgroundColor: '#C0C0C0', color: '#000080', fontWeight: 'bold', fontSize: '24px', letterSpacing: '2px', marginBottom: '20px' }}>
          ROM PCI/ISA BIOS (2A59CF0B)<br />
          CMOS SETUP UTILITY - RETROCORP INC.
        </div>

        {/* BIOS Body */}
        <div style={{ flex: 1, border: '2px solid #C0C0C0', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>

          <p style={{ color: '#FFFF00', fontWeight: 'bold', margin: '0 0 10px 0', borderBottom: '1px dashed #C0C0C0', paddingBottom: '5px' }}>
            STANDARD HARDWARE CONCURRENCY SETUP:
          </p>

          {[
            { label: "CRT Tube Emulator Filter", value: isCRTEnabled ? "ENABLED " : "DISABLED" },
            { label: "Horizontal Scanline Overlay", value: isScanlinesEnabled ? "ENABLED " : "DISABLED" },
            { label: "Procedural Soundtrack Loop", value: isAmbientMusicEnabled ? "ENABLED " : "DISABLED" },
            { label: "Pentium Processor Core Clock", value: cpuMode },
            { label: "SAVE & EXIT SETUP", value: "(Resume Boot Sequence)" }
          ].map((opt, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <div
                key={idx}
                onClick={() => { setSelectedOption(idx); executeBIOSOption(idx); }}
                className={isSelected ? "bios-highlight" : ""}
                style={{
                  padding: '5px 10px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: isSelected ? 'bold' : 'normal',
                  fontSize: '18px',
                  color: isSelected ? '#000080' : '#C0C0C0'
                }}
              >
                <span>{idx + 1}. {opt.label}</span>
                <span>[ {opt.value} ]</span>
              </div>
            );
          })}

        </div>

        {/* BIOS Footer */}
        <div style={{ border: '2px dashed #C0C0C0', padding: '10px', marginTop: '20px', fontSize: '13px', lineHeight: '1.6' }}>
          <span style={{ color: '#FFFF00', fontWeight: 'bold' }}>KEYS HELP:</span><br />
          ↑↓ : Move Selection | Enter : Toggle/Select | Esc : Exit BIOS Utility and Resume<br />
          <span style={{ color: 'red', fontWeight: 'bold' }}>SYSTEM WARNING:</span> Bypassing OS filters here will directly override your browser's local sandbox graphics.
        </div>

      </div>
    );
  }

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: '#000', color: '#00FF00',
      fontFamily: "'VT323', monospace", fontSize: '20px',
      padding: '20px', boxSizing: 'border-box', zIndex: 999999,
      display: 'flex', flexDirection: 'column', cursor: 'none'
    }}>
      {lines.map((line, i) => (
        <div key={i} style={{ marginBottom: '5px' }}>{line}</div>
      ))}
      {lines.length < bootSequence.length && (
        <div style={{ color: '#555', fontSize: '14px', marginTop: '20px' }}>
          {!hasTriggeredSetup ? "Press [DEL] or [F2] to run SETUP utility..." : "Entering SETUP..."}
        </div>
      )}
      <div className="blink">_</div>
      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .blink { animation: blink 1s infinite; }
      `}</style>
    </div>
  );
};

// ==========================================


// ==========================================
// WELCOME / TUTORIAL SCREEN
// ==========================================
// ==========================================
// WELCOME / TUTORIAL SCREEN (Upgraded 90s Setup Wizard)
// ==========================================
// ==========================================
// WELCOME / TUTORIAL SCREEN (Polished 90s Setup Wizard)
// ==========================================
const WelcomeScreen = () => {
  const { setShowWelcome, isMuted, playerName, setPlayerName } = useContext(GameContext);
  const [tempName, setTempName] = useState(playerName);

  const handleUnderstand = () => {
    if (tempName.trim() === "") return;
    setPlayerName(tempName.trim());
    playSound('startup', isMuted);
    setShowWelcome(false);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.7)', zIndex: 9999,
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      backdropFilter: 'grayscale(0.5) blur(2px)'
    }}>
      <div className="win95-out" style={{ width: '550px', display: 'flex', flexDirection: 'column', boxShadow: '4px 4px 0px rgba(0,0,0,0.8)' }}>

        <div className="win95-title" style={{ padding: '3px 5px', cursor: 'default' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ fontSize: '14px' }}>💿</span><span>FakeOS Setup</span>
          </div>
          <button className="win95-out" disabled style={{ padding: '0 4px', fontSize: '12px', fontWeight: 'bold', color: '#888' }}>X</button>
        </div>

        <div style={{ display: 'flex', backgroundColor: 'var(--win-bg)', padding: '5px' }}>
          <div className="win95-in" style={{
            width: '150px', background: 'linear-gradient(180deg, #000080 0%, #1084d0 100%)',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            padding: '10px', boxSizing: 'border-box', position: 'relative', overflow: 'hidden'
          }}>
            <div style={{ fontSize: '72px', textAlign: 'center', marginTop: '20px', zIndex: 2, filter: 'drop-shadow(2px 2px 0px #000)' }}>👾</div>
            <div style={{
              position: 'absolute', bottom: '10px', left: '10px', fontSize: '34px', fontWeight: 'bold', fontFamily: "'VT323', monospace",
              transform: 'rotate(-90deg)', transformOrigin: 'left bottom', color: '#C0C0C0', textShadow: '2px 2px 0px #000', letterSpacing: '2px'
            }}>FakeOS<span style={{ color: '#fff' }}>_95</span></div>
          </div>

          <div style={{ padding: '10px 15px', display: 'flex', flexDirection: 'column', flex: 1 }}>
            <h2 style={{ margin: '0 0 15px 0', fontSize: '24px', fontFamily: "'VT323', monospace", textShadow: '1px 1px 0px #fff' }}>System Initialization</h2>

            <div className="win95-in" style={{ padding: '15px', backgroundColor: '#ffffff', color: '#000000', flex: 1, fontSize: '13px' }}>
              <p style={{ fontWeight: 'bold', marginBottom: '15px' }}>Welcome to your new operating system.</p>

              {/* NEW: User Registration */}
              <div style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>Register System To:</label>
                <input
                  type="text"
                  autoFocus
                  maxLength={15}
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="Enter your name..."
                  style={{ padding: '5px', width: '200px', border: '2px inset #fff' }}
                />
              </div>

              <div style={{ backgroundColor: '#FFFFCC', border: '2px inset #fff', padding: '10px', marginBottom: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                  <span style={{ fontSize: '20px' }}>⚠️</span><strong style={{ color: '#800000' }}>WARNING FROM ADMIN:</strong>
                </div>
                <div style={{ lineHeight: '1.4' }}>The system is highly unstable. UI elements will lie to you. Your only objective is to click the <b>Submit</b> button on each level.</div>
              </div>

              <p className="pulse-text" style={{ margin: '0', fontWeight: 'bold', textAlign: 'center', color: 'red', fontSize: '15px' }}>Good luck, {tempName || "User"}.</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '15px', gap: '10px' }}>
              <button className="win95-out" disabled style={{ padding: '6px 15px', width: '80px', fontSize: '13px' }}>&lt; Back</button>
              {/* Disabled if they haven't typed a name */}
              <button className="submit-btn" disabled={tempName.trim() === ""} onClick={handleUnderstand} style={{ padding: '6px 15px', outlineOffset: '-4px', fontSize: '13px' }}>Next &gt;</button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes subtlePulse { 0%, 100% { opacity: 1; text-shadow: 0 0 0px red; } 50% { opacity: 0.7; text-shadow: 0 0 5px red; } } .pulse-text { animation: subtlePulse 2s infinite; }`}</style>
    </div>
  );
};


// ==========================================
// CUSTOM THEME DESIGNER WINDOW
// ==========================================
const CustomThemeDesignerWindow = () => {
  const { windows, updateWindow, customThemeColors, setCustomThemeColors, currentTheme, setCurrentTheme, isMuted } = useContext(GameContext);
  const winState = windows.designer;

  if (!winState.isOpen) return null;

  const zLayer = winState.isPinned ? 9999 : 1200;

  const maximizedStyles = winState.isMaximized ? {
    position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)'
  } : {
    width: '450px'
  };

  const handleColorChange = (key, value) => {
    setCustomThemeColors(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const loadPreset = (presetName) => {
    playSound('click', isMuted);
    const presets = {
      classic: { bgColor: '#008080', winBg: '#C0C0C0', winBorderLight: '#FFFFFF', winBorderDark: '#000000', winTitleBg: '#000080', winTitleText: '#FFFFFF', textMain: '#000000', btnGlow: 'rgba(0, 255, 0, 0.3)' },
      cyber: { bgColor: '#0a0a0a', winBg: '#111111', winBorderLight: '#00ff41', winBorderDark: '#005f15', winTitleBg: '#00ff41', winTitleText: '#000000', textMain: '#00ff41', btnGlow: 'rgba(0, 255, 65, 0.8)' },
      vapor: { bgColor: '#2b00ff', winBg: '#ffb3ba', winBorderLight: '#ffffff', winBorderDark: '#ff1493', winTitleBg: '#00ffff', winTitleText: '#000000', textMain: '#2b00ff', btnGlow: 'rgba(0, 255, 255, 0.8)' },
      dark: { bgColor: '#1a1a1a', winBg: '#333333', winBorderLight: '#555555', winBorderDark: '#000000', winTitleBg: '#000000', winTitleText: '#00ffcc', textMain: '#eeeeee', btnGlow: 'rgba(0, 255, 204, 0.4)' }
    };
    if (presets[presetName]) {
      setCustomThemeColors(presets[presetName]);
    }
  };

  const handleApply = () => {
    playSound('startup', isMuted);
    setCurrentTheme('custom');
    updateWindow('designer', { isOpen: false });
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={150} initialY={100} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>🎨 Theme_Designer.exe</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('designer', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('designer', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('designer', { isMaximized: !winState.isMaximized })} title="Maximize">□</button>
              <button className="win95-out" onClick={() => updateWindow('designer', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '15px', flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>

            <div>
              <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>Load Template Presets:</p>
              <div style={{ display: 'flex', gap: '5px' }}>
                <button className="win95-out" onClick={() => loadPreset('classic')} style={{ flex: 1, padding: '3px', fontSize: '12px' }}>Redmond 95</button>
                <button className="win95-out" onClick={() => loadPreset('cyber')} style={{ flex: 1, padding: '3px', fontSize: '12px' }}>Hacker Neon</button>
                <button className="win95-out" onClick={() => loadPreset('vapor')} style={{ flex: 1, padding: '3px', fontSize: '12px' }}>Sunset Pink</button>
                <button className="win95-out" onClick={() => loadPreset('dark')} style={{ flex: 1, padding: '3px', fontSize: '12px' }}>Stealth Dark</button>
              </div>
            </div>

            <div className="win95-in" style={{ backgroundColor: '#fff', color: '#000', padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p style={{ margin: 0, fontWeight: 'bold', borderBottom: '1px solid #ccc', paddingBottom: '3px', fontSize: '13px' }}>Theme Color Palette Sliders</p>

              {[
                { label: "Desktop Background", key: "bgColor" },
                { label: "Window Face Background", key: "winBg" },
                { label: "Window Highlight Edge", key: "winBorderLight" },
                { label: "Window Shadow Edge", key: "winBorderDark" },
                { label: "Active Title Bar Background", key: "winTitleBg" },
                { label: "Active Title Bar Text", key: "winTitleText" },
                { label: "Primary System Text", key: "textMain" },
                { label: "Retro Button Glow (CSS Color)", key: "btnGlow" }
              ].map((item) => (
                <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <span style={{ fontSize: '12px', flex: 1 }}>{item.label}:</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <input
                      type="text"
                      value={customThemeColors[item.key] || ""}
                      onChange={(e) => handleColorChange(item.key, e.target.value)}
                      style={{ width: '120px', padding: '2px', border: '1px solid #888', fontFamily: 'monospace', fontSize: '12px' }}
                    />
                    <input
                      type="color"
                      value={customThemeColors[item.key] && typeof customThemeColors[item.key] === 'string' && customThemeColors[item.key].startsWith('#') && customThemeColors[item.key].length === 7 ? customThemeColors[item.key] : '#c0c0c0'}
                      onChange={(e) => handleColorChange(item.key, e.target.value)}
                      style={{ width: '25px', height: '20px', padding: 0, border: 'none', cursor: 'pointer' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#666' }}>Alt+Shift+D triggers designer</span>
              <div style={{ display: 'flex', gap: '5px' }}>
                <button className="win95-out" onClick={() => updateWindow('designer', { isOpen: false })} style={{ padding: '5px 15px', cursor: 'pointer' }}>Cancel</button>
                <button className="submit-btn" onClick={handleApply} style={{ padding: '5px 15px', cursor: 'pointer' }}>Save & Apply</button>
              </div>
            </div>

          </div>
        </div>
      </Draggable>
    </div>
  );
};

// ==========================================
// VIRTUAL FLOPPY DISK INJECTOR WINDOW
// ==========================================
const VirtualFloppyDiskInjectorWindow = () => {
  const { windows, updateWindow, activeMods, setActiveMods, setMaxUnlockedLevel, isMuted,
    globalClickCount, setWidgetMessage, unlockAchievement, setHintsRemaining,
    currentLevel, setCurrentLevel, setMaxUnlockedLevel: _sml,
    checkpointLevel, setCheckpointLevel, setGameStartTime, setLevelClickCount,
    setRebootKey, setLevelsCompletedThisRun, maxUnlockedLevel
  } = useContext(GameContext);
  const winState = windows.injector;

  const [diskCode, setDiskCode] = useState("");
  const [injectedDisk, setInjectedDisk] = useState(() => {
    const loaded = Object.values(activeMods).some(v => v === true);
    return loaded ? "Custom Mods" : null;
  });
  const [loadStatus, setLoadStatus] = useState("Drive Empty ... Ready to load.");

  if (!winState.isOpen) return null;

  const zLayer = winState.isPinned ? 9999 : 1200;

  const handleInject = (e) => {
    e.preventDefault();
    if (!diskCode.trim()) return;

    const code = diskCode.trim().toUpperCase();
    playSound('click', isMuted);

    setLoadStatus("Accessing Track 00 ... Reading Sector 01 ...");

    let success = false;
    let desc = "";

    setTimeout(() => {
      // Simulate blinking the Auto-save LED in System tray
      window.dispatchEvent(new Event('floppyFlashTrigger'));

      switch (code) {
        case 'UNLOCK_ALL':
          setMaxUnlockedLevel(50);
          success = true;
          desc = "Bypassed Level Security! Level 1-50 standard access unlocked.";
          break;
        case 'GOD_MODE':
          setActiveMods(prev => ({ ...prev, godMode: true }));
          success = true;
          desc = "Quota Defeated! Click limits disabled in Hardcore Mode.";
          break;
        case 'WIDGET_SPIN':
          setActiveMods(prev => ({ ...prev, widgetSpin: true }));
          success = true;
          desc = "Saboteur destabilized! Widget assistant starts spinning.";
          break;
        case 'MUMBLE_MODE':
          setActiveMods(prev => ({ ...prev, mumbleMode: true }));
          success = true;
          desc = "Scrambler Enabled! Widget speaks only in Simlish dialogue.";
          break;
        case 'RAINBOW_ROAD':
          setActiveMods(prev => ({ ...prev, rainbowRoad: true }));
          success = true;
          desc = "Dynamic Graphics Activated! Desktop color cycles enabled.";
          break;
        case 'PET_STORE':
          setActiveMods(prev => ({ ...prev, petStore: true }));
          success = true;
          desc = "Avatar Scrambler Activated! Widget changes animal avatar on clicks.";
          break;
        case 'CLASSIC_GRID':
          setActiveMods(prev => ({ ...prev, classicGrid: true }));
          success = true;
          desc = "Grid Overlay Rendered! Glowing digital coordinate net active.";
          break;
        case 'GLITCH_MOB':
          setActiveMods(prev => ({ ...prev, glitchMob: true }));
          success = true;
          desc = "Jitter Loader Activated! Periodic screen glitches active.";
          break;
        case 'TURBO_CLICK':
          setActiveMods(prev => ({ ...prev, turboClick: true }));
          success = true;
          desc = "Overclock Applied! Submit buttons now pulse at dangerous speeds.";
          break;
        case 'MATRIX_RAIN':
          setActiveMods(prev => ({ ...prev, matrixRain: true }));
          success = true;
          desc = "Green Rain Protocol Enabled! The Matrix has you.";
          break;
        case 'NYAN_TRAIL':
          setActiveMods(prev => ({ ...prev, nyanTrail: true }));
          success = true;
          desc = "Cursor Enchanted! A rainbow trail follows your every move.";
          break;
        case 'BIG_FONT':
          setActiveMods(prev => ({ ...prev, bigFont: true }));
          success = true;
          desc = "Font Inflator Active! Everything is 40% BIGGER now.";
          break;
        case 'COFFEE_BREAK':
          setActiveMods(prev => ({ ...prev, coffeeBreak: true }));
          success = true;
          desc = "Widget on break! He's getting coffee. Back in 30 seconds.";
          break;
        // ── Batch-2: One-time actions ────────────────────────────────
        case 'HINT_PACK':
          setHintsRemaining(5);
          success = true;
          desc = "Hint reserves topped up! All 5 hints restored.";
          break;
        case 'SKIP_LEVEL':
          if (currentLevel <= 50) {
            setMaxUnlockedLevel(prev => Math.max(prev, currentLevel + 1));
            setLevelsCompletedThisRun(prev => prev.includes(currentLevel) ? prev : [...prev, currentLevel]);
            setCurrentLevel(prev => prev + 1);
            success = true;
            desc = `Level ${currentLevel} bypassed! Advancing to ${currentLevel + 1}.`;
          } else {
            desc = "No levels left to skip!";
          }
          break;
        case 'REWIND_TIME':
          setRebootKey(prev => prev + 1);
          success = true;
          desc = "Level click counter rewound to zero. Fresh start on this level.";
          break;
        case 'CHECKPOINT':
          setCheckpointLevel(currentLevel);
          success = true;
          desc = `Checkpoint saved at Level ${currentLevel}! Use RESTORE_CHECKPOINT to return.`;
          break;
        case 'RESTORE_CHECKPOINT':
          if (checkpointLevel !== null) {
            setCurrentLevel(checkpointLevel);
            success = true;
            desc = `Restored to checkpoint: Level ${checkpointLevel}!`;
          } else {
            desc = "No checkpoint saved yet. Use CHECKPOINT first.";
          }
          break;
        case 'FULL_SEND':
          setActiveMods(prev => ({ ...prev, rainbowRoad: true, matrixRain: true, nyanTrail: true, glitchMob: true, turboClick: true }));
          success = true;
          desc = "FULL SEND! Five chaos mods activated simultaneously.";
          break;
        case 'KONAMI':
          unlockAchievement('konami_code');
          // confetti burst via event
          window.dispatchEvent(new Event('konamiConfetti'));
          success = true;
          desc = "↑↑↓↓←→←→BA — Hidden achievement unlocked!";
          break;
        case 'I_AM_GROOT':
          unlockAchievement('i_am_groot');
          success = true;
          desc = "I am Groot. 🌳 Hidden achievement unlocked!";
          break;
        case 'SEND_HELP':
          setWidgetMessage("[LORE]: The button was always real. The clicks were never yours.");
          success = true;
          desc = "Lore fragment decoded. Widget has received your distress signal.";
          break;
        case 'WHO_MADE_THIS':
          window.dispatchEvent(new Event('whoMadeThisCredits'));
          success = true;
          desc = "Credits sequence initiated. Scanning creator metadata...";
          break;
        // ── Batch-2: Persistent gameplay mods ────────────────────────
        case 'SAFE_MODE':
          setActiveMods(prev => ({ ...prev, safeMode: true }));
          success = true;
          desc = "Safe Mode ON! Hardcore crashes replaced with polite warnings.";
          break;
        case 'CASUAL_MODE':
          setActiveMods(prev => ({ ...prev, casualMode: true }));
          success = true;
          desc = "Casual Mode ON! All click quotas are globally disabled.";
          break;
        case 'DARK_SOULS':
          setActiveMods(prev => ({ ...prev, darkSouls: true }));
          // Also clamp hints to 1 max
          setHintsRemaining(prev => Math.min(prev, 1));
          success = true;
          desc = "DARK SOULS: Quota triggers at 75%. Hints capped at 1. You died.";
          break;
        case 'DOUBLE_CLICK':
          setActiveMods(prev => ({ ...prev, doubleClick: true }));
          success = true;
          desc = "Overclock! Each click counts twice toward your global total.";
          break;
        case 'ONE_SHOT':
          setActiveMods(prev => ({ ...prev, oneShot: true }));
          success = true;
          desc = "ONE SHOT loaded! A Force Win button now floats in the game window.";
          break;
        case 'IRON_MAN':
          setActiveMods(prev => ({ ...prev, ironMan: true }));
          success = true;
          desc = "IRON MAN armed. Any quota fail will trigger a full Factory Reset!";
          break;
        case 'YOLO_MODE':
          setActiveMods(prev => ({ ...prev, yoloMode: true }));
          success = true;
          desc = "YOLO MODE! Level progression is now completely random.";
          break;
        case 'SPEED_DEMON':
          setActiveMods(prev => ({ ...prev, speedDemon: true }));
          // Backdate the timer by 5 minutes to grant bonus time advantage
          setGameStartTime(prev => prev ? prev - 5 * 60 * 1000 : Date.now() - 5 * 60 * 1000);
          success = true;
          desc = "SPEED DEMON! Timer backdated 5 minutes. Show them what you've got.";
          break;
        // ── Batch-2: Visual mods ──────────────────────────────────────
        case 'MIRROR_WORLD':
          setActiveMods(prev => ({ ...prev, mirrorWorld: true }));
          success = true;
          desc = "MIRROR WORLD! The entire OS is now horizontally flipped.";
          break;
        case 'DRUNK_MODE':
          setActiveMods(prev => ({ ...prev, drunkMode: true }));
          success = true;
          desc = "DRUNK_MODE! All windows now sway and wobble unsteadily.";
          break;
        case 'INVISIBLE_BTN':
          setActiveMods(prev => ({ ...prev, invisibleBtn: true }));
          success = true;
          desc = "INVISIBLE_BTN! Submit buttons are now invisible. Good luck finding them.";
          break;
        case 'TINY_OS':
          setActiveMods(prev => ({ ...prev, tinyOS: true }));
          success = true;
          desc = "TINY_OS! The entire OS is now scaled to 60%. Squint harder.";
          break;
        case 'SCREENSAVER':
          setActiveMods(prev => ({ ...prev, screensaver: true }));
          success = true;
          desc = "SCREENSAVER! A bouncing ball now roams your desktop.";
          break;
        case 'DEFRAG':
          setActiveMods(prev => ({ ...prev, defrag: true }));
          window.dispatchEvent(new Event('startDefrag'));
          success = true;
          desc = "DEFRAG initiated! Running disk optimisation for 6 seconds...";
          break;
        case 'TASKBAR_GONE':
          setActiveMods(prev => ({ ...prev, taskbarGone: true }));
          success = true;
          desc = "TASKBAR_GONE! The taskbar has vanished. Use Alt+Shift shortcuts.";
          break;
        case 'DEVELOPER':
          setActiveMods(prev => ({ ...prev, developer: true }));
          success = true;
          desc = "DEV BUILD watermark applied. Unauthorised access logged.";
          break;
        case 'DIALUP':
          setActiveMods(prev => ({ ...prev, dialup: true }));
          success = true;
          desc = "DIALUP! Every click now plays a modem screech. Connecting...";
          break;
        default:
          break;
      }

      if (success) {
        playSound('success', isMuted);
        setInjectedDisk(code);
        setLoadStatus(`DISK READ SUCCESS! Sector loaded. Applied: ${code}`);
        setWidgetMessage(`[SYSTEM ALERT]: Disk injected: ${desc}`);
        setDiskCode("");
      } else {
        playSound('error', isMuted);
        setLoadStatus(`SECTOR CORRUPTED. E-102: Unknown Disk String or Bad Sector.`);
      }
    }, 1200);
  };

  const handleEject = () => {
    playSound('click', isMuted);
    setLoadStatus("Retracting head ... Ejecting Floppy...");

    setTimeout(() => {
      playSound('success', isMuted);
      setActiveMods({
        godMode: false, widgetSpin: false, mumbleMode: false,
        rainbowRoad: false, petStore: false, classicGrid: false,
        glitchMob: false, turboClick: false, matrixRain: false,
        nyanTrail: false, bigFont: false, coffeeBreak: false,
        safeMode: false, casualMode: false, darkSouls: false,
        doubleClick: false, oneShot: false, ironMan: false,
        yoloMode: false, speedDemon: false,
        mirrorWorld: false, drunkMode: false, invisibleBtn: false,
        tinyOS: false, screensaver: false, defrag: false,
        taskbarGone: false, developer: false, dialup: false
      });
      setInjectedDisk(null);
      setLoadStatus("Drive Empty ... Safe to insert.");
      setDiskCode("");
    }, 800);
  };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={200} initialY={150} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', width: '380px' }}>

          <div className="win95-title" style={{ cursor: 'move' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>💾 Drive_A.exe</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className={winState.isPinned ? "win95-in" : "win95-out"} onClick={() => updateWindow('injector', { isPinned: !winState.isPinned })} title="Always on top">📌</button>
              <button className="win95-out" onClick={() => updateWindow('injector', { isMinimized: true })} title="Minimize">_</button>
              <button className="win95-out" onClick={() => updateWindow('injector', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px' }}>

            {/* The visual beige Floppy Shutter slot! */}
            <div className="floppy-slot-ui" style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'stretch' }}>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#444', fontWeight: 'bold' }}>3.5" FLOPPY DRIVE A:</span>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: injectedDisk ? '#00FF00' : '#440000', border: '1px solid black', boxShadow: injectedDisk ? '0 0 6px #00FF00' : 'none' }} />
              </div>

              {/* Physical insertion slot graphics */}
              <div className="win95-in" style={{ backgroundColor: '#222', height: '35px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {injectedDisk ? (
                  <div className="win95-out" style={{ width: '90%', height: '80%', display: 'flex', alignItems: 'center', padding: '5px', fontSize: '11px', fontWeight: 'bold', borderBottomWidth: '4px', backgroundColor: '#3b5998', color: '#fff', animation: 'floppy-in 0.4s ease-out' }}>
                    💾 DISK: {injectedDisk}
                  </div>
                ) : (
                  <div style={{ width: '95%', height: '5px', backgroundColor: '#000', borderRadius: '2px' }} />
                )}
              </div>

              <style>{`
                @keyframes floppy-in { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
              `}</style>
            </div>

            <form onSubmit={handleInject} style={{ display: 'flex', gap: '5px', flexDirection: 'column' }}>
              <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Insert Virtual Disk Key:</label>
              <div style={{ display: 'flex', gap: '5px' }}>
                <input
                  type="text"
                  value={diskCode}
                  onChange={(e) => setDiskCode(e.target.value)}
                  disabled={!!injectedDisk}
                  placeholder=""
                  style={{ flex: 1, padding: '4px', border: '2px inset #fff', fontFamily: 'monospace', fontSize: '13px' }}
                />
                {!injectedDisk ? (
                  <button type="submit" className="submit-btn" style={{ padding: '4px 10px', fontSize: '12px' }}>Inject</button>
                ) : (
                  <button type="button" className="win95-out" onClick={handleEject} style={{ padding: '4px 10px', fontSize: '12px', fontWeight: 'bold', color: 'red' }}>Eject</button>
                )}
              </div>
            </form>

            <div className="win95-in" style={{ padding: '8px', fontSize: '11px', fontFamily: 'monospace', backgroundColor: '#000000', color: '#00FF00', minHeight: '36px', boxSizing: 'border-box' }}>
              {loadStatus}
            </div>

            {/* List active modifications */}
            {Object.values(activeMods).some(v => v === true) && (
              <div style={{ fontSize: '11px' }}>
                <strong style={{ color: '#800000' }}>Active Modifiers:</strong>
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '15px' }}>
                  {activeMods.godMode && <li>🛡️ Quota Ignored (God Mode)</li>}
                  {activeMods.widgetSpin && <li>🌀 Spinner Saboteur Active</li>}
                  {activeMods.mumbleMode && <li>🗣️ Simlish Dialogue Scrambler</li>}
                  {activeMods.rainbowRoad && <li>🌈 Rainbow Background Cycles</li>}
                  {activeMods.petStore && <li>🐶 Dynamic Animal Avatars</li>}
                  {activeMods.classicGrid && <li>🌐 Isometric Retro Digital Net</li>}
                  {activeMods.glitchMob && <li>⚡ Micro Jitter Screen Glitches</li>}
                  {activeMods.turboClick && <li>🔴 Turbo Submit Pulse Active</li>}
                  {activeMods.matrixRain && <li>💚 Matrix Rain Overlay Active</li>}
                  {activeMods.nyanTrail && <li>🌈 Nyan Cursor Trail Active</li>}
                  {activeMods.bigFont && <li>🔠 Font Inflator Active (140%)</li>}
                  {activeMods.coffeeBreak && <li>☕ Widget on Coffee Break</li>}
                  {activeMods.safeMode && <li>🛡 Safe Mode ON (no BSOD)</li>}
                  {activeMods.casualMode && <li>😎 Casual Mode (no quotas)</li>}
                  {activeMods.darkSouls && <li>💀 Dark Souls (75% quota, 1 hint)</li>}
                  {activeMods.doubleClick && <li>✌️ Double Click Counter</li>}
                  {activeMods.oneShot && <li>⚡ One Shot (Force Win button)</li>}
                  {activeMods.ironMan && <li>🦾 Iron Man (fail = factory reset)</li>}
                  {activeMods.yoloMode && <li>🎲 YOLO Mode (random levels)</li>}
                  {activeMods.speedDemon && <li>🏎️ Speed Demon (timer -5min)</li>}
                  {activeMods.mirrorWorld && <li>🪞 Mirror World Active</li>}
                  {activeMods.drunkMode && <li>🍺 Drunk Mode (windows sway)</li>}
                  {activeMods.invisibleBtn && <li>👻 Invisible Submit Buttons</li>}
                  {activeMods.tinyOS && <li>🔬 Tiny OS (60% scale)</li>}
                  {activeMods.screensaver && <li>💾 Screensaver Active</li>}
                  {activeMods.taskbarGone && <li>🚫 Taskbar Hidden</li>}
                  {activeMods.developer && <li>⚠️ Dev Build Watermark</li>}
                  {activeMods.dialup && <li>📡 Dial-Up Mode Active</li>}
                </ul>
              </div>
            )}

          </div>
        </div>
      </Draggable>
    </div>
  );
};

// ==========================================
// RUN HISTORY WINDOW
// ==========================================
const HistoryWindow = () => {
  const { windows, updateWindow, runHistory } = useContext(GameContext);
  const winState = windows.history;

  if (!winState.isOpen) return null;

  // THE FIX: Natively draws and exports a 90s-styled PNG Certificate!
  const downloadCertPNG = (run) => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    // Draw Background
    ctx.fillStyle = '#000080'; // Classic Windows Blue
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Inner Box
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(20, 20, 760, 560);

    // Draw Inner Border
    ctx.strokeStyle = '#C0C0C0';
    ctx.lineWidth = 10;
    ctx.strokeRect(25, 25, 750, 550);

    // Text Setup
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';

    // Header
    ctx.font = 'bold 36px "Courier New", Courier, monospace';
    ctx.fillText('FakeOS_95 VICTORY CERTIFICATE', 400, 100);

    // Line separator
    ctx.beginPath();
    ctx.moveTo(100, 130);
    ctx.lineTo(700, 130);
    ctx.stroke();

    // Details
    ctx.textAlign = 'left';
    ctx.font = '24px "Courier New", Courier, monospace';
    ctx.fillText(`Registered User: ${run.name}`, 100, 180);
    ctx.fillText(`Date of Hack:    ${run.date}`, 100, 220);

    ctx.fillStyle = '#000080';
    ctx.font = 'bold 28px "Courier New", Courier, monospace';
    ctx.fillText(`Rank: ${run.title}`, 100, 280);

    ctx.fillStyle = '#000000';
    ctx.font = '24px "Courier New", Courier, monospace';
    ctx.fillText(`Levels Cleared:  ${run.levels} / 50`, 100, 340);
    ctx.fillText(`Global Clicks:   ${run.clicks}`, 100, 380);
    ctx.fillText(`Game Mode:       ${run.mode}`, 100, 420);
    ctx.fillText(`Total Uptime:    ${run.time}`, 100, 460);

    // Footer
    ctx.textAlign = 'center';
    ctx.font = 'italic 20px "Courier New", Courier, monospace';
    ctx.fillStyle = '#555555';
    ctx.fillText('"I am never clicking a button again."', 400, 540);

    // Trigger Image Download
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `FakeOS_Certificate_${run.name.replace(/\s+/g, '_')}.png`;
    a.click();
  };

  const zLayer = winState.isPinned ? 9999 : 1450;
  const maximizedStyles = winState.isMaximized ? { position: 'fixed', top: 0, left: 0, width: '100vw', height: 'calc(100vh - 40px)' } : { width: '450px', height: '350px' };

  return (
    <div style={{ display: winState.isMinimized ? 'none' : 'block' }}>
      <Draggable initialX={100} initialY={100} dragHandleClass="win95-title" zIndex={zLayer}>
        <div className="win95-out" style={{ display: 'flex', flexDirection: 'column', ...maximizedStyles }}>

          <div className="win95-title" style={{ cursor: winState.isMaximized ? 'default' : 'move' }}>
            <span>📜 {winState.title}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <button className="win95-out" onClick={() => updateWindow('history', { isOpen: false })} title="Close">X</button>
            </div>
          </div>

          <div style={{ padding: '10px', flex: 1, overflowY: 'auto', backgroundColor: 'var(--win-bg)' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Archived System Overrides ({runHistory.length})</p>

            {runHistory.length === 0 ? (
              <div className="win95-in" style={{ padding: '20px', backgroundColor: 'white', textAlign: 'center', color: '#888' }}>
                No completed runs found. Beat Level 50 to generate a certificate.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {runHistory.map((run, index) => (
                  <div key={index} className="win95-in" style={{ backgroundColor: '#fff', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', color: '#000080', fontSize: '14px' }}>{run.title}</div>
                      <div style={{ fontSize: '12px', color: '#555' }}>
                        {run.date} | Clicks: {run.clicks} | {run.mode}
                      </div>
                    </div>
                    <button className="win95-out" onClick={() => downloadCertPNG(run)} style={{ cursor: 'pointer', padding: '5px' }}>
                      💾 Export.PNG
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Draggable>
    </div>
  );
};

// ==========================================
// 4. MAIN APP COMPONENT
// ==========================================
const FakeOS = () => {
  const {
    currentLevel, setAppOpacity, appOpacity,
    isStartMenuOpen, setIsStartMenuOpen,
    rebootKey, setRebootKey,
    windows, updateWindow, unlockAchievement,
    currentTheme, setCurrentTheme,
    isHardcoreUnlocked, isHardcoreModeActive, setIsHardcoreModeActive, triggerBSOD,
    isNGPUnlocked, isNGPActive, setIsNGPActive,
    isSpeedrunModeActive, setIsSpeedrunModeActive,
    isBooting, showWelcome,
    factoryReset, masterBoot, isCRTEnabled, setIsCRTEnabled,
    isScanlinesEnabled, setIsScanlinesEnabled,
    playerName,
    customThemeColors, activeMods, setActiveMods,
    setWidgetMessage
  } = useContext(GameContext);

  const customThemeStyles = currentTheme === 'custom' ? {
    '--bg-color': customThemeColors.bgColor,
    '--win-bg': customThemeColors.winBg,
    '--win-border-light': customThemeColors.winBorderLight,
    '--win-border-dark': customThemeColors.winBorderDark,
    '--win-title-bg': customThemeColors.winTitleBg,
    '--win-title-text': customThemeColors.winTitleText,
    '--text-main': customThemeColors.textMain,
    '--btn-glow': customThemeColors.btnGlow
  } : {};

  const [deletedIcons, setDeletedIcons] = useState([]);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    setIsGlitching(true);
    const timer = setTimeout(() => setIsGlitching(false), 350);
    return () => clearTimeout(timer);
  }, [currentLevel, rebootKey]);

  useEffect(() => {
    if (!activeMods.glitchMob) return;
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 350);
    }, 4500);
    return () => clearInterval(glitchInterval);
  }, [activeMods.glitchMob]);

  // MATRIX_RAIN — green falling code on a canvas overlay
  useEffect(() => {
    if (!activeMods.matrixRain) return;
    const canvas = document.getElementById('matrix-rain-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cols = Math.floor(canvas.width / 16);
    const drops = Array(cols).fill(1);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&コンピューターｦｧｨｩｪｫｬｭｮｯｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ';
    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00FF41';
      ctx.font = '14px monospace';
      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * 16, y * 16);
        if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };
    const interval = setInterval(draw, 50);
    const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { clearInterval(interval); window.removeEventListener('resize', onResize); };
  }, [activeMods.matrixRain]);

  // NYAN_TRAIL — rainbow dots following mouse
  useEffect(() => {
    if (!activeMods.nyanTrail) return;
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#8b00ff', '#ff69b4'];
    let colorIdx = 0;
    const handleMouseMove = (e) => {
      const dot = document.createElement('div');
      dot.className = 'nyan-trail-dot';
      const size = Math.random() * 8 + 5;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - size / 2}px`;
      dot.style.top = `${e.clientY - size / 2}px`;
      dot.style.backgroundColor = colors[colorIdx % colors.length];
      colorIdx++;
      document.body.appendChild(dot);
      setTimeout(() => { if (dot.parentNode) dot.parentNode.removeChild(dot); }, 700);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [activeMods.nyanTrail]);

  // COFFEE_BREAK — auto-reverts Widget after 30 seconds
  useEffect(() => {
    if (!activeMods.coffeeBreak) return;
    const timer = setTimeout(() => {
      setActiveMods(prev => ({ ...prev, coffeeBreak: false }));
    }, 30000);
    return () => clearTimeout(timer);
  }, [activeMods.coffeeBreak]);

  // DEFRAG — 6-second overlay then auto-clear
  const [isDefragging, setIsDefragging] = useState(false);
  useEffect(() => {
    const onDefrag = () => {
      setIsDefragging(true);
      setTimeout(() => {
        setIsDefragging(false);
        setActiveMods(prev => ({ ...prev, defrag: false }));
      }, 6000);
    };
    window.addEventListener('startDefrag', onDefrag);
    return () => window.removeEventListener('startDefrag', onDefrag);
  }, []);

  // SCREENSAVER — bouncing ball via requestAnimationFrame
  const ssRef = useRef({ x: 120, y: 120, vx: 2.5, vy: 1.8 });
  const [ssPos, setSsPos] = useState({ x: 120, y: 120 });
  useEffect(() => {
    if (!activeMods.screensaver) return;
    let frameId;
    const animate = () => {
      const s = ssRef.current;
      s.x += s.vx;
      s.y += s.vy;
      if (s.x <= 0 || s.x >= window.innerWidth - 80) s.vx = -s.vx;
      if (s.y <= 0 || s.y >= window.innerHeight - 50) s.vy = -s.vy;
      setSsPos({ x: s.x, y: s.y });
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [activeMods.screensaver]);

  // KONAMI confetti burst
  useEffect(() => {
    const onKonami = () => {
      const colors = ['#ff0', '#f0f', '#0ff', '#f60', '#0f0', '#f00'];
      for (let i = 0; i < 60; i++) {
        const el = document.createElement('div');
        el.className = 'konami-confetti';
        el.style.left = `${Math.random() * 100}vw`;
        el.style.top = `${Math.random() * 40}vh`;
        el.style.width = `${Math.random() * 10 + 6}px`;
        el.style.height = `${Math.random() * 10 + 6}px`;
        el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        el.style.animationDelay = `${Math.random() * 0.4}s`;
        document.body.appendChild(el);
        setTimeout(() => el.parentNode && el.parentNode.removeChild(el), 1500);
      }
    };
    window.addEventListener('konamiConfetti', onKonami);
    return () => window.removeEventListener('konamiConfetti', onKonami);
  }, []);

  // WHO_MADE_THIS — show credits in Widget message
  useEffect(() => {
    const onCredits = () => {
      setWidgetMessage('[CREDITS]: Built with ❤️ by the FakeOS dev. Powered by React, Web Audio API & chaos.');
    };
    window.addEventListener('whoMadeThisCredits', onCredits);
    return () => window.removeEventListener('whoMadeThisCredits', onCredits);
  }, []);

  // ==========================================
  // GLOBAL KEYBOARD SHORTCUTS
  // ==========================================
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      // Prevent triggering shortcuts if the user is actively typing in a text box!
      const activeTag = document.activeElement.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;

      // Check if BOTH Alt and Shift are held down
      if (e.altKey && e.shiftKey) {
        switch (e.key.toLowerCase()) {
          case 'm': // Start Menu
            e.preventDefault();
            setIsStartMenuOpen(prev => !prev);
            break;
          case 's': // Settings
            e.preventDefault();
            updateWindow('settings', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 'l': // Level Select
            e.preventDefault();
            updateWindow('selector', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 't': // Task Manager
            e.preventDefault();
            updateWindow('taskManager', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 'a': // Achievements
            e.preventDefault();
            updateWindow('achievements', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 'h': // Help
            e.preventDefault();
            updateWindow('help', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 'd': // Theme Designer
            e.preventDefault();
            updateWindow('designer', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 'i': // Floppy Injector
            e.preventDefault();
            updateWindow('injector', { isOpen: true, isMinimized: false });
            setIsStartMenuOpen(false);
            break;
          case 'r': // Reboot Level
            e.preventDefault();
            setRebootKey(prev => prev + 1);
            setIsStartMenuOpen(false);
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [updateWindow, setIsStartMenuOpen, setRebootKey]);

  // NEW: Effect for Multitasker's Demise
  useEffect(() => {
    if (windows.game.isOpen && windows.selector.isOpen && windows.settings.isOpen && windows.taskManager.isOpen && windows.achievements.isOpen) {
      unlockAchievement('multitasker');
    }
  }, [windows, unlockAchievement]);

  const handleRecycleDrop = (e) => {
    const data = e.dataTransfer.getData('text/plain');
    if (data === 'widget.exe') window.dispatchEvent(new Event('widgetDeleted'));
    if (data === 'widget_bodyguard') window.dispatchEvent(new Event('bodyguardDeleted'));

    // E-Waste Achievement
    if (data === 'energy') unlockAchievement('e_waste');

    // Clean Slate Achievement
    if (data.startsWith('icon_')) {
      const iconName = data.replace('icon_', '');
      setDeletedIcons(prev => {
        const next = [...prev, iconName];
        if (next.length === 3) { // Trigger when all 3 standard icons are binned
          unlockAchievement('clean_slate');
        }
        return next;
      });
    }
  };

  return (
    <>
      {/* 1. The Boot Sequence stays on top */}
      {isBooting && <BIOSBootSequence />}

      {/* 2. THE FIX: This single wrapper actually encloses the entire desktop and hides it during boot! */}
      <div
        className={`win95-bg theme-${currentTheme} ${isGlitching ? 'screen-glitched' : ''} ${activeMods.turboClick ? 'turbo-click-active' : ''} ${activeMods.bigFont ? 'big-font-active' : ''} ${activeMods.mirrorWorld ? 'mirror-world-active' : ''} ${activeMods.tinyOS ? 'tiny-os-active' : ''} ${activeMods.drunkMode ? 'drunk-mode-active' : ''} ${activeMods.invisibleBtn ? 'invisible-submit-active' : ''}`}
        onClick={() => setSelectedIcon(null)}
        style={{
          display: isBooting ? 'none' : 'block',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          position: 'relative',
          animation: activeMods.rainbowRoad ? 'rainbow-bg-anim 8s linear infinite' : undefined,
          ...customThemeStyles
        }}
      >
        {activeMods.classicGrid && <div className="retro-grid-overlay" />}
        {activeMods.matrixRain && <canvas id="matrix-rain-canvas" className="matrix-rain-canvas" />}
        {activeMods.developer && <div className="developer-watermark" />}
        {activeMods.screensaver && (
          <div className="screensaver-ball" style={{ left: ssPos.x, top: ssPos.y }}>📀 FakeOS</div>
        )}
        {isDefragging && (
          <div className="defrag-overlay">
            <h2>MS-DOS Defragmentation Utility v6.22</h2>
            <p>Drive C: │ Clusters: 2048 │ Bad Sectors: 0</p>
            <div className="defrag-bar">
              {Array.from({ length: 80 }).map((_, i) => (
                <div key={i} className="defrag-block" style={{
                  backgroundColor: i < 55 ? '#0000AA' : i < 65 ? '#AAAAAA' : '#FFFFFF',
                  border: '1px solid #000055'
                }} />
              ))}
            </div>
            <p style={{ color: '#00FF00', marginTop: '20px' }}>█ Optimising cluster chain... Please wait.</p>
            <p style={{ marginTop: '10px' }}>% Complete: <span style={{ color: '#FFFF00' }}>████████░░ 84%</span></p>
          </div>
        )}

        {/* Global style block to fix disabled buttons */}
        <style>{`
          button:disabled, .submit-btn:disabled {
            opacity: 0.6 !important;
            cursor: not-allowed !important;
            filter: grayscale(100%) !important;
          }
          button:disabled:active, .submit-btn:disabled:active {
            transform: none !important;
            border-color: inherit !important;
          }
        `}</style>

        {/* THE FIX: Show Welcome Screen over the loaded desktop! */}
        {showWelcome && <WelcomeScreen />}

        {/* THE NEW CRT OVERLAY */}
        {isCRTEnabled && (
          <>
            <div style={{
              position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
              pointerEvents: 'none', zIndex: 99999, // On top of EVERYTHING
              background: `
                linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), 
                linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))`,
              backgroundSize: '100% 4px, 6px 100%',
              boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)', // Darkened corners
              animation: 'flicker 0.15s infinite'
            }} />
            <style>{`
              @keyframes flicker {
                0% { opacity: 0.98; }
                50% { opacity: 1; }
                100% { opacity: 0.99; }
              }
            `}</style>
          </>
        )}

        {/* 2. SCANLINES & REFRESH BAR */}
        {isScanlinesEnabled && (
          <>
            {/* Static horizontal scanlines */}
            <div style={{
              position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
              pointerEvents: 'none', zIndex: 99999,
              background: `linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%)`,
              backgroundSize: '100% 4px'
            }} />
            {/* Slow moving scrolling refresh line */}
            <div style={{
              position: 'fixed', top: 0, left: 0, width: '100vw', height: '10vh',
              pointerEvents: 'none', zIndex: 99999,
              background: 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.05) 50%, rgba(255,255,255,0))',
              opacity: 0.4,
              animation: 'scanlineScroll 8s linear infinite'
            }} />
            <style>{`
              @keyframes scanlineScroll {
                0% { transform: translateY(-10vh); }
                100% { transform: translateY(110vh); }
              }
            `}</style>
          </>
        )}

        <MetaHUD />

        {/* AESTHETIC PLAYER WATERMARK */}
        {playerName && (
          <div style={{
            position: 'absolute', top: '15px', right: '20px',
            fontFamily: "'VT323', monospace", fontSize: '24px',
            color: 'var(--text-main)', opacity: 0.4, pointerEvents: 'none',
            textShadow: '1px 1px 0px var(--win-border-light)'
          }}>
            🖥️ {playerName.toUpperCase()}'S PC
          </div>
        )}

        {/* THE NGP DESKTOP WATERMARK */}
        {isNGPActive && (
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            fontSize: '10vw', color: 'rgba(255, 0, 0, 0.15)', pointerEvents: 'none',
            zIndex: 0, fontWeight: 'bold', textAlign: 'center', whiteSpace: 'nowrap',
            fontFamily: "'VT323', monospace", textShadow: '5px 5px 0px rgba(100, 0, 0, 0.3)'
          }}>
            WARNING: NGP ACTIVE<br />WIDGET UNCHAINED
          </div>
        )}

        {/* (Optional) A sinister red tint overlay covering the whole OS */}
        {isNGPActive && (
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(255, 0, 0, 0.05)', pointerEvents: 'none', zIndex: 1
          }} />
        )}

        <DesktopIcon
          label="Recycle Bin"
          icon="🗑️"
          x={20} y={20}
          isSelected={selectedIcon === 'Recycle Bin'}
          onClick={() => setSelectedIcon('Recycle Bin')}
          onDropTarget={handleRecycleDrop}
          onDoubleClick={() => setDeletedIcons([])}
        />
        {!deletedIcons.includes('My Computer') && <DesktopIcon label="My Computer" icon="📁" x={20} y={100} isSelected={selectedIcon === 'My Computer'} onClick={() => setSelectedIcon('My Computer')} />}
        {!deletedIcons.includes('Settings') && <DesktopIcon label="Settings" icon="⚙️" x={20} y={180} isSelected={selectedIcon === 'Settings'} onClick={() => setSelectedIcon('Settings')} onDoubleClick={() => updateWindow('settings', { isOpen: true, isMinimized: false })} />}
        {!deletedIcons.includes('Level Select') && <DesktopIcon label="Level Select" icon="🗄️" x={20} y={260} isSelected={selectedIcon === 'Level Select'} onClick={() => setSelectedIcon('Level Select')} onDoubleClick={() => updateWindow('selector', { isOpen: true, isMinimized: false })} />}
        {!deletedIcons.includes('Theme Designer') && <DesktopIcon label="Theme Designer" icon="🎨" x={20} y={340} isSelected={selectedIcon === 'Theme Designer'} onClick={() => setSelectedIcon('Theme Designer')} onDoubleClick={() => updateWindow('designer', { isOpen: true, isMinimized: false })} />}

        {/* (The Factory Reset DesktopIcon was removed from here!) */}

        {currentLevel === 25 && windows.game.isMinimized && (
          <button
            className="submit-btn"
            style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, padding: '20px 40px', fontSize: '24px' }}
            onClick={() => {
              updateWindow('game', { isMinimized: false }); // Pop the window back up automatically!
              window.dispatchEvent(new Event('level25Solved'));
            }}
          >
            Submit
          </button>
        )}

        {/* THE UPGRADED START MENU */}
        {isStartMenuOpen && (
          <div
            className="start-menu win95-out"
            onMouseLeave={() => setActiveSubMenu(null)}
            style={{
              position: 'absolute', bottom: '38px', left: '2px', width: '250px',
              zIndex: 1500, display: 'flex', backgroundColor: 'var(--win-bg)'
            }}
          >
            {/* 1. THE CLASSIC VERTICAL BANNER (Now with Player Name!) */}
            <div style={{ width: '35px', background: 'linear-gradient(0deg, #000080 0%, #1084d0 100%)', display: 'flex', alignItems: 'flex-end', paddingBottom: '5px' }}>
              <div style={{ color: '#C0C0C0', fontFamily: "'VT323', monospace", fontSize: '22px', transform: 'rotate(-90deg)', transformOrigin: 'left bottom', marginLeft: '28px', whiteSpace: 'nowrap', letterSpacing: '1px' }}>
                Fake<span style={{ color: 'white' }}>OS</span> <span style={{ fontSize: '14px', color: '#888' }}>v1.0</span>
                <div style={{ color: 'white', fontSize: '16px', marginTop: '10px' }}>{playerName}</div>
              </div>
            </div>

            {/* 2. MENU ITEMS */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2px' }}>

              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => { updateWindow('settings', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>⚙️</span>Settings</div>
                <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+S</span>
              </div>

              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => { updateWindow('selector', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>🗄️</span>Level Select</div>
                <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+L</span>
              </div>

              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => { updateWindow('taskManager', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>📊</span> Task Manager</div>
                <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+T</span>
              </div>

              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => { updateWindow('achievements', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>🏆</span> Achievements</div>
                <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+A</span>
              </div>

              <div style={{ borderTop: '1px solid var(--win-border-dark)', borderBottom: '1px solid var(--win-border-light)', margin: '2px 2px' }} />

              {/* NEW: Run History Button */}
              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }} onClick={() => { updateWindow('history', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <span style={{ fontSize: '20px' }}>📜</span>History
              </div>

              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => { updateWindow('help', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>❓</span>Help</div>
                <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+H</span>
              </div>

              <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={() => { updateWindow('designer', { isOpen: true, isMinimized: false }); setIsStartMenuOpen(false); }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>🎨</span>Theme Designer</div>
                <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+D</span>
              </div>



              <div style={{ borderTop: '1px solid var(--win-border-dark)', borderBottom: '1px solid var(--win-border-light)', margin: '2px 2px' }} />


              {/* 3. NESTED THEMES & LOOK MENU (2 Columns) */}
              <div onMouseEnter={() => setActiveSubMenu('themes')} style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', backgroundColor: activeSubMenu === 'themes' ? '#000080' : 'transparent', color: activeSubMenu === 'themes' ? 'white' : 'var(--text-main)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>🎨</span>Themes</div>
                <span style={{ fontSize: '10px' }}>▶</span>

                {activeSubMenu === 'themes' && (
                  <div className="win95-out" style={{
                    position: 'absolute', left: '100%', bottom: '-2px', /* THE FIX: Anchored to the bottom so it grows UPWARDS */
                    width: '300px', backgroundColor: 'var(--win-bg)', color: 'var(--text-main)',
                    display: 'flex', padding: '4px', zIndex: 1600, gap: '10px'
                  }}>
                    {/* Column 1: Themes */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ padding: '4px 8px', fontWeight: 'bold', borderBottom: '1px solid var(--win-border-dark)', marginBottom: '4px' }}>OS Theme</div>
                      <div style={{ padding: '6px 8px', cursor: 'pointer', backgroundColor: currentTheme === 'classic' ? 'var(--win-title-bg)' : '', color: currentTheme === 'classic' ? 'white' : '' }} onClick={() => setCurrentTheme('classic')}>Classic 90s</div>
                      <div style={{ padding: '6px 8px', cursor: 'pointer', backgroundColor: currentTheme === 'cyberpunk' ? 'var(--win-title-bg)' : '', color: currentTheme === 'cyberpunk' ? 'white' : '' }} onClick={() => setCurrentTheme('cyberpunk')}>Cyberpunk</div>
                      <div style={{ padding: '6px 8px', cursor: 'pointer', backgroundColor: currentTheme === 'vaporwave' ? 'var(--win-title-bg)' : '', color: currentTheme === 'vaporwave' ? 'white' : '' }} onClick={() => setCurrentTheme('vaporwave')}>Vaporwave</div>
                      <div style={{ padding: '6px 8px', cursor: 'pointer', backgroundColor: currentTheme === 'darkmode' ? 'var(--win-title-bg)' : '', color: currentTheme === 'darkmode' ? 'white' : '' }} onClick={() => setCurrentTheme('darkmode')}>Dark Mode</div>
                      <div style={{ padding: '6px 8px', cursor: 'pointer', backgroundColor: currentTheme === 'custom' ? 'var(--win-title-bg)' : '', color: currentTheme === 'custom' ? 'white' : '' }} onClick={() => setCurrentTheme('custom')}>Custom Theme</div>
                    </div>

                    <div style={{ width: '2px', backgroundColor: 'var(--win-border-dark)', borderRight: '1px solid var(--win-border-light)' }} />

                    {/* Column 2: Look */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ padding: '4px 8px', fontWeight: 'bold', borderBottom: '1px solid var(--win-border-dark)', marginBottom: '4px' }}>Screen Filter</div>

                      {/* The Checkbox Toggle */}
                      <div style={{ padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => setIsCRTEnabled(!isCRTEnabled)}>
                        <div className="win95-in" style={{ width: '14px', height: '14px', backgroundColor: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '12px', color: 'black' }}>
                          {isCRTEnabled ? '✔' : ''}
                        </div>
                        CRT Monitor
                      </div>

                      {/* THE FIX: The Scanlines Toggle */}
                      <div style={{ padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => setIsScanlinesEnabled(!isScanlinesEnabled)}>
                        <div className="win95-in" style={{ width: '14px', height: '14px', backgroundColor: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '12px', color: 'black' }}>
                          {isScanlinesEnabled ? '✔' : ''}
                        </div>
                        Scanlines
                      </div>

                    </div>
                  </div>
                )}
              </div>

              {/* 4. NESTED MODES MENU */}
              <div onMouseEnter={() => setActiveSubMenu('modes')} style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', backgroundColor: activeSubMenu === 'modes' ? '#000080' : 'transparent', color: activeSubMenu === 'modes' ? 'white' : 'var(--text-main)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>🕹️</span>Modes</div>
                <span style={{ fontSize: '10px' }}>▶</span>

                {activeSubMenu === 'modes' && (
                  <div className="win95-out" style={{
                    position: 'absolute', left: '100%', bottom: '-2px', /* Anchored to bottom */
                    width: '200px', backgroundColor: 'var(--win-bg)', color: 'var(--text-main)',
                    display: 'flex', flexDirection: 'column', padding: '4px', zIndex: 1600, gap: '4px'
                  }}>
                    {/* Keep your existing Modes buttons here... */}
                    <button className={isSpeedrunModeActive ? "win95-in" : "win95-out"} style={{ cursor: 'pointer', padding: '6px', width: '100%', backgroundColor: isSpeedrunModeActive ? '#000080' : 'var(--win-bg)', color: isSpeedrunModeActive ? 'white' : 'var(--text-main)', fontWeight: 'bold' }} onClick={() => setIsSpeedrunModeActive(!isSpeedrunModeActive)}>
                      {isSpeedrunModeActive ? "⏱️ Speedrun: ON" : "Speedrun: OFF"}
                    </button>
                    {isHardcoreUnlocked && (
                      <button className={isHardcoreModeActive ? "win95-in" : "win95-out"} style={{ cursor: 'pointer', padding: '6px', width: '100%', backgroundColor: isHardcoreModeActive ? '#800000' : 'var(--win-bg)', color: isHardcoreModeActive ? 'white' : 'var(--text-main)', fontWeight: 'bold', border: '2px solid red' }} onClick={() => setIsHardcoreModeActive(!isHardcoreModeActive)}>
                        {isHardcoreModeActive ? "🔥 HARDCORE: ON" : "Hardcore Mode"}
                      </button>
                    )}
                    {isNGPUnlocked && (
                      <button className={isNGPActive ? "win95-in" : "win95-out"} style={{ cursor: 'pointer', padding: '6px', width: '100%', backgroundColor: isNGPActive ? '#4B0082' : 'var(--win-bg)', color: isNGPActive ? '#00FF00' : 'var(--text-main)', fontWeight: 'bold', border: '2px solid purple' }} onClick={() => setIsNGPActive(!isNGPActive)}>
                        {isNGPActive ? "👾 NGP: ACTIVE" : "New Game+"}
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid var(--win-border-dark)', borderBottom: '1px solid var(--win-border-light)', margin: '2px 2px' }} />

              {/* 5. NESTED POWER & BOOT MENU */}
              <div onMouseEnter={() => setActiveSubMenu('boot')} style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', backgroundColor: activeSubMenu === 'boot' ? '#000080' : 'transparent', color: activeSubMenu === 'boot' ? 'white' : 'var(--text-main)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '20px' }}>⚠️</span>Boot Options</div>
                <span style={{ fontSize: '10px' }}>▶</span>

                {activeSubMenu === 'boot' && (
                  <div className="win95-out" style={{
                    position: 'absolute', left: '100%', bottom: '-2px', /* Anchored to bottom */
                    width: '240px', backgroundColor: 'var(--win-bg)', color: 'var(--text-main)',
                    display: 'flex', flexDirection: 'column', padding: '2px', zIndex: 1600
                  }}>
                    {/* Keep your existing Boot options here... */}
                    <div style={{ padding: '8px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }} onClick={() => { setRebootKey(prev => prev + 1); setIsStartMenuOpen(false); }}><span style={{ fontSize: '18px' }}>🔄</span> Soft Reboot (Level)</div> <span style={{ fontSize: '10px', color: '#888' }}>Alt+Shift+R</span>
                    <div style={{ borderTop: '1px solid var(--win-border-dark)', borderBottom: '1px solid var(--win-border-light)', margin: '2px 2px' }} />
                    <div style={{ padding: '8px 10px', cursor: 'pointer', color: '#ff6600', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }} onClick={() => { if (window.confirm("FORMAT C: Restart the game from Level 1? (Keeps Achievements & Unlocked Levels)")) { factoryReset(); setIsStartMenuOpen(false); } }}><span style={{ fontSize: '18px' }}>💾</span> Format C: (Reset Run)</div>
                    <div style={{ borderTop: '1px solid var(--win-border-dark)', borderBottom: '1px solid var(--win-border-light)', margin: '2px 2px' }} />
                    <div style={{ padding: '8px 10px', cursor: 'pointer', color: 'red', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }} onClick={() => { if (window.confirm("BIOS FLASH: This will erase absolutely EVERYTHING. Achievements, themes, locks, and modes will be lost. Proceed?")) { masterBoot(); setIsStartMenuOpen(false); } }}><span style={{ fontSize: '18px' }}>☢️</span> BIOS Flash (Master Wipe)</div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        <AppWindow key={`${currentLevel}-${rebootKey}`} />
        <LevelSelectorWindow />
        <SettingsWindow />
        <TaskManagerWindow />
        <HelpWindow />
        {currentLevel > 50 && <VictoryScreen />}
        <AchievementToast />
        <AchievementsWindow />
        <WidgetAssistant />
        <HistoryWindow />
        <CustomThemeDesignerWindow />
        <VirtualFloppyDiskInjectorWindow />
        {triggerBSOD && <FatalBSOD />}
        <Taskbar />
      </div>
    </>
  );
};

export default function App() {
  return (
    <GameProvider>
      <FakeOS />
    </GameProvider>
  );
}