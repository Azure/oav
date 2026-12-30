import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { globSync } from "glob";

const templates = globSync(["apiScenario/templates/*", "templates/base*.mustache"], {
  cwd: "lib",
  nodir: true,
});
if (templates.length === 0) {
  throw new Error("No templates found in lib");
}

for (const template of templates) {
  const destination = join("dist", "lib", template);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(join("lib", template), destination);
}
