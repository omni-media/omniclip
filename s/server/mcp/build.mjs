import {cp, mkdir, rm} from "node:fs/promises"

await rm(new URL("./build/", import.meta.url), {recursive: true, force: true})
const target = new URL("./build/skills/omniclip/", import.meta.url)
await mkdir(target, {recursive: true})
await cp(new URL("../../../skills/omniclip/", import.meta.url), target, {recursive: true})
await cp(new URL("./skills/", import.meta.url), new URL("./build/s/server/mcp/skills/", import.meta.url), {recursive: true})
const omnitoolSkills = new URL(`${import.meta.resolve("@omnimedia/omnitool/skills")}/`)
await cp(new URL("timeline/", omnitoolSkills), new URL("./build/skills/timeline/", import.meta.url), {recursive: true})
await cp(new URL("../../../LICENSE", import.meta.url), new URL("./build/LICENSE", import.meta.url))
