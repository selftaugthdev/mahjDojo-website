export const tiles = [
  { id: "am-dot-5", family: "dots", rank: 5, name: "Five Dots", label: "Five Dots tile" },
  { id: "am-bam-3", family: "bams", rank: 3, name: "Three Bams", label: "Three Bams tile" },
  { id: "am-crak-7", family: "craks", rank: 7, name: "Seven Craks", label: "Seven Craks tile" },
  { id: "am-wind-east", family: "winds", name: "East Wind", label: "East Wind tile" },
  { id: "am-dragon-red", family: "dragons", name: "Red Dragon", label: "Red Dragon tile" },
  { id: "am-flower-1", family: "flowers", name: "Flower", label: "Flower tile" },
  { id: "am-joker", family: "jokers", name: "Joker", label: "Joker tile" }
] as const;

export type Tile = (typeof tiles)[number];
export type TileId = Tile["id"];

export const tileById = Object.fromEntries(tiles.map((tile) => [tile.id, tile])) as Record<TileId, Tile>;
