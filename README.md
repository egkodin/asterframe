<div align="center">

![Asterframe banner](assets/banner.png)

**Design direction for AI coding agents.**  
One skill, 29 commands, 44 deterministic interface rules, live browser iteration, and a local UI/UX intelligence library.

[Quick start](#quick-start) · [Commands](#29-commands) · [Installation](#installation) · [How it works](#how-it-works)

</div>

> **Quick start:** run `npx skills add https://github.com/egkodin/asterframe`, reload your agent harness, then invoke Asterframe for your page or component. Use `init` only when you want project documentation.

## Try it on two real tasks

A landing page for a dispatch tool and the dispatch queue itself need different layouts. Compare the [workshop landing page](examples/landing/after.html) with the [operator dashboard](examples/dashboard/after.html), or [open the before/after pairs](examples/README.md) locally. All use original code and artwork, fictional content, and no external assets.

From the skill root, compare the actual generator outputs:

```sh
python tools/uiux/scripts/search.py "landing page for a dispatch queue" --design-system --json
python tools/uiux/scripts/search.py "dispatch queue" --design-system --json
```

Look at `design_system.surface`, `pattern.sections` and `acceptance`. The first seeks a visitor action; the second supports concrete work. Pass `--surface operate|persuade|read|experience` to resolve an ambiguous brief (choose one value). The local workflow doesn't require an account, API key, or hosted design database.

For contributors: `npm run validate` runs the portable repository checks. `npm run test:browser` runs real Chromium on the examples at 390, 768 and 1440px, exercises keyboard flows, and checks known defects; it requires Node 22+ and a working Chrome/Chromium installation (`CHROME_PATH` can point to it). A clean static scan is not a browser test.

## Why Asterframe?

AI coding agents can produce working interfaces quickly, but they often converge on the same visual defaults: generic SaaS layouts, unearned gradients, nested cards, weak hierarchy, excessive pills, decorative motion, and vague copy.

Asterframe gives the agent a complete design operating system instead of a loose style prompt:

- **Context before aesthetics.** It distinguishes brand surfaces from product surfaces and adjusts visual variance, motion, and density accordingly.
- **One routed workflow.** Creation, redesign, critique, audit, anti-slop, motion, hardening, and system work share one source of truth.
- **Preservation-aware redesign.** Existing behavior, architecture, accessibility semantics, analytics hooks, and brand commitments are treated as constraints.
- **Deterministic checks.** Forty-four rules detect recurring AI-generated design patterns and general quality problems without requiring an API key.
- **Scoped specialist guidance.** The concern map selects relevant installed frontend skills, including the adapted anti-slop guidance, without starting a second design workflow or requiring every optional tool.
- **Local design intelligence.** The refreshed catalog covers 79 searchable styles, 192 palettes, 74 font pairings, 192 product types, 119 UX guidelines, 25 chart types, curated icons, and 22 stack catalogs.
- **Art direction from a studied library.** `direct` deals researched directions (hero and section blueprints, type systems, palettes) from 247 studied gallery sites, finds credited open-licence pictures of the subject's world, and fails the render on measured defects at three widths.
- **Genre identities and motion with exact values.** Ten fixed genre packs, a catalog of product design-system presets, nine UI transition recipes, 24 text effects, GSAP architecture, and a licence-aware index of motion components, shaders, cursors, and canvas effects.
- **Live browser iteration.** Selected elements can be explored as visual variants in a running application before changes are accepted.

## What's included

### One skill

Asterframe installs as a single skill and exposes one command surface:

```text
/asterframe <command> <target>
```

When you want persistent product and design documentation, run:

```text
/asterframe init
```

`init` gathers product and design context so later commands understand the audience, surface type, brand commitments, accessibility constraints, visual direction, and implementation environment. It is optional: missing `PRODUCT.md` does not block scoped work, and an existing `DESIGN.md` is still loaded.

In Codex, Asterframe is explicitly invoked (`$asterframe`); its invocation policy prevents automatic selection. Use one primary design workflow for a surface. Other harnesses may expose the slash-command form shown here.

### 29 commands

| Command | Purpose |
|---|---|
| `/asterframe init` | Establish project and design context |
| `/asterframe craft` | Shape, build, and visually iterate on a feature |
| `/asterframe shape` | Resolve UX and UI before implementation |
| `/asterframe direct` | Art-direct a landing page, marketing site, or portfolio with dealt directions and still/final browser checks |
| `/asterframe explore` | Build two to five divergent HTML variations to compare before committing |
| `/asterframe redesign` | Upgrade an existing interface while preserving required behavior |
| `/asterframe anti-slop` | Detect and remove generic AI-default patterns |
| `/asterframe motion-scout` | Find high-confidence motion opportunities without editing |
| `/asterframe system` | Search or generate design-system guidance |
| `/asterframe critique` | Review hierarchy, clarity, cognitive load, and resonance |
| `/asterframe audit` | Check accessibility, responsiveness, performance, and quality |
| `/asterframe polish` | Run a final pre-ship quality pass |
| `/asterframe document` | Capture the current visual system in `DESIGN.md` |
| `/asterframe extract` | Consolidate reusable patterns, components, and tokens |
| `/asterframe bolder` | Add justified visual authorship and impact |
| `/asterframe quieter` | Reduce visual aggression and overstimulation |
| `/asterframe distill` | Remove unnecessary complexity |
| `/asterframe typeset` | Improve typography and hierarchy |
| `/asterframe colorize` | Introduce strategic color |
| `/asterframe layout` | Improve composition, spacing, and rhythm |
| `/asterframe animate` | Add purposeful motion and micro-interactions |
| `/asterframe clarify` | Improve UX copy and interface language |
| `/asterframe delight` | Add memorable, appropriate moments |
| `/asterframe overdrive` | Explore technically ambitious visual effects |
| `/asterframe harden` | Handle errors, edge cases, i18n, and overflow |
| `/asterframe adapt` | Improve responsive and cross-device behavior |
| `/asterframe optimize` | Improve rendering and loading performance |
| `/asterframe onboard` | Design first-run, activation, and empty states |
| `/asterframe live` | Explore and accept variants in a running browser |

Commands may also be pinned as standalone shortcuts with the bundled pin script.

### Deterministic design detection

The detector currently includes **44 rules**:

- 26 rules for recurring AI-generated design and copy patterns;
- 18 rules for quality, accessibility, layout, and implementation issues.

Examples include gradient text, generic AI palettes, nested cards, repeated section kickers, buzzword-heavy copy, flat typography, broken images, poor contrast, clipped overflow, and layout-property animation.

Run the focused anti-slop scanner directly:

```bash
node "${ASTERFRAME_SKILL_DIR}/scripts/anti-slop/scan.mjs" <project-or-source-directory>
```

Detector output is evidence, not an automatic verdict. The skill applies context and design judgment before recommending changes.

For `direct`, run the taste inspector with `--phase still` before deciding on motion and `--phase final` on the finished page (the default). Still mode emulates reduced motion. There are no image or animation quotas; document deliberate style exceptions. `--allow` and saved allowances reject integrity rule ids such as `overflow`, `contrast`, and `broken-image`.

## Usage examples

```text
/asterframe shape a permissions workflow
/asterframe craft the onboarding checklist
/asterframe redesign settings preserve
/asterframe anti-slop src/app
/asterframe critique the pricing page
/asterframe audit checkout
/asterframe motion-scout dashboard
/asterframe system B2B compliance dashboard
/asterframe polish the mobile navigation
```

Asterframe can also route natural-language requests without an explicit subcommand:

```text
/asterframe make this dashboard easier to scan without changing its behavior
```

## Installation

### Recommended: `npx skills`

Asterframe follows the Agent Skills format and exposes one discoverable skill named `asterframe`. The `skills` CLI detects the root `SKILL.md` and installs the complete skill directory, including its references, scripts, agents, and local UI/UX library.

Install Asterframe in the current project:

```bash
npx skills add https://github.com/egkodin/asterframe
```

GitHub shorthand and an explicit skill name work as well:

```bash
npx skills add egkodin/asterframe --skill asterframe
```

Install it globally for your user account:

```bash
npx skills add egkodin/asterframe --skill asterframe --global
```

To verify discovery without installing anything:

```bash
npx skills add egkodin/asterframe --list
```

During an interactive install, select the agent harnesses you use. The CLI supports project and global installation for Codex, Claude Code, Cursor, and other Agent Skills-compatible tools.

After installation, reload the agent harness and invoke the relevant command:

```text
/asterframe craft the requested page or component
```

Run `/asterframe init` separately when creating product/design documentation is part of the request.

### Manual installation

Use a manual clone only when `npx` is unavailable or you need full control over the destination.

#### Codex and agent-compatible harnesses

Clone directly into the project skill directory:

```bash
mkdir -p .agents/skills
git clone https://github.com/egkodin/asterframe.git .agents/skills/asterframe
```

Or install for your user account:

```bash
mkdir -p ~/.agents/skills
git clone https://github.com/egkodin/asterframe.git ~/.agents/skills/asterframe
```

#### Claude Code

```bash
mkdir -p .claude/skills
git clone https://github.com/egkodin/asterframe.git .claude/skills/asterframe
```

#### Cursor

```bash
mkdir -p .cursor/skills
git clone https://github.com/egkodin/asterframe.git .cursor/skills/asterframe
```

Keep a manually cloned installation directory named `asterframe`. The bundled hooks, live mode, agents, and pinning scripts use that identity.

## How it works

Asterframe routes each request to the narrowest appropriate workflow instead of applying every design rule at once.

1. **Read the project.** Inspect product context, design tokens, global styles, representative pages, and the relevant implementation stack.
2. **Choose the register.** Brand and editorial surfaces receive different guidance from dashboards, forms, and workflow-heavy product UI.
3. **Set the design dials.** Visual variance, motion intensity, and information density are inferred from the brief and existing product.
4. **Preserve what matters.** Existing behavior, routes, semantics, analytics, public APIs, and brand commitments remain stable unless change is authorized.
5. **Apply the focused workflow.** Build, redesign, audit, de-slop, animate, harden, or document using the corresponding reference module.
6. **Validate the result.** Use deterministic scans, source inspection, browser evidence, responsive checks, and production-quality review. Repeat affected checks after concrete fixes and stop when applicable acceptance criteria pass.

For the specialist routing and adapted anti-slop principles, see [the frontend concern map](references/frontend-skills.md) and [purpose and completeness](references/anti-slop/craft.md). The adaptation checks real content and action effects, preserves justified visual techniques, and covers copy, comments, measured contrast, and intermediate-width reflow. Optional Icons8/Ouch work preserves the shared `icons8.json` version 2 asset lock and selected asset entitlement/attribution.

## Local UI/UX intelligence

Asterframe includes a searchable local knowledge base covering product patterns, interface styles, colors, typography, charts, motion, UX guidance, curated icon semantics, and framework-specific implementation advice. The catalog is refreshed from upstream and validated offline with its data-contract checker.

```bash
python "${ASTERFRAME_SKILL_DIR}/tools/uiux/scripts/search.py" \
  "analytics dashboard" --design-system --variance 4 --motion 2 --density 8

python "${ASTERFRAME_SKILL_DIR}/tools/uiux/scripts/search.py" \
  "financial product" --domain color

python "${ASTERFRAME_SKILL_DIR}/tools/uiux/scripts/search.py" \
  "accessible data table" --stack nextjs
```

## Repository structure

```text
asterframe/
├── SKILL.md                 # Main router and operating principles
├── references/               # Command and design guidance
├── scripts/                 # Context, detector, hooks, pinning, and live mode
├── tools/uiux/              # Searchable UI/UX data and Python utilities
├── tools/taste/             # Bundled taste-skill v2 runtime: direction library, draw/lint/inspect/assets scripts
├── agents/                  # Supporting agent definitions
├── LICENSES/                # Preserved upstream license texts
├── NOTICE.md                # Attribution and modification record
└── SOURCE_MAP.md            # Capability-to-source mapping
```

There is exactly one discoverable skill definition: `SKILL.md`. Larger source references are loaded only when the active workflow needs them.

## Validation

The repository is tested with Node.js 22 and Python 3.13.

```bash
npm run validate
```

This checks JavaScript syntax, runs the anti-slop scanner and context/config tests, compiles the Python utilities, validates the embedded UI/UX data contract, and checks the command manifest, local imports, and Markdown links.

## Project status

Asterframe is an experimental integration skill. Interfaces and command behavior may evolve as the routing, detector, and live workflow are refined.

## Attribution and licensing

This repository combines modified material from multiple source modules. It is **not offered under one blanket license**. Review [`NOTICE.md`](NOTICE.md), [`SOURCE_MAP.md`](SOURCE_MAP.md), and [`LICENSES/`](LICENSES/) before redistributing or incorporating the repository into another product.

No ownership claim is made over third-party source material. Contributions must not introduce source material without clear redistribution terms.
