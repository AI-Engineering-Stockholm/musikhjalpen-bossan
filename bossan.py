"""bössan – öppnar AI Engineering in Stockholms bössa för Musikhjälpen 2026.

Inga beroenden, inga nätverksanrop, ingen telemetri. Den gör två saker:
skriver ut ett hjärta och öppnar en hårdkodad https-länk i din webbläsare.
"""

import os
import sys
import webbrowser

VERSION = "1.1.0"
BOSSA_URL = "https://bossan.musikhjalpen.se/"  # byts till bössans egen adress när den är publicerad
REPO = "github.com/AI-Engineering-Stockholm/musikhjalpen-bossan"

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

BANNER = [
    "",
    "          ▄▄  ▄▄",
    "██████╗  ██████╗ ███████╗███████╗ █████╗ ███╗   ██╗",
    "██╔══██╗██╔═══██╗██╔════╝██╔════╝██╔══██╗████╗  ██║",
    "██████╔╝██║   ██║███████╗███████╗███████║██╔██╗ ██║",
    "██╔══██╗██║   ██║╚════██║╚════██║██╔══██║██║╚██╗██║",
    "██████╔╝╚██████╔╝███████║███████║██║  ██║██║ ╚████║",
    "╚═════╝  ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝",
]


def main() -> None:
    args = sys.argv[1:]
    use_color = sys.stdout.isatty() and "NO_COLOR" not in os.environ

    def rgb(r, g, b):
        return lambda s: f"\x1b[38;2;{r};{g};{b}m{s}\x1b[0m" if use_color else s

    red = rgb(255, 77, 94)

    def dim(s: str) -> str:
        return f"\x1b[2m{s}\x1b[0m" if use_color else s

    def bold(s: str) -> str:
        return f"\x1b[1m{s}\x1b[0m" if use_color else s

    def gradient(i: int, n: int):
        t = i / (n - 1) if n > 1 else 0
        start, end = (255, 77, 94), (255, 160, 110)
        return rgb(*(round(a + (b - a) * t) for a, b in zip(start, end)))

    def heart_row(row: str) -> str:
        return row.replace("X", "██").replace(".", "  ")

    if "-h" in args or "--help" in args:
        print()
        for i, row in enumerate(HEART):
            print("  " + red(heart_row(row)) + "   " + gradient(i, len(HEART))(BANNER[i]))
        print()
        print("  " + bold("AI Engineering in Stockholm × Musikhjälpen 2026"))
        print("  För psykisk hälsa i krig och kris")
        print()
        print("  " + bold("Användning"))
        print("    uvx --from git+https://" + REPO + " bossan " + dim("[flagga]"))
        print()
        print("  " + bold("Flaggor"))
        print("    " + dim("(ingen)") + "          skriver ut hjärtat och öppnar bössan")
        print("    -p, --print      skriver bara ut länken")
        print("    -v, --version    visar versionen")
        print("    -h, --help       visar den här hjälpen")
        print()
        print("  " + dim("Källkod  " + REPO))
        print()
        return

    if "-v" in args or "--version" in args:
        print(VERSION)
        return

    if "-p" in args or "--print" in args:
        print(BOSSA_URL)
        return

    print()
    for row in HEART:
        print("  " + red(heart_row(row)))
    print()
    print("  AI Engineering in Stockholm skramlar för Musikhjälpen 2026")
    print("  För psykisk hälsa i krig och kris")
    print()
    print("  → Öppnar bössan i webbläsaren …")
    print("  " + dim(BOSSA_URL))
    print()

    if not webbrowser.open(BOSSA_URL):
        print("  Kunde inte öppna en webbläsare här. Öppna länken ovan själv.")


if __name__ == "__main__":
    main()
