import fs from "node:fs";
import path from "node:path";

/**
 * `jinmin` 마켓플레이스는 multi-cli-work(MCW) 레포로 옮겼다(2026-12-11, MCW
 * `docs/superpowers/plans/2026-12-11-harness-manager-absorption.md` P1). 템플릿(`home/`)은 아직 이 레포에
 * 있으므로, manifest의 `{ kind: "self" }`는 이 레포가 아니라 MCW를 가리키도록 따로 해석한다.
 */
export const JINMIN_GITHUB_SOURCE = "rafaam11/multi-cli-work";

/**
 * directory 소스로 쓸 MCW 폴더. 우선순위는 `HM_JINMIN_DIR`, 그다음 이 레포 옆의 `multi-cli-work`다.
 * 그 폴더에 마켓플레이스 파일이 없으면 null이다. 이때 install은 GitHub 소스를 쓰고 doctor는 drift로 알린다.
 */
export function jinminDirectory(repoRoot: string | null, env: Record<string, string | undefined> = process.env): string | null {
  const candidate = env.HM_JINMIN_DIR ? path.resolve(env.HM_JINMIN_DIR) : repoRoot ? path.join(path.dirname(repoRoot), "multi-cli-work") : null;
  return candidate && fs.existsSync(path.join(candidate, ".claude-plugin", "marketplace.json")) ? candidate : null;
}

/** `claude|codex plugin marketplace add`에 넘길 소스. */
export function jinminSource(selfSource: "directory" | "github", repoRoot: string | null, env?: Record<string, string | undefined>): string {
  return (selfSource === "directory" && jinminDirectory(repoRoot, env)) || JINMIN_GITHUB_SOURCE;
}
