# bössan

![AI Engineering in Stockholm skramlar för Musikhjälpen 2026 – terminalkommandot och ett rött pixelhjärta](musikhjalpen-bossan.png)

AI Engineering in Stockholm skramlar för **Musikhjälpen 2026 – för psykisk hälsa i krig och kris**.

Vi bygger med AI, så bössan finns förstås som kommando. Det fungerar på macOS, Windows och Linux:

```sh
npx -y github:AI-Engineering-Stockholm/musikhjalpen-bossan
```

Python i stället för Node:

```sh
uvx --from git+https://github.com/AI-Engineering-Stockholm/musikhjalpen-bossan bossan
```

`-y` gör att npx inte frågar innan det kör. Verktyget skriver ut ett hjärta och öppnar bössan i din webbläsare. Det är allt.

- `--help` visar hjälpen (med lite ASCII-konst)
- `--print` skriver bara ut länken, för servrar utan webbläsare
- `--version` visar versionen

## Vad koden gör (och inte gör)

- Öppnar en hårdkodad https-länk till bössan: https://bossan.musikhjalpen.se/ai-engineering-boessan
- Inga beroenden, inga install-skript, inga nätverksanrop, ingen telemetri.
- Hela verktyget är [`bossan.js`](bossan.js) (Node) och [`bossan.py`](bossan.py) (Python). Läs dem innan du kör, det tar en minut.

## Vart går pengarna?

Allt som ges i bössan går till Radiohjälpens insamling Musikhjälpen 2026. Efter Musikhjälpenveckan fördelar Radiohjälpen pengarna till granskade organisationer som arbetar med temat, till exempel trygga platser, psykosocialt stöd, psykologisk första hjälp och lek och kreativa aktiviteter för barn och unga. Vi i AI Engineering in Stockholm hanterar inga pengar själva.

Hellre utan terminal? Gå direkt till bössan: https://bossan.musikhjalpen.se/ai-engineering-boessan
