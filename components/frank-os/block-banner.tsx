import type { CSSProperties } from "react";

// 5×7 pixel glyphs for the letters in the banner. "#" is a lit cell.
const GLYPHS: Record<string, string[]> = {
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  C: [".####", "#....", "#....", "#....", "#....", "#....", ".####"],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  ".": [".", ".", ".", ".", ".", ".", "#"],
};

const ROWS = 7;
const CELL = 0.84; // lit-cell size inside a 1×1 grid square, leaving a dark seam
const DEPTH = 0.3; // offset of the outlined "extrusion" layer

type Cell = { x: number; y: number; accent: boolean };

const advance = (char: string) => GLYPHS[char][0].length + 1;

function layout(lines: string[]) {
  const cells: Cell[] = [];
  lines.forEach((line, lineIndex) => {
    let x = 0;
    const top = lineIndex * (ROWS + 2);
    for (const char of line) {
      GLYPHS[char].forEach((row, y) => {
        [...row].forEach((bit, dx) => {
          if (bit === "#") cells.push({ x: x + dx, y: top + y, accent: char === "." });
        });
      });
      x += advance(char);
    }
  });
  const lineWidths = lines.map((line) => [...line].reduce((sum, char) => sum + advance(char), 0));
  // a block cursor sits one column after the last line
  const cursorX = lineWidths[lineWidths.length - 1];
  const width = Math.max(...lineWidths.map((w) => w - 1), cursorX + 1);
  const height = lines.length * (ROWS + 2) - 2;
  const cursorY = (lines.length - 1) * (ROWS + 2) + ROWS - 1;
  return { cells, width, height, cursor: { x: cursorX, y: cursorY } };
}

function Banner({ lines, className }: { lines: string[]; className: string }) {
  const { cells, width, height, cursor } = layout(lines);
  const pad = 0.6;
  return (
    <svg
      className={`frank-os-banner ${className}`}
      viewBox={`${-pad} ${-pad} ${width + pad * 2 + DEPTH} ${height + pad * 2 + DEPTH}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="frank-os-banner-depth">
        {cells.map(({ x, y }) => (
          <rect key={`d${x}-${y}`} x={x + DEPTH} y={y + DEPTH} width={CELL} height={CELL} />
        ))}
      </g>
      <g className="frank-os-banner-face">
        {cells.map(({ x, y, accent }) => (
          <rect
            key={`f${x}-${y}`}
            x={x}
            y={y}
            width={CELL}
            height={CELL}
            className={accent ? "is-accent" : undefined}
            style={{ "--col": x, "--row": y } as CSSProperties}
          />
        ))}
      </g>
      <rect
        className="frank-os-banner-cursor"
        x={cursor.x}
        y={cursor.y - 1}
        width={CELL}
        height={CELL + 1}
      />
    </svg>
  );
}

/**
 * Frank's name drawn as pixel block letters, like an old terminal boot banner.
 * One line on wide screens, stacked on phones. The SVG is decorative; the
 * heading text is provided for screen readers.
 */
export function BlockBanner({ id }: { id?: string }) {
  return (
    <h1 id={id} className="frank-os-wordmark">
      <span className="sr-only">Frank Ncube</span>
      <Banner lines={["FRANK.NCUBE"]} className="frank-os-banner-wide" />
      <Banner lines={["FRANK", "NCUBE"]} className="frank-os-banner-stacked" />
    </h1>
  );
}
