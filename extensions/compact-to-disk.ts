import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

function safePart(value: string): string {
	return value.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "session";
}

function timestampForFile(timestamp: number): string {
	return new Date(timestamp).toISOString().replace(/[:.]/g, "-");
}

export default function (pi: ExtensionAPI) {
	pi.on("session_compact", async (event, ctx) => {
		const entry = event.compactionEntry;
		const outDir = path.join(ctx.cwd, ".pi", "compactions");
		await mkdir(outDir, { recursive: true });

		const sessionFile = ctx.sessionManager.getSessionFile();
		const sessionBase = sessionFile ? safePart(path.basename(sessionFile, path.extname(sessionFile))) : "ephemeral";
		const fileName = `${timestampForFile(entry.timestamp)}-${sessionBase}-${entry.id.slice(0, 8)}.md`;
		const outFile = path.join(outDir, fileName);

		const markdown = `---
entryId: ${JSON.stringify(entry.id)}
sessionFile: ${JSON.stringify(sessionFile ?? null)}
firstKeptEntryId: ${JSON.stringify(entry.firstKeptEntryId)}
tokensBefore: ${entry.tokensBefore}
fromExtension: ${event.fromExtension ? "true" : "false"}
timestamp: ${JSON.stringify(new Date(entry.timestamp).toISOString())}
---

# Pi compaction handoff summary

${entry.summary.trimEnd()}
`;

		await writeFile(outFile, markdown, "utf8");
		ctx.ui.notify(`Compaction summary written to ${path.relative(ctx.cwd, outFile)}`, "info");
	});
}
