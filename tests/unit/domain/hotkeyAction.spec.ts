import { expect, test } from "vitest";
import {
  filterHotkeySettings,
  getDefaultHotkeySettings,
  hotkeyActionNameSchema,
} from "@/domain/hotkeyAction";

test("すべてのホットキーに初期値が設定されている", async () => {
  const defaultHotkeySettings = getDefaultHotkeySettings({ isMac: false });
  const allActionNames = new Set(hotkeyActionNameSchema.options);
  const defaultHotkeyActionsNames = new Set(
    defaultHotkeySettings.map((setting) => setting.action),
  );
  expect(allActionNames).toEqual(defaultHotkeyActionsNames);
});

const defaultSettings = getDefaultHotkeySettings({ isMac: false });
const zhCNActionNames = new Map([
  ["音声書き出し", "音频导出"],
  ["再生/停止", "播放/停止"],
]);
const actionsOf = (
  filter: string,
  translatedActionNames: ReadonlyMap<string, string> = zhCNActionNames,
) =>
  filterHotkeySettings(defaultSettings, filter, translatedActionNames).map(
    ({ action }) => action,
  );

test("原文・訳文・キー割り当てのいずれでも検索できる", () => {
  expect(actionsOf("音声書き出し")).toEqual(["音声書き出し"]);
  expect(actionsOf("音频导出")).toEqual(["音声書き出し"]);
  expect(actionsOf("ctrl e")).toEqual(["音声書き出し"]);
});

test("訳文の大文字小文字を区別しない", () => {
  expect(
    actionsOf("audio", new Map([["音声書き出し", "Audio Export"]])),
  ).toEqual(["音声書き出し"]);
});

test("訳文が無い場合は原文で検索できる", () => {
  expect(actionsOf("音声書き出し", new Map())).toEqual(["音声書き出し"]);
});

test("空の検索語はすべてのホットキーを返す", () => {
  expect(actionsOf("")).toEqual(defaultSettings.map(({ action }) => action));
});
