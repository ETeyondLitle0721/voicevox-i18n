import { beforeEach, describe, expect, it } from "vitest";
import { createRuntime } from "../../tools/i18n/runtime";
import type { TranslationRules } from "../../tools/i18n/voicevoxI18nPlugin";

const rules: TranslationRules = {
  "en-US": [
    {
      type: "equals",
      pattern: "^(?<lead>\\s*)設定(?<trail>\\s*)$",
      flags: "u",
      parameters: [],
      translation: "Settings",
      translatableParameters: [false],
    },
    {
      type: "contains",
      pattern: "ファイルが見つかりません：(?<p0>[\\s\\S]*)",
      flags: "gu",
      parameters: ["0"],
      translation: "File not found: {0}",
      translatableParameters: [false],
    },
    {
      type: "contains",
      pattern: "エンジン：(?<p0>[\\s\\S]*?)!",
      flags: "gu",
      parameters: ["0"],
      translation: "Engine: {0}!",
      translatableParameters: [false],
    },
  ],
  "zh-CN": [
    {
      type: "equals",
      pattern:
        "^(?<lead>\\s*)(?<p0>[\\s\\S]*?)の音声ライブラリを用いて生成した音声は、(?:[\\s\\S]*?)「VOICEVOX:(?<p1>[\\s\\S]*?)」と(?:[\\s\\S]*?)クレジットを記載すれば、商用・非商用で利用可能です。(?<trail>\\s*)$",
      flags: "u",
      parameters: ["0", "1"],
      translation: "使用 [0] 音频库生成的语音可用于商业和非商业用途。请以“VOICEVOX: [1]”的形式标注声库。",
      translatableParameters: [false, false],
      multiline: true,
    },
  ],
  "zh-TW": [],
  "zh-HK": [],
  "ko-KR": [],
  "vi-VN": [],
  "th-TH": [],
};

describe("VOICEVOX runtime i18n", () => {
  beforeEach(() => {
    localStorage.clear();
    globalThis.__VOICEVOX_PREFERRED_SYSTEM_LANGUAGES__ = ["en-US"];
    document.body.innerHTML = "";
  });

  it("translates rendered text nodes without AST/source rewriting", () => {
    const runtime = createRuntime(rules);
    runtime.scan();

    document.body.innerHTML = `
      <button><span> 設定 </span></button>
      <p>エンジン：VOICEVOX!</p>
    `;

    runtime.scan();

    expect(document.body.textContent).toContain(" Settings ");
    expect(document.body.textContent).toContain("Engine: VOICEVOX!");
  });

  it("replaces original capture placeholders such as {0}", () => {
    const runtime = createRuntime(rules);

    document.body.innerHTML = "<p>ファイルが見つかりません：/tmp/config.json</p>";

    runtime.scan();

    expect(document.body.textContent).toBe("File not found: /tmp/config.json");
  });

  it("translates user-facing DOM attributes", () => {
    const runtime = createRuntime(rules);
    const button = document.createElement("button");
    button.setAttribute("title", "設定");
    button.setAttribute("aria-label", "設定");
    button.setAttribute("id", "設定");
    const input = document.createElement("input");
    input.setAttribute("placeholder", "設定");
    document.body.append(button, input);

    runtime.scan();

    expect(button.getAttribute("title")).toBe("Settings");
    expect(button.getAttribute("aria-label")).toBe("Settings");
    expect(button.getAttribute("id")).toBe("設定");
    expect(input.getAttribute("placeholder")).toBe("Settings");
  });

  it("does not translate editable or code content", () => {
    const runtime = createRuntime(rules);
    document.body.innerHTML = `
      <textarea>設定</textarea>
      <div contenteditable="true">設定</div>
      <code>設定</code>
      <pre>設定</pre>
    `;

    runtime.scan();

    expect(document.body.querySelector("textarea")?.textContent).toBe("設定");
    expect(document.body.querySelector("[contenteditable='true']")?.textContent).toBe("設定");
    expect(document.body.querySelector("code")?.textContent).toBe("設定");
    expect(document.body.querySelector("pre")?.textContent).toBe("設定");
  });

  it("translates multiline equals rules containing a gap", () => {
    localStorage.setItem("voicevox.locale", "zh-CN");
    const runtime = createRuntime(rules);
    const source =
      "猫使アルの音声ライブラリを用いて生成した音声は、\n" +
      "「VOICEVOX:猫使アル」とクレジットを記載すれば、商用・非商用で利用可能です。";

    expect(runtime.text("", source)).toBe(
      "使用 猫使アル 音频库生成的语音可用于商业和非商业用途。请以“VOICEVOX: 猫使アル”的形式标注声库。",
    );
  });

  it("translates multiline equals rules through the DOM scan path", () => {
    localStorage.setItem("voicevox.locale", "zh-CN");
    const runtime = createRuntime(rules);
    const source =
      "猫使アルの音声ライブラリを用いて生成した音声は、\n" +
      "「VOICEVOX:猫使アル」とクレジットを記載すれば、商用・非商用で利用可能です。";
    document.body.innerHTML = `<p>${source}</p>`;

    runtime.scan();

    expect(document.body.textContent).toBe(
      "使用 猫使アル 音频库生成的语音可用于商业和非商业用途。请以“VOICEVOX: 猫使アル”的形式标注声库。",
    );
  });

  it("keeps the original locale behavior", () => {
    localStorage.setItem("voicevox.locale", "zh-CN");
    const runtime = createRuntime(rules);
    expect(runtime.locale).toBe("zh-CN");
    expect(runtime.text("ignored", "設定")).toBe("設定");

    localStorage.setItem("voicevox.locale", "en-US");
    const englishRuntime = createRuntime(rules);
    expect(englishRuntime.locale).toBe("en-US");
    expect(englishRuntime.text("ignored", "設定")).toBe("Settings");
  });
});
