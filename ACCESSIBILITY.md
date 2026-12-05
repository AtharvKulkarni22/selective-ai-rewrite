# Nonvisual editing and accessibility

## Intended users and interaction

The intended accessibility population is blind and low-vision writers who operate a keyboard or a compatible assistive input device. Optional built-in speech provides access to text, instructions, AI responses and change descriptions; native semantic controls and live status regions support screen readers. Built-in audio is not a substitute for a screen reader. It does not transcribe spoken commands or replace keyboard input for users unable to use a keyboard.

## First nonvisual walkthrough

1. With the application focused, press **Alt+Shift+H** for a spoken guide. Alternatively use Tab to reach the Spoken guide button. If speech is unavailable, navigate with your screen reader.
2. Press Alt+Shift+Z to open accessibility settings. Use Tab to navigate; enable automatic narration if desired. Close the dialog. Native focus announcements are optional with built-in narration, and screen readers can announce focus separately.
3. Focus the draft with Alt+Shift+O. Type/paste your text. Alt+Shift+D reads it. Use the sentence chooser (Alt+Shift+B) or Alt+Shift+N/P to select a sentence. Use native Shift+Arrow selection for arbitrary spans. Alt+Shift+S reads the selected text.
4. Alt+Shift+I focuses the instruction; type the instruction. Alt+Shift+Q reads it. Alt+Shift+G generates.
5. Alt+Shift+R reads original and replacement, C reads the change summary, V reads the paragraph preview. Use E to edit the suggestion. If there are warnings, listen to them and acknowledge with W if you want to proceed.
6. A accepts, J rejects, T regenerates, U undoes, Y redoes. Use D to hear the resulting draft. Copy the draft if desired.

All commands below use **Alt + Shift + the indicated key**. Custom shortcuts are optional; check the live card after remapping. Standard keyboard navigation remains available.

| Key | Action | Key | Action |
|---|---|---|---|
| D | Read draft | S | Read selected text |
| I | Focus instruction | Q | Read instruction |
| G | Generate | R | Listen to both versions |
| C | Listen to individual changes | V | Listen to paragraph in context |
| E | Focus suggestion editor | W | Acknowledge warnings |
| A | Accept | J | Reject |
| T | Regenerate | 4 | Focus suggestion history |
| U | Undo | Y | Redo |
| N | Next sentence | P | Previous sentence |
| B | Focus sentence chooser | O | Focus draft |
| 3 | Clear selection | 5 | Toggle contextual preview |
| F | Pause speech | K | Resume speech |
| L | Repeat speech | X | Stop speech |
| H | Spoken guide | Z | Accessibility settings |
| M | API settings | 1 | Copy draft |
| 6 | Study tools | | |
| 8 | Read active task | 9 | Finish task |

Some browser and screen-reader key combinations may be intercepted before the page receives them. Remap/disable the optional shortcuts or use ordinary Tab navigation. Do not use single-letter global shortcuts that interfere with typing. The shortcut guide inside the app is generated from the actual current configuration. Each row displays the fixed Alt + Shift prefix and its editable key; controls expose their current shortcut in their tooltip and accessibility metadata.

## Local manual validation checklist

- Windows: Chrome or Edge with NVDA; macOS: Safari or Chrome with VoiceOver. JAWS if available. Disable built-in automatic speech while testing screen-reader behavior.
- Confirm logical focus order, accessible names for all fields, announced selected text/status/errors/warnings, native dialogs with Escape/close, and focus after generation and acceptance.
- With screen covered and only keyboard/audio, select the correct sentence, request a rewrite, hear the original/suggestion and changes, detect an erroneous number, edit or reject, accept and undo. Verify speech play/pause/resume/repeat/stop and actual audio quality. Check that speech does not overlap or announce a password.
- Test high contrast, browser zoom at 200%, small-screen layout, text enlargement, forced colors if available, and reduced-motion OS setting. Verify changes are not conveyed by red/green alone.
- Check speech with browser voices and browser permission settings; test a failed or missing voice and use a screen reader as fallback. Record browser, OS, assistive technology version, and issues.

A temporary eyes-closed exercise measures a no-vision condition for that exercise, not lived experience of blindness. AI persona feedback is a separate synthetic evaluation. No WCAG certification or compatibility claim with specific screen-reader software is made until directly tested.
