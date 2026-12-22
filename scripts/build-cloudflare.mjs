import {
  cpSync,
  mkdtempSync,
  writeFileSync,
  renameSync,
  existsSync,
  rmSync,
  mkdirSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { createRequire } from "node:module";

// Export the UI separately so the Node API and local preview archives stay out of Workers.
const stage = mkdtempSync(".export-");
try {
  for (const path of ["app", "public", "package.json", "tsconfig.json"]) {
    cpSync(path, join(stage, path), {
      recursive: true,
      filter: (file) => file !== join("app", "api") && !file.endsWith(".zip"),
    });
  }
  writeFileSync(
    join(stage, "next.config.mjs"),
    'import base from "../next.config.mjs";\nexport default {...base,output:"export",images:{unoptimized:true}};\n',
  );
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const result = spawnSync(process.execPath, [next, "build", "--webpack"], {
    cwd: stage,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
      npm_config_offline: "true",
    },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error("Portfolio export failed");
  mkdirSync(".cloudflare-build", { recursive: true });
  const output = ".cloudflare-build/out";
  const backup = join(stage, "previous");
  if (existsSync(output)) renameSync(output, backup);
  try {
    renameSync(join(stage, "out"), output);
  } catch (error) {
    if (existsSync(backup)) renameSync(backup, output);
    throw error;
  }
} finally {
  rmSync(stage, { recursive: true, force: true });
}
