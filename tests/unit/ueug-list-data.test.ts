import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  filterUeugEntriesAgainstGoldRarity,
  hasGoldRarityRecordForUeugName
} from "@/features/ueug/gold-validation";

function loadUeugEntries() {
  const text = fs.readFileSync(path.join(process.cwd(), "public/data/ueug_list.txt"), "utf8");
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

describe("UE/UG source list", () => {
  it("does not classify newly goldenized species as UE/UG", () => {
    const entries = loadUeugEntries();

    const goldenized = new Set([
      "Audino",
      "Chikorita",
      "Cyndaquil",
      "Gligar",
      "Gossifleur",
      "Grookey",
      "Hoopa",
      "Kangaskhan",
      "Magearna",
      "Meowth (Alola)",
      "Nickit",
      "Phione",
      "Scorbunny",
      "Skwovet",
      "Sobble",
      "Stantler",
      "Tapu Bulu",
      "Tapu Fini",
      "Tapu Koko",
      "Tapu Lele",
      "Zeraora"
    ]);
    expect(entries.filter((name) => goldenized.has(name))).toEqual([]);
    expect(entries).toContain("Meowth (Galar)");
  });

  it("filters UE/UG names that now have gold rarity records", () => {
    expect(hasGoldRarityRecordForUeugName("Kangaskhan")).toBe(true);
    expect(hasGoldRarityRecordForUeugName("Stantler")).toBe(true);
    expect(
      filterUeugEntriesAgainstGoldRarity([
        "Audino",
        "Gossifleur",
        "Hoopa",
        "Kangaskhan",
        "Meowth (Alola)",
        "Phione",
        "Skwovet",
        "Stantler",
        "Mew"
      ])
    ).toEqual(["Mew"]);
  });
});
