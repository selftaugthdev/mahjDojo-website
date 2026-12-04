import type { TileId } from "@/content/tiles";
import { tileById } from "@/content/tiles";

type Props = { tileId: TileId; size?: "small" | "large"; decorative?: boolean };

export function MahjongTile({ tileId, size = "large", decorative = false }: Props) {
  const tile = tileById[tileId];
  const label = decorative ? undefined : tile.label;
  return (
    <svg
      className={`mahjong-tile mahjong-tile--${size}`}
      viewBox="0 0 120 156"
      role={decorative ? undefined : "img"}
      aria-label={label}
      aria-hidden={decorative || undefined}
    >
      <rect x="5" y="7" width="110" height="142" rx="13" fill="#d5c9aa" opacity=".55" />
      <rect x="5" y="3" width="110" height="140" rx="13" fill="#fffdf7" stroke="#315744" strokeWidth="3" />
      {tile.family === "dots" && <Dots count={tile.rank ?? 5} />}
      {tile.family === "bams" && <Bams count={tile.rank ?? 3} />}
      {tile.family === "craks" && <Crak rank={tile.rank ?? 7} />}
      {tile.id === "am-wind-east" && <Glyph glyph="E" detail="WIND" color="#315744" />}
      {tile.id === "am-dragon-red" && <Glyph glyph="R" detail="DRAGON" color="#a44e5f" />}
      {tile.family === "flowers" && <Flower />}
      {tile.family === "jokers" && <Glyph glyph="J" detail="JOKER" color="#a44e5f" />}
    </svg>
  );
}

function Dots({ count }: { count: number }) {
  const positions = [[35, 44], [85, 44], [35, 78], [85, 78], [60, 110], [35, 112], [85, 112]].slice(0, count);
  return <>{positions.map(([cx, cy], index) => <g key={`${cx}-${cy}`}><circle cx={cx} cy={cy} r="12" fill={index % 2 ? "#bd8793" : "#315744"} /><circle cx={cx} cy={cy} r="5" fill="#fff9ef" /></g>)}</>;
}

function Bams({ count }: { count: number }) {
  return <>{Array.from({ length: count }, (_, index) => <g key={index} transform={`translate(${32 + index * 28} 35)`}><rect width="8" height="82" rx="4" fill="#315744" /><path d="M4 13l-9-8M4 35l10-8M4 57l-9-8" stroke="#a8bba1" strokeWidth="5" strokeLinecap="round" /></g>)}</>;
}

function Crak({ rank }: { rank: number }) {
  return <Glyph glyph={String(rank)} detail="CRAK" color="#bd8793" />;
}

function Glyph({ glyph, detail, color }: { glyph: string; detail: string; color: string }) {
  return <><text x="60" y="89" textAnchor="middle" fontSize="62" fontWeight="700" fill={color}>{glyph}</text><text x="60" y="119" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="3" fill="#315744">{detail}</text></>;
}

function Flower() {
  return <g transform="translate(60 73)"><circle r="15" fill="#c5a16a" />{[0, 60, 120, 180, 240, 300].map((angle) => <ellipse key={angle} cx="0" cy="-25" rx="12" ry="20" fill="#bd8793" transform={`rotate(${angle})`} />)}<path d="M0 37v28M0 50l18-12" stroke="#315744" strokeWidth="5" strokeLinecap="round" /></g>;
}
