# Selective AI Rewrite

A local web application for targeted, reviewable, and nonvisual AI-assisted text editing. Select a span, request a rewrite, inspect or modify the suggestion, and explicitly accept or reject it. Accepting a suggestion replaces only the selected span; surrounding text is retained from the original document.

## Requirements

- Python 3.10 or newer (standard library only; no pip or npm installation required).
- A modern web browser. Speech support depends on the browser and operating system.
- An OpenRouter API key or compatible chat-completions provider for live generation. Offline demo mode needs no key or network connection.

## Run locally

Extract or clone this repository and open a terminal in its root directory.

**Windows:** Double-click `Start-Windows.bat`, or run:

```powershell
py -3 app.py
```

If the Python launcher is unavailable, use `python app.py`.

**macOS/Linux:**

```sh
sh Start-Mac-Linux.sh
```

Alternatively run `python3 app.py`.

The server opens your browser at <http://127.0.0.1:8000>. Keep the terminal running and press Ctrl+C to stop. To use another port, run `python app.py --port 8001` (or `python3` on macOS/Linux). Use the printed URL rather than opening `static/index.html` directly.

## Enable live AI rewriting

Open **API settings** inside the application, then enter:

| Setting | Value |
| --- | --- |
| Mode | Live LLM |
| API base URL | `https://openrouter.ai/api/v1` |
| Model ID | `qwen/qwen3-30b-a3b-instruct-2507` |
| API key | Your own OpenRouter API key |

Save settings and generate a suggestion to verify connectivity. Model availability, API charges and rate limits depend on the provider. Other OpenAI-compatible chat-completions endpoints can be used with their respective base URLs, model IDs and credentials. The backend appends `/chat/completions` automatically.

For persistent configuration, copy `.env.example` to `.env`, set `LLM_MODE=live`, provide your key and restart the server. Environment variables override `.env`; UI changes are session-only. A blank key retains the existing key unless the clear-key option is selected. Replace or clear the key when changing providers. Never commit `.env` or real API keys.

Offline demo mode uses rule-based behavior, not a general-purpose language model. Use live mode for unrestricted AI editing.

## Editing workflow

1. Paste a draft and select a phrase or sentence using the editor or sentence chooser.
2. Enter an instruction or choose one of eight presets: grammar, conciseness, formality, clarity, simplification, expansion, flow and politeness.
3. Optionally enter protected terms and choose whether to share the entire draft or only the selected text (default).
4. Generate and review the original, replacement, highlighted changes and contextual preview. Edit or regenerate the suggestion if needed.
5. Accept to replace only the selected span, or reject to keep the original. Undo and redo are available. Warnings flag changed numbers, date-like expressions and protected terms; they are heuristic checks, not factual verification.

## Nonvisual editing

The application includes configurable keyboard shortcuts, sentence navigation, a spoken guide, narration of both versions and individual changes, contextual review, speech controls, adjustable text size and high contrast. Press `Alt+Shift+H` for the spoken guide. See [ACCESSIBILITY.md](ACCESSIBILITY.md) for the keyboard command reference and setup guidance. Built-in speech complements screen readers; audible speech and screen-reader compatibility have not been established by automated checks.

### Default keyboard shortcuts (all 33 commands)

With the application focused, hold **Alt + Shift** and press the indicated key. On macOS, Alt is the Option key. Number shortcuts use the number row. The following table lists every default application shortcut, including the optional study tools.

| Category | Shortcut | Action |
| --- | --- | --- |
| Draft and selection | `Alt+Shift+O` | Focus the draft editor for typing or pasting. |
| Draft and selection | `Alt+Shift+D` | Read the complete draft aloud. |
| Draft and selection | `Alt+Shift+B` | Focus the sentence selector; use the arrow keys to choose a sentence. |
| Draft and selection | `Alt+Shift+N` | Select the next sentence. |
| Draft and selection | `Alt+Shift+P` | Select the previous sentence. |
| Draft and selection | `Alt+Shift+S` | Read the selected text aloud. |
| Draft and selection | `Alt+Shift+3` | Clear the active selection. |
| Draft and selection | `Alt+Shift+1` | Copy the draft to the clipboard. |
| Editing | `Alt+Shift+I` | Focus the editing instruction field. |
| Editing | `Alt+Shift+Q` | Read the current editing instruction aloud. |
| Editing | `Alt+Shift+G` | Generate a suggestion for the selected text. |
| Editing | `Alt+Shift+T` | Request another suggestion. |
| Editing | `Alt+Shift+E` | Focus the editable suggestion field for manual corrections. |
| Editing | `Alt+Shift+4` | Focus suggestion history to revisit earlier alternatives. |
| Editing | `Alt+Shift+W` | Toggle acknowledgement of current review warnings. |
| Editing | `Alt+Shift+A` | Accept the suggestion and replace the selected span. |
| Editing | `Alt+Shift+J` | Reject the pending suggestion without applying it. |
| Editing | `Alt+Shift+U` | Undo the last applied edit. |
| Editing | `Alt+Shift+Y` | Redo an undone edit. |
| Review | `Alt+Shift+R` | Read the original and suggested text aloud. |
| Review | `Alt+Shift+C` | Read individual additions, deletions, and replacements aloud. |
| Review | `Alt+Shift+V` | Read the paragraph preview in context. |
| Review | `Alt+Shift+5` | Switch between original and suggested paragraph previews. |
| Speech controls | `Alt+Shift+F` | Pause narration. |
| Speech controls | `Alt+Shift+K` | Resume paused narration. |
| Speech controls | `Alt+Shift+L` | Repeat the last narration. |
| Speech controls | `Alt+Shift+X` | Stop narration. |
| Help and settings | `Alt+Shift+H` | Read the shortcut guide aloud. |
| Help and settings | `Alt+Shift+Z` | Open accessibility settings and shortcut configuration. |
| Help and settings | `Alt+Shift+M` | Open API settings. |
| Study tools | `Alt+Shift+6` | Open the built-in study tools. |
| Study tools | `Alt+Shift+8` | Read the active study task aloud. |
| Study tools | `Alt+Shift+9` | Finish the current study task. |

### Edit a document without clicking

1. Press `Alt+Shift+H` to hear the shortcut guide. Use `Alt+Shift+Z` to configure accessibility settings if needed.
2. Press `Alt+Shift+O` and type or paste a draft. Press `Alt+Shift+D` to hear it.
3. Press `Alt+Shift+N` or `Alt+Shift+P` to select a sentence, or `Alt+Shift+B` to focus the sentence selector. For arbitrary spans, use native text selection with Shift and the arrow keys. Press `Alt+Shift+S` to hear the selection.
4. Press `Alt+Shift+I`, type an editing instruction, and optionally press `Alt+Shift+Q` to hear it. Press `Alt+Shift+G` to generate a suggestion.
5. Press `Alt+Shift+R` to hear both versions, `Alt+Shift+C` to hear individual changes, and `Alt+Shift+V` to hear the paragraph in context.
6. If necessary, press `Alt+Shift+E` to edit the suggestion, `Alt+Shift+T` to regenerate, or `Alt+Shift+W` to acknowledge review warnings after checking them.
7. Press `Alt+Shift+A` to accept or `Alt+Shift+J` to reject. Use `Alt+Shift+U` and `Alt+Shift+Y` for undo and redo. Press `Alt+Shift+D` to hear the updated draft, or `Alt+Shift+1` to copy it.

### Standard keyboard navigation and customization

| Key | Use |
| --- | --- |
| `Tab` / `Shift+Tab` | Move between controls, including editing presets, protected terms, and context options. |
| `Enter` / `Space` | Activate a focused button or appropriate native control. |
| Arrow keys | Navigate text and native selection controls. |
| `Shift+Arrow keys` | Select text in the focused editor. |
| `Esc` | Close an open native dialog. |

Custom shortcuts can be remapped, reset, or disabled in accessibility settings (`Alt+Shift+Z`). The spoken guide and in-app shortcut reference reflect the current configuration. Some commands require an active selection, pending suggestion, or active study task. Application shortcuts are inactive while a dialog is open or the feature-restricted V1-like mode is active; use standard keyboard navigation in dialogs. Browser, operating-system, and assistive-technology shortcuts may intercept key combinations, in which case remap the affected shortcut or use Tab navigation. Speech requires a compatible browser and available voices.

## Technical evaluation dataset

[`evaluation/benchmark.json`](evaluation/benchmark.json) contains the 80 original benchmark tasks used in the corrected technical evaluation, with ten examples per editing operation. The dataset is unchanged from the source project and matches the recorded corrected-run input.

Each JSON object contains:

- `id` and `operation`: task identifier and editing category.
- `document` and `target`: original text and selected span.
- `start` and `end`: zero-based, end-exclusive Python string (Unicode code point) offsets into `document`.
- `instruction` and `criterion`: editing request and task-specific assessment criterion.
- `protected_terms`: exact strings to retain, if applicable.
- `min_words` and `max_words`: optional word-count bounds (`null` means not specified).

The benchmark is separate from the website's built-in study fixtures. It contains inputs only, not generated responses, evaluation scores or logs. No benchmark execution or judging scripts are included.

## Built-in study tools

The website retains its original optional Study tools interface. Its 12 controlled task fixtures and questionnaire definitions are required runtime assets in `study/`, not collected study results. The tools use fixed suggestions, including seeded mistakes, rather than live AI responses. Logging is opt-in and held in browser memory; no prior logs or responses are included. The V1-like option is a feature-restricted mode within this application, not the separate original V1 application.

## Repository structure

```text
app.py                     Python server and generation backend
static/                    HTML, CSS and JavaScript application
study/                     Runtime task fixtures and questionnaires
evaluation/benchmark.json  Original 80-task technical benchmark
.env.example               Example configuration (no credentials)
.gitignore                 Local configuration and generated-file exclusions
Start-Windows.bat           Windows launcher
Start-Mac-Linux.sh          macOS/Linux launcher
ACCESSIBILITY.md           Keyboard and nonvisual editing guide
README.md                  Setup and usage instructions
```

The server listens on loopback only and is intended for local use, not public deployment. Drafts and suggestions may be sent to the configured provider when generating live rewrites; full-document context is optional. Review the provider's privacy policy before submitting sensitive text.
