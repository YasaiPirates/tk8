// Utility functions for data formatting and rank handling

export function getRankImageName(rank: number): string {
  // Map rank numbers to image file names
  const rankMap: { [key: number]: string } = {
    0: "beginner",
    1: "1st-dan",
    2: "2nd-dan",
    3: "3rd-dan",
    4: "fighter",
    5: "strategist",
    6: "combatant",
    7: "brawler",
    8: "ranger",
    9: "cavalry",
    10: "warrior",
    11: "assailant",
    12: "dominator",
    13: "vanquisher",
    14: "destroyer",
    15: "eliminator",
    16: "garyu",
    17: "tenryu",
    18: "mighty-ruler",
    19: "flame-ruler",
    20: "battle-ruler",
    21: "fujin",
    22: "raijin",
    23: "kishin",
    24: "bushin",
    25: "tekken-king",
    26: "tekken-emperor",
    27: "true-tekken-king",
    28: "omega",
    29: "god-omega",
    30: "god-of-destruction-1",
    31: "god-of-destruction-2",
    32: "god-of-destruction-3",
    33: "god-of-destruction-4",
    34: "god-of-destruction-5",
    35: "god-of-destruction-6",
    36: "god-of-destruction-7",
    37: "god-of-destruction-ouroboros",
  }

  return rankMap[rank] || "beginner"
}

export function getRankTitle(rank: number): string {
  // Map rank numbers to display titles
  const rankTitles: { [key: number]: string } = {
    0: "Beginner",
    1: "1st Dan",
    2: "2nd Dan",
    3: "3rd Dan",
    4: "Fighter",
    5: "Strategist",
    6: "Combatant",
    7: "Brawler",
    8: "Ranger",
    9: "Cavalry",
    10: "Warrior",
    11: "Assailant",
    12: "Dominator",
    13: "Vanquisher",
    14: "Destroyer",
    15: "Eliminator",
    16: "Garyu",
    17: "Tenryu",
    18: "Mighty Ruler",
    19: "Flame Ruler",
    20: "Battle Ruler",
    21: "Fujin",
    22: "Raijin",
    23: "Kishin",
    24: "Bushin",
    25: "Tekken King",
    26: "Tekken Emperor",
    27: "True Tekken King",
    28: "Omega",
    29: "God Omega",
    30: "God of Destruction",
    31: "God of Destruction 1",
    32: "God of Destruction 2",
    33: "God of Destruction 3",
    34: "God of Destruction 4",
    35: "God of Destruction 5",
    36: "God of Destruction 6",
    37: "God of Destruction Ouroboros",
  }

  return rankTitles[rank] || "Unranked"
}

export function formatNumber(num: number): string {
  // Format numbers with commas for thousands separator
  return num.toLocaleString()
}
