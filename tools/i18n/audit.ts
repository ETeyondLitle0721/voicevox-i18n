import fs from "node:fs";
import path from "node:path";
import {
  extractCandidates,
  normalizeKey,
  type MessageCandidate,
} from "./extract";

type Locale =
  "en-US" | "zh-CN" | "zh-TW" | "zh-HK" | "ko-KR" | "vi-VN" | "th-TH";

const LOCALES: readonly Locale[] = [
  "en-US",
  "zh-CN",
  "zh-TW",
  "zh-HK",
  "ko-KR",
  "vi-VN",
  "th-TH",
];

function loadLocale(
  projectRoot: string,
  locale: Locale,
): Record<string, Record<string, string>> {
  const localeRoot = path.join(projectRoot, "tools/i18n/locales", locale);
  const catalog: Record<string, Record<string, string>> = {};

  const visit = (dir: string): void => {
    if (!fs.existsSync(dir)) return;

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        visit(file);
        continue;
      }

      if (!entry.isFile() || !entry.name.endsWith(".json")) continue;

      const scope = path
        .relative(localeRoot, file)
        .replaceAll(path.sep, "/")
        .slice(0, -".json".length);

      const raw: unknown = JSON.parse(fs.readFileSync(file, "utf-8"));
      if (raw == null || typeof raw !== "object" || Array.isArray(raw)) {
        throw new Error(`Invalid locale catalog: ${file}`);
      }

      catalog[scope] = Object.fromEntries(
        Object.entries(raw as Record<string, unknown>).map(([key, value]) => {
          if (typeof value !== "string") {
            throw new Error(`Invalid translation in ${file}: "${key}"`);
          }
          return [normalizeKey(key), value];
        }),
      );
    }
  };

  visit(localeRoot);
  return catalog;
}

function toPosix(projectRoot: string, file: string): string {
  return path.relative(projectRoot, file).replaceAll(path.sep, "/");
}

function normalizeMarkdown(source: string): string[] {
  return source
    .replace(/^\uFEFF/u, "")
    .replace(/\r\n?/gu, "\n")
    .replace(/\n?$/u, "")
    .split("\n");
}

function firstDifference(
  jaLines: readonly string[],
  publicLines: readonly string[],
): { line: number; ja: string; publicDoc: string } | undefined {
  const length = Math.max(jaLines.length, publicLines.length);
  for (let i = 0; i < length; i++) {
    if (jaLines[i] !== publicLines[i]) {
      return {
        line: i + 1,
        ja: jaLines[i] ?? "",
        publicDoc: publicLines[i] ?? "",
      };
    }
  }
  return undefined;
}

function preview(value: string, maxLength = 120): string {
  return value.length > maxLength ? `${value.slice(0, maxLength)}...` : value;
}

function auditPublicMarkdown(projectRoot: string): {
  hasFailure: boolean;
  summary: string;
} {
  const translatesRoot = path.join(
    projectRoot,
    "tools/i18n/locales/translates/public",
  );

  if (!fs.existsSync(translatesRoot)) {
    return {
      hasFailure: false,
      summary: "public markdown: no translation sources found",
    };
  }

  let compared = 0;
  let outdated = 0;
  let missingPublic = 0;

  for (const entry of fs.readdirSync(translatesRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const jaPath = path.join(translatesRoot, entry.name, "ja-JP.md");
    if (!fs.existsSync(jaPath)) continue;

    const publicPath = path.join(projectRoot, "public", `${entry.name}.md`);
    const jaRelative = toPosix(projectRoot, jaPath);
    const publicRelative = toPosix(projectRoot, publicPath);

    if (!fs.existsSync(publicPath)) {
      missingPublic++;
      console.log(
        `[missing-public-doc] ${entry.name}: ${publicRelative} does not exist (source: ${jaRelative})`,
      );
      continue;
    }

    compared++;
    const difference = firstDifference(
      normalizeMarkdown(fs.readFileSync(jaPath, "utf-8")),
      normalizeMarkdown(fs.readFileSync(publicPath, "utf-8")),
    );

    if (!difference) continue;

    outdated++;
    console.log(
      `[outdated-ja-source] ${entry.name}: ${jaRelative} differs from ${publicRelative} at line ${difference.line}`,
    );
    console.log(`  ja-JP:  ${preview(difference.ja)}`);
    console.log(`  public: ${preview(difference.publicDoc)}`);
  }

  return {
    hasFailure: outdated > 0 || missingPublic > 0,
    summary:
      `public markdown: ${compared} compared, ${outdated} outdated, ` +
      `${missingPublic} missing public doc`,
  };
}

function main(): void {
  const projectRoot = process.argv[3] ?? process.cwd();
  const componentsOnly = process.argv.includes("--components-only");
  const strict = process.argv.includes("--strict");

  console.log(`Auditing i18n in ${projectRoot}`);

  const candidates = extractCandidates(projectRoot).filter((candidate) =>
    componentsOnly ? candidate.scope.startsWith("components/") : true,
  );

  const uniqueCandidates = new Map<string, MessageCandidate>();
  for (const candidate of candidates) {
    uniqueCandidates.set(`${candidate.scope}\u0000${candidate.key}`, candidate);
  }

  let hasFailure = false;
  const summary: string[] = [];

  for (const locale of LOCALES) {
    const catalog = loadLocale(projectRoot, locale);
    const missing = [...uniqueCandidates.values()].filter(
      ({ scope, key }) => catalog[scope]?.[normalizeKey(key)] == undefined,
    );

    const stale: Array<{ scope: string; key: string }> = [];
    for (const [scope, entries] of Object.entries(catalog)) {
      for (const key of Object.keys(entries)) {
        if (!uniqueCandidates.has(`${scope}\u0000${normalizeKey(key)}`)) {
          stale.push({ scope, key });
        }
      }
    }

    const affectedScopes = new Set(missing.map(({ scope }) => scope)).size;
    const line =
      `${locale}: ${missing.length} missing keys in ${affectedScopes} scopes, ` +
      `${stale.length} stale keys`;
    summary.push(line);

    if (missing.length > 0) {
      hasFailure = true;
      for (const candidate of missing) {
        console.log(
          `[missing] ${locale} ${candidate.scope} :: ${candidate.key} (${candidate.kind})`,
        );
      }
    }

    for (const entry of stale) {
      console.log(`[stale] ${locale} ${entry.scope} :: ${entry.key}`);
    }
  }

  if (!componentsOnly) {
    const markdownAudit = auditPublicMarkdown(projectRoot);
    hasFailure ||= markdownAudit.hasFailure;
    summary.push(markdownAudit.summary);
  }

  console.log(`\n${summary.join("\n")}`);

  if (strict && hasFailure) {
    process.exitCode = 1;
  }
}

main();
