import {existsSync, readFileSync} from "node:fs"

const read = (url: URL) => readFileSync(url, "utf8")
const editorGuide = new URL("../../../../skills/omniclip/SKILL.md", import.meta.url)
const mcpGuide = new URL("../../../../s/server/mcp/skills/omniclip/SKILL.md", import.meta.url)
const bundledTimeline = new URL("../../../../skills/timeline/", import.meta.url)
export const timelineSkill = existsSync(bundledTimeline)
	? bundledTimeline
	: new URL("timeline/", `${import.meta.resolve("@omnimedia/omnitool/skills")}/`)

export const mcpInstructions = `Omniclip edits the project open in the connected browser tab.
Read read_project_context before editing. For timeline edits, use read_timeline_skill for referenced files when needed; read references/spatial.md before changing spatial properties.
When changing canvas format with update_settings, provide a matching resolution and aspect ratio.

${read(mcpGuide)}

${read(editorGuide)}

${read(new URL("SKILL.md", timelineSkill))}`
