#!/usr/bin/env python3
"""Write original chess-piece SVGs into public/pieces."""

from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "public" / "pieces"

SHAPES = {
    "P": """
      <ellipse cx="40" cy="66" rx="18" ry="6"/>
      <rect x="26" y="56" width="28" height="8" rx="3"/>
      <path d="M33 56c0-8-1-12-6-16 7 3 19 3 26 0-5 4-6 8-6 16z"/>
      <circle cx="40" cy="28" r="12"/>
    """,
    "R": """
      <rect x="20" y="58" width="40" height="9" rx="2"/>
      <polygon points="25,58 25,38 55,38 55,58"/>
      <rect x="22" y="32" width="36" height="8"/>
      <rect x="22" y="16" width="10" height="18"/>
      <rect x="35" y="16" width="10" height="18"/>
      <rect x="48" y="16" width="10" height="18"/>
    """,
    "B": """
      <ellipse cx="40" cy="66" rx="17" ry="6"/>
      <rect x="27" y="56" width="26" height="8" rx="2"/>
      <path d="M40 16c12 10 16 22 13 40H27C24 38 28 26 40 16z"/>
      <circle cx="40" cy="15" r="5.5"/>
    """,
    "N": """
      <ellipse cx="40" cy="67" rx="20" ry="6"/>
      <path d="M20 64c0-8 2-12 6-16 0-6-2-10 0-16-6-2-10-8-8-14 2-6 10-8 14-4 0-6 8-8 12-4 6 2 8 8 6 12l8 2-4 7c6 2 8 8 4 14 6 2 8 8 6 14H20z"/>
    """,
    "Q": """
      <ellipse cx="40" cy="67" rx="20" ry="6"/>
      <path d="M22 62c2-14 4-22 18-26 14 4 16 12 18 26z"/>
      <circle cx="16" cy="30" r="7"/>
      <circle cx="30" cy="18" r="7"/>
      <circle cx="50" cy="18" r="7"/>
      <circle cx="64" cy="30" r="7"/>
      <circle cx="40" cy="12" r="6.5"/>
    """,
    "K": """
      <ellipse cx="40" cy="67" rx="20" ry="6"/>
      <path d="M24 62c2-16 6-24 16-28 10 4 14 12 16 28z"/>
      <rect x="26" y="34" width="28" height="8" rx="2"/>
      <rect x="35" y="6" width="10" height="24" rx="2"/>
      <rect x="26" y="13" width="28" height="10" rx="2"/>
    """,
}

DETAILS = {
    "B": '<line x1="33" y1="42" x2="47" y2="32"/>',
    "N": '<circle cx="34" cy="24" r="2.4" fill="{detail}" stroke="none"/>',
}


def svg(fill: str, stroke: str, body: str, detail: str) -> str:
    detail_markup = ""
    if detail:
        detail_markup = f"""
  <g fill="none" stroke="{stroke}" stroke-width="2.4" stroke-linecap="round">
    {detail.format(detail=stroke)}
  </g>"""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <g fill="{fill}" stroke="{stroke}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    {body}
  </g>{detail_markup}
</svg>
"""


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    colors = {
        "w": ("#FFF8EC", "#2A1C12"),
        "b": ("#24180F", "#F4E6D0"),
    }
    for color, (fill, stroke) in colors.items():
        for kind, body in SHAPES.items():
            text = svg(fill, stroke, body, DETAILS.get(kind, ""))
            (OUT / f"{color}{kind}.svg").write_text(text)
    print(f"Wrote {len(SHAPES) * len(colors)} pieces to {OUT}")


if __name__ == "__main__":
    main()
