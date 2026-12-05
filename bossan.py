"""bössan – öppnar AI Engineering Stockholms bössa för Musikhjälpen 2026.

Inga beroenden, inga nätverksanrop, ingen telemetri. Den gör två saker:
skriver ut ett hjärta och öppnar en hårdkodad https-länk i din webbläsare.
"""

import os
import sys
import webbrowser

BOSSA_URL = "https://bossan.musikhjalpen.se/"  # TODO: byt till bössans egen adress när den är publicerad

HEART = [
    ".XX...XX.",
    "XXXX.XXXX",
    "XXXXXXXXX",
    "XXXXXXXXX",
    ".XXXXXXX.",
    "..XXXXX..",
    "...XXX...",
    "....X....",
]


def main() -> None:
    args = sys.argv[1:]
    use_color = sys.stdout.isatty() and "NO_COLOR" not in os.environ

    def red(s: str) -> str:
        return f"\x1b[38;2;255;77;94m{s}\x1b[0m" if use_color else s

    def dim(s: str) -> str:
        return f"\x1b[2m{s}\x1b[0m" if use_color else s

    if "-h" in args or "--help" in args:
        print("Användning: bossan [--print]\n\n  --print, -p   skriv bara ut länken, öppna ingen webbläsare")
        return

    if "-p" in args or "--print" in args:
        print(BOSSA_URL)
        return

    print()
    for row in HEART:
        print("  " + red(row.replace("X", "██").replace(".", "  ")))
    print()
    print("  AI Engineering Stockholm skramlar för Musikhjälpen 2026")
    print("  För psykisk hälsa i krig och kris")
    print()
    print("  → Öppnar bössan i webbläsaren …")
    print("  " + dim(BOSSA_URL))
    print()

    if not webbrowser.open(BOSSA_URL):
        print("  Kunde inte öppna en webbläsare här. Öppna länken ovan själv.")


if __name__ == "__main__":
    main()
