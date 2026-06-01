# <p align="center"><img src="./public/click_submit_banner.png" alt="Click to Submit Banner" width="100%" /></p>

<h1 align="center">👾 CLICK TO SUBMIT 🖱️</h1>

<p align="center">
  <strong>A Nostalgic, Mind-Bending Retro OS Puzzle Game running on FakeOS_95</strong>
</p>

<p align="center">
  <a href="https://clicktosubmit.netlify.app/">
    <img src="https://img.shields.io/badge/Live_Demo-https%3A%2F%2Fclicktosubmit.netlify.app%2F-008080?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Demo" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/OS_Style-Windows_95-C0C0C0?style=flat-square" alt="OS Style" />
  <img src="https://img.shields.io/badge/Levels-50_Stages-FF6B6B?style=flat-square" alt="Levels" />
  <img src="https://img.shields.io/badge/AI_Boss-Widget-purple?style=flat-square" alt="AI Boss" />
</p>

---

## 💾 The Concept: Welcome to FakeOS_95

**Click to Submit** (running on the deeply unstable, vintage operating system **FakeOS_95**) is an immersive, nostalgic puzzle game styled after classic 90s desktop operating environments. 

Your objective seems deceptively simple: **Find and click the "Submit" button on all 50 levels.**

However, the system's core interface is corrupted, your mouse drivers are malfunctioning, and a mischievous, semi-sentient system assistant named **Widget** is actively rewriting the code to stop you. Across **50 hand-crafted levels**, you will have to bypass endless dialogue loops, battle simulated system lags, manipulate time, search system sources, perform virtual hardware priority overrides, and shake window frames just to click a single button.

---

## 📐 System Flowchart & Game Loop

Below is the complete architectural state machine of FakeOS_95, showing how players transition from booting, customizing, and choosing game modes, to solving level puzzles and completing the system override:

```mermaid
graph TD
    A[Power On / Soft Reboot] --> B{F2 / Del Pressed?}
    B -- Yes --> C[CMOS BIOS Setup Utility]
    B -- No --> D[FakeOS Boot Sequence]
    C -->|Save & Exit| D
    D --> E[User Registration & Welcome Screen]
    E --> F[FakeOS Desktop Loaded]
    F --> G[Start Level_01.exe]
    G --> H{Game Mode Selected}
    
    H -->|Standard Mode| I[Unlimited soft-reboots on Click Limit Exceeded]
    H -->|Hardcore Mode| J[Exceeding Click Limit triggers Fatal BSOD & Save Wipe]
    H -->|New Game+ NGP| K[Infinite Click Limits + Unchained Widget Sabotages]
    
    I --> L{Level Submit Clicked?}
    J --> L
    K --> L
    
    L -- Yes --> M{Level 50 Cleared?}
    L -- No --> H
    
    M -- Yes --> N[Victory Screen: Export Certificate of Persistence]
    M -- No --> O[Advance to Next Level]
    O --> H
```

---

## 🕹️ How to Play & Core Objectives

### 1. The Main Puzzle (`Puzzle.exe`)
Every level has a custom security protocol preventing you from clicking the **Submit** button. Your primary goal is to analyze the screen, identify the system loophole, and circumvent the security.
*   **Mouse Malfunctions:** In many levels, the cursor behaves erratically, flies away, sways, or turns invisible. You must learn to pilot these anomalies.
*   **Keyboard Navigation:** When the mouse completely fails, the system supports full keyboard focus routing via `Tab`, `Shift + Tab`, and `Spacebar / Enter`.
*   **Widget's Distractions:** Widget floats on the desktop, monitoring your clicks and throwing dialogue prompts or window interruptions to break your focus.

### 2. The Click Limit (Par Score)
Almost every level enforces a strict **Click Quota**. Every click anywhere inside the puzzle window increments your level click counter. 
*   If you click blindly and exceed the level's maximum allowed limit, the current level crashes and soft-reboots.
*   In **Hardcore Mode**, exceeding a click limit triggers a permadeath Blue Screen, formatting your progress back to Level 1!

---

## 🖥️ Draggable Applications Suite

FakeOS_95 features a fully functional, draggable, and stackable window manager. You can drag windows by their title bars, maximize them, or minimize them to the Taskbar to see what lies behind.

| Icon | Program | Title / Utility | Functionality |
| :---: | :--- | :--- | :--- |
| 🧩 | `Puzzle.exe` | `Level_xx.exe` | The active puzzle sandbox where you face current security levels. |
| 🗄️ | `Level_Select.exe` | `Cabinet` | Review level records, check completions, and replay cleared sectors. |
| ⚙️ | `Settings.exe` | `Control Panel` | Modify resolution scaling, toggle chiptunes, and configure options. |
| 📊 | `Task_Manager.exe` | `Task Manager` | Inspect active threads, monitor processes, and override thread CPU priorities. |
| 🏆 | `Achievements.exe` | `Trophy Cabinet` | Track encrypted system milestones and inspect digital badges. |
| 📜 | `Run_History.log` | `Run History` | Archive successfully completed runs and export retro PNG high-resolution certificates. |
| ❓ | `Help_Topics.chm` | `User Manual` | The official reference manual listing shortcuts, features, and troubleshooting notes. |
| 🎨 | `Designer.exe` | `Theme Designer` | Design customized retro color palettes with live CSS variables sliders. |

---

## 💻 CMOS BIOS Setup Console
To adjust low-level hardware constraints, press **F2** or **Delete** immediately upon power-on during the initial BIOS scan. This launches the blue-screen **CMOS Setup Utility**:
*   **CRT Monitor Curve:** Live-toggle dynamic cathode-ray tube screen curvature filters across the entire browser window.
*   **Scanline Overlays:** Toggle high-fidelity horizontal scanline refreshes.
*   **Procedural Chiptunes:** Turn the Web Audio background synthesizer pad sequences on or off.
*   **Pentium CPU Core Clock:** Adjust cosmetic clock speed simulations (Normal vs. Overclocked 133MHz).

---

## 🎨 Custom Theme Designer (`Designer.exe`)
Beyond standard presets, FakeOS_95 supports full visual customizability through the built-in **Theme Designer**. Adjust 8 distinct color channels dynamically with live sliders:
*   **Styling Tokens:** Desktop Background, Window Face, Title Bar Active, Title Bar Text, Shadow Borders, Active Highlight, and main Text.
*   **Template Presets:** Load nostalgic theme presets instantly including *Classic Redmond Silver*, *Cyberpunk Neon*, *Sunset Vaporwave*, and *High Contrast Dark*.
*   **Persistence:** Custom themes automatically save and persist across system boots and level reboots.

---

## 🎹 Synthesized Retro Sound System
Powered entirely by the **HTML5 Web Audio API**, the game features dynamic procedural sound synthesis with zero external audio assets:
*   **Tailored Audio Loops:** Background melodies change style automatically based on the active theme:
    *   *Classic:* Warm major 7th triangle pads.
    *   *Cyberpunk:* Squelchy, rapid 8-bit square bass loops in A minor.
    *   *Vaporwave:* Detuned slow-swept sawtooth waves with heavy vibrato.
    *   *Darkmode:* Low stealth sub-bass sine wave drones.
*   **Auditory Tension:** Melodies automatically scale up in pitch and tempo as your clicks approach the level's limit or your speedrun timer ticks.
*   **Mechanical Feedback:** Floppy disk sector write tick effects generate physically when progress auto-saves.

---

## 🔁 Advanced System Modifiers
The OS kernel supports numerous visual, mechanical, and auditory modifications to customize your playthrough. While standard players must discover how to register these variables through the motherboard, they include:

### 🎮 Gameplay & Core Cheats
*   **God Mode:** Bypasses par limits entirely in Hardcore Mode, shielding your save from fatal format penalties.
*   **Safe Mode:** Replaces destructive Blue Screen crashes with polite in-game warning dialogues.
*   **Casual Mode:** Globally disables all level click limits, allowing infinite exploration.
*   **Dark Souls Mode:** Hardens puzzle constraints—click quotas are reduced to 75% capacity, and total Widget hints are clamped to 1.
*   **One Shot Mode:** Spawns a physical `⚡ Force Win` override button directly inside active level grids.
*   **Iron Man Protocol:** Ultimate par stakes—any click quota violation instantly deletes save data and triggers a full system format.
*   **YOLO Progression:** Scrambles progression sequences, jumping you into random unlocked levels on success.
*   **Speed Demon Warp:** Rewinds the run clock by 5 minutes for a temporal competitive advantage.
*   **Double Click Overclock:** Every physical mouse click registers twice globally.
*   **Coffee Break:** Sends Widget to get coffee for 30 seconds, temporarily freezing all AI assistant interruptions.

### 🎨 Sensory & Visual Overlays
*   **Mirror World:** Inverts the entire operating system rendering horizontally (`scaleX(-1)`).
*   **Drunk Mode:** Animates all desktop window frames with slow, fluid swaying and wobbling.
*   **Invisible Buttons:** Restructures level submit buttons to be completely transparent.
*   **Tiny OS:** Scales the entire operating system interface to 60% size.
*   **DVD Screensaver:** Deploys a classic bouncing DVD-style screensaver ball roaming your desktop.
*   **Disk Defragmenter:** Triggers a live 6-second blue sector defragmentation sweep overlay.
*   **Matrix Rain:** Cascades vertical green binary digital code rain across the screen.
*   **Nyan Trail:** Attaches a multi-colored procedural rainbow trail to the mouse cursor.
*   **Classic Grid:** Overlays a glowing digital retro digital isometric net on the desktop.
*   **Glitch Mob:** Periodically triggers brief, visual chromatic aberrations and screen skewing.
*   **Widget Spin:** Causes the AI assistant window to rotate continuously on the screen.
*   **Mumble Mode:** Scrambles Widget's speech bubble dialogue into Simlish gibberish.
*   **Pet Store:** Cycles Widget's face through dynamic animal avatars (`🐶`, `🐱`, `🦊`, etc.) on each click.
*   **Turbo Click:** Accelerates the visual pulse rate of active submit buttons.
*   **Taskbar Concealment:** Completely hides the bottom taskbar, forcing the use of Alt+Shift keyboard shortcuts.
*   **Dev Build Watermark:** Overlays a diagonal faded background watermark: `DEV BUILD — UNAUTHORISED`.
*   **Dial-Up Noise Simulation:** Generates high-frequency modem connection screeches on every click.

---

## 🏆 Classified Milestones & Trophy Cabinet
The operating system hosts a **Trophy Cabinet** app mapping your achievements. There are **10 classified milestones** hidden deep in the FakeOS registry:
*   Milestones reward players for thinking outside the box, manipulating active applications, overriding task manager priority channels, typing secret retro terms, and dragging system icons to unlisted directories.
*   *Note: In accordance with RetroCorp security regulations, the specific requirements for these 10 achievements are strictly classified. Operators must discover them through hands-on system experimentation.*

---

## 🖥️ System Controls (Keyboard Shortcuts)
When mouse drivers fail, use the standard **Alt + Shift** hotkey sequence to navigate FakeOS_95 instantly:

*   `Alt + Shift + M` — Toggle the Start Menu
*   `Alt + Shift + S` — Open System Settings
*   `Alt + Shift + L` — Open Level Select
*   `Alt + Shift + T` — Open Task Manager
*   `Alt + Shift + A` — Open Achievements
*   `Alt + Shift + D` — Open Custom Theme Designer
*   `Alt + Shift + H` — Open User Manual (Help)
*   `Alt + Shift + R` — Emergency Soft Reboot (Current Level)

---

## 🏅 Certificate of Persistence
Upon bypassing Protocol 50, the operating system prints a **Certificate of Persistence** detailing your Operator Rank, Game Mode, Clicks, and Uptime. You can export this live as a high-fidelity retro `.PNG` graphic directly to your local computer's storage with a single click!

<p align="center">
  <strong>"I am never clicking a button again."</strong>
</p>

---

## 🚀 Live Deployment
The project is hosted live on **Netlify** at:  
👉 **[https://clicktosubmit.netlify.app/](https://clicktosubmit.netlify.app/)**

---

<div style="background-color: #f0f0f0; border: 1px dashed #888; padding: 12px; font-size: 13px; font-family: monospace; color: #555;">
  ⚠️ <b>CLASSIFIED SYSTEM DIAGNOSTIC ADVISORY:</b>
  Senior hardware engineers have reported the presence of an undocumented, low-level mechanical floppy drive interface (<code>Drive_A.exe</code>) utilized during factory debugging. Standard operators are advised that no keys or combinations exist to open this interface. Attempting keyboard shortcuts containing the first letter of "Injector" combined with system mod keys (<code>Alt + Shift</code>) is strictly prohibited by corporate protocol.
</div>
