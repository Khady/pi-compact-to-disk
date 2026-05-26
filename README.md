# pi-compact-to-disk

A [Pi coding agent](https://github.com/earendil-works/pi-mono) extension that saves every generated `/compact` handoff summary to disk.

Pi's built-in compaction already creates a handoff summary and reloads the session context with that summary plus recent messages. This extension preserves the same built-in behavior and additionally writes the generated summary as a Markdown file.

## Install

From GitHub:

```bash
pi install git:github.com/Khady/pi-compact-to-disk
```

Or try it for one run without installing:

```bash
pi -e git:github.com/Khady/pi-compact-to-disk
```

For local development from this repository:

```bash
pi -e .
```

Or install it into the current project's `.pi/settings.json`:

```bash
pi install -l .
```

## Usage

After installing, run Pi normally and use:

```text
/compact
```

The extension also runs for automatic compactions.

Summaries are written to:

```text
.pi/compactions/<timestamp>-<session>-<entry>.md
```

Each file contains frontmatter with the compaction entry id, session file, `firstKeptEntryId`, token count, timestamp, and the generated handoff summary.

## Development

This package uses Pi's package manifest in `package.json`:

```json
{
  "pi": {
    "extensions": ["./extensions"]
  }
}
```

The extension source is:

```text
extensions/compact-to-disk.ts
```

Pi loads TypeScript extensions directly, so no build step is required.

## Security

Pi extensions run with your full system permissions. Review extension source before installing any Pi package.

## License

AGPL-3.0-or-later
