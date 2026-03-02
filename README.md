# omo-go

**oh-my-opencode configured for OpenCode Go subscription**

Multi-agent orchestration plugin for OpenCode using the affordable OpenCode Go subscription models.

## Overview

omo-go is a fork of [oh-my-opencode](https://github.com/code-yeongyu/oh-my-opencode) optimized for the [OpenCode Go](https://opencode.ai/docs/go/) subscription ($10/month). All agent models have been configured to use OpenCode Go's supported models:

| Model            | Best For                                   | Pricing        |
| ---------------- | ------------------------------------------ | -------------- |
| **Kimi K2.5**    | Orchestration, deep coding, planning       | $0.60/1M input |
| **GLM-5**        | Visual/UI, architecture, creativity        | $1.00/1M input |
| **MiniMax M2.5** | Quick tasks, exploration, cheap operations | $0.30/1M input |

## Quick Setup

### Step 1: Subscribe to OpenCode Go

1. Go to [opencode.ai/auth](https://opencode.ai/auth)
2. Subscribe to **OpenCode Go** ($10/month)
3. Copy your API key

### Step 2: Connect OpenCode Go in OpenCode

```
/opencode
/connect
# Select "OpenCode Go" and paste your API key
```

### Step 3: Install omo-go

**User Level (recommended):**

```bash
mkdir -p ~/.config/opencode
cp -r /path/to/omo-go/dist ~/.config/opencode/omo-go
```

Then add to your `~/.config/opencode/opencode.json`:

```json
{
  "plugin": ["omo-go"]
}
```

**Project Level:**

```bash
mkdir -p .opencode
cp -r /path/to/omo-go/dist .opencode/omo-go
```

Then add to your `.opencode/opencode.json`:

```json
{
  "plugin": ["omo-go"]
}
```

### Step 4: Start Using

```
/ultrawork
# or
/ulw
```

## Agent Model Assignments

| Agent          | Model        | Purpose                |
| -------------- | ------------ | ---------------------- |
| **Sisyphus**   | Kimi K2.5    | Main orchestrator      |
| **Hephaestus** | Kimi K2.5    | Deep coding            |
| **Prometheus** | Kimi K2.5    | Strategic planning     |
| **Oracle**     | GLM-5        | Architecture/debugging |
| **Librarian**  | MiniMax M2.5 | Docs search            |
| **Explore**    | MiniMax M2.5 | Fast exploration       |

## Category Model Assignments

| Category             | Model        | Use Case             |
| -------------------- | ------------ | -------------------- |
| `visual-engineering` | GLM-5        | Frontend/UI          |
| `ultrabrain`         | Kimi K2.5    | Hard logic           |
| `deep`               | Kimi K2.5    | Research + execution |
| `quick`              | MiniMax M2.5 | Fast changes         |
| `artistry`           | GLM-5        | Creative tasks       |
| `writing`            | Kimi K2.5    | Documentation        |

## Usage Limits

OpenCode Go includes:

- **5 hour limit** — $4 of usage
- **Weekly limit** — $10 of usage
- **Monthly limit** — $20 of usage

That's roughly equivalent to:

- 121 million Kimi K2.5 tokens/month
- 69 million GLM-5 tokens/month
- 328 million MiniMax M2.5 tokens/month

## Requirements

- OpenCode installed
- OpenCode Go subscription ($10/month)

## Differences from Original oh-my-opencode

This fork removes support for proprietary models (Claude Opus, GPT-5, Gemini) and only uses OpenCode Go models. This provides:

- **Lower cost**: $10/month vs $20+ for ChatGPT/Claude
- **No lock-in**: Uses open models
- **Same orchestration**: All oh-my-opencode agents and features

## License

SUL-1.0 (Same as original oh-my-opencode)

## Credits

- [oh-my-opencode](https://github.com/code-yeongyu/oh-my-opencode) - Original plugin
- [OpenCode](https://opencode.ai) - AI coding agent
- [OpenCode Go](https://opencode.ai/docs/go/) - Affordable model subscription
