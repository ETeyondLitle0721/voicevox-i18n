import { afterEach, expect, test, vi } from "vitest";
import {
  loadContactText,
  loadHowToUseText,
  loadQAndAText,
} from "@/domain/staticAssets";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("翻訳が無いロケールでは public の原文を読み込む", async () => {
  vi.stubGlobal("__VOICEVOX_I18N__", { locale: "zh-HK" });
  expect(await loadHowToUseText()).toMatch(/^# 使い方/u);
  expect(await loadQAndAText()).toMatch(/^# よくあるご質問/u);
});

test("ja-JP では public の原文を読み込む", async () => {
  vi.stubGlobal("__VOICEVOX_I18N__", { locale: "ja-JP" });
  expect(await loadHowToUseText()).toMatch(/^# 使い方/u);
});

test("翻訳があるロケールでは翻訳版を読み込む", async () => {
  vi.stubGlobal("__VOICEVOX_I18N__", { locale: "zh-CN" });
  expect(await loadHowToUseText()).toMatch(/^# 使用方法/u);
  expect(await loadQAndAText()).toMatch(/^# 常见问题解答/u);
});

test("翻訳が無いドキュメントは常に public の原文を読み込む", async () => {
  vi.stubGlobal("__VOICEVOX_I18N__", { locale: "zh-CN" });
  expect(await loadContactText()).toMatch(/^# お問い合わせ/u);
});
