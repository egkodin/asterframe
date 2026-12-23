![Asterframe](assets/banner.png)

# Asterframe

One design skill for coding agents. Give it a page, a component, or a rough brief: it can build a new interface, critique an existing one, or polish it without changing how it works. Its local scanner checks 44 common interface problems without an API key.

[See before and after](examples/README.md) · [Browse commands](SKILL.md#route-the-request)

## Install

Choose one method. Each installs the same skill.

**Codex** · Run in your terminal:

```sh
codex plugin marketplace add egkodin/asterframe
codex plugin add asterframe@egkodin-asterframe
```

**Claude Code** · Run in your terminal:

```sh
claude plugin marketplace add egkodin/asterframe
claude plugin install asterframe@egkodin-asterframe
```

**Skill only** · For other compatible agents:

```sh
npx skills add egkodin/asterframe --skill asterframe
```

## Try it

In a new session, select `$asterframe:asterframe` in Codex or type `/asterframe:asterframe` in Claude Code. Then give it a task:

> Audit the checkout form at mobile width. Fix the two biggest obstacles to finishing an order, but keep the payment flow unchanged.

Use **craft** to build, **audit** to find problems, or **polish** for a final pass.

[Credits](NOTICE.md) · [Upstream sources](SOURCE_MAP.md) · [Licenses](LICENSES/)
