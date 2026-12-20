# backform-umrechnen-math

[Compare baking pans · Backformen vergleichen](https://indie-play-lab.wangtao530.workers.dev/backform-vergleich) · [26 → 20 cm](https://indie-play-lab.wangtao530.workers.dev/backform-vergleich/26-auf-20) · [Gugelhupf](https://indie-play-lab.wangtao530.workers.dev/backform-vergleich/gugelhupf) · [Indie Play Lab](https://indie-play-lab.wangtao530.workers.dev/)

A recipe calls for a 26 cm springform. Your pan is 20 cm. **Scale the ingredients to 59.17%** to keep the depth, or pour in the whole batch and expect **169% of the original depth**. Check the rim before you pour.

Das Rezept ist für eine 26er-Springform, im Schrank steht eine 20er. **Mit 59,17 % der Zutaten** bleibt der Teig gleich hoch. Nimmst du die ganze Menge, steht der Teig **69 % höher**. Lass genug Platz zum Aufgehen.

Small, dependency-free TypeScript module. Pure ESM, no network or file access. MIT licensed.

Ein TypeScript-Modul ohne Abhängigkeiten. Alle Funktionen rechnen lokal.

## Quick start · Schnellstart

Clone the repository and run its tests with Node.js 24.12+ from the checkout. No install step is needed. For your own TypeScript project, copy [src/index.ts](src/index.ts) and the [MIT license](LICENSE) into your source tree.

Mit Node.js ab 24.12 kannst du die Tests direkt im geklonten Verzeichnis starten. Für ein eigenes Projekt reichen die TypeScript-Datei und die Lizenz.

```sh
git clone https://github.com/Sturmfrei-I/backform-umrechnen-math.git
cd backform-umrechnen-math
node --test
```

Run this example from the repository root with `node --input-type=module` or save it as a local `.mjs` file.

Das Beispiel läuft im Stammverzeichnis des Projekts als ES-Modul.

```js
import {
  area, areaFactor, relativeHeight, volumeFactor, scaleEggs, formatGerman
} from './src/index.ts'

const recipe = { kind: 'round', diameter: 26 }
const target = { kind: 'round', diameter: 20 }
const factor = areaFactor(recipe, target)

console.log(formatGerman(area(recipe), 1))                 // '530,9'
console.log(formatGerman(factor))                          // '0,59'
console.log(Math.round(250 * factor))                      // 148 g flour / Mehl
console.log(Math.round(100 * relativeHeight(recipe, target))) // 169 %
console.log(scaleEggs(3, factor).beatenGrams)              // 89 g
console.log(formatGerman(volumeFactor(2100, 1600)))         // '0,76'
```

In a `.ts` file, annotate the pan objects with the exported `Pan` type or use `as const` to keep the literal types.

In TypeScript kannst du für die Formen den exportierten Typ `Pan` oder `as const` verwenden.

## The two ratios · Die beiden Verhältnisse

Use inner dimensions in centimetres for pans with straight, vertical walls. Use the full factor in calculations and round each ingredient **once**, at the end. Rounding to 0.59 before multiplying 150 g of sugar gives 88.5 g, while the full ratio gives 88.76 g.

Miss bei geraden Wänden die Innenmaße in Zentimetern. Rechne mit dem ungerundeten Faktor weiter und runde erst die fertige Zutatenmenge. Bei flachen Blechen kommt es auch auf den Rand an.

| Function · Funktion | Input or formula · Eingabe oder Formel | Result · Ergebnis |
| --- | --- | --- |
| `area(pan)` | `{ kind: 'round', diameter: d }` → π × (d / 2)² | cm² |
| `area(pan)` | `{ kind: 'square', side: s }` → s² | cm² |
| `area(pan)` | `{ kind: 'rectangle', length: l, width: w }` or `kind: 'sheet'` → l × w | cm² |
| `areaFactor(recipe, target)` | A(target) / A(recipe) | Ingredient multiplier · Faktor für die Zutaten |
| `relativeHeight(recipe, target)` | A(recipe) / A(target) | Depth ratio for the same batch · Relative Teighöhe bei gleicher Menge |
| `volumeFactor(recipeMl, targetMl)` | V(target) / V(recipe) | Multiplier for equal fill fractions · Faktor für gleichen Füllanteil |
| `scaleEggs(count, factor, gramsPerEgg = 50)` | count × factor | `exact`, `nearestWhole`, `beatenGrams` |
| `formatGerman(value, digits = 2)` | `Intl.NumberFormat('de-DE')` | Display string · Anzeigetext |

Dimensions, capacities and factors must be finite and positive. Egg counts can be zero. Invalid measurements throw `RangeError`, unknown shapes throw `TypeError`. The formatter accepts 0–20 decimal places.

Maße, Volumen und Faktoren müssen endlich und positiv sein. Null Eier sind erlaubt. Ungültige Maße führen zu einem `RangeError`, unbekannte Formen zu einem `TypeError`. Für die Anzeige sind 0 bis 20 Nachkommastellen möglich.

## Springform Ø 26 cm → other pans · andere Formen

Percentages describe unbaked batter with **no change** to the recipe. Multipliers preserve the original depth.

Die Prozente gelten für die **unveränderte** Teigmenge vor dem Backen. Mit dem Faktor daneben bleibt die ursprüngliche Teighöhe erhalten.

| Target · Zielform | Same batch · Teighöhe | Scale ingredients · Zutatenfaktor |
| --- | ---: | ---: |
| Springform Ø 18 cm | 209 % | ×0,48 |
| Springform Ø 20 cm | 169 % | ×0,59 |
| Springform Ø 22 cm | 140 % | ×0,72 |
| Springform Ø 24 cm | 117 % | ×0,85 |
| Springform Ø 28 cm | 86 % | ×1,16 |
| Quadrat 20 × 20 cm | 133 % | ×0,75 |
| Kastenform 25 × 11 cm, gerade Wände | 193 % | ×0,52 |
| Blech 30 × 40 cm | 44 % | ×2,26 |

**Eggs.** Three eggs scaled from 26 to 20 cm give 1.775 eggs. For a cake where precision matters, beat the eggs together, weigh them without shells and use 59.17% of that weight. The default 50 g per egg gives about 89 g. Whole eggs can be too coarse a measure for a small batch.

**Eier.** Aus drei Eiern werden rechnerisch 1,775 Eier. Verquirle sie und wiege 59,17 % der Masse ohne Schale ab. Bei 50 g pro Ei sind das rund 89 g. Für kleine Mengen ist die Waage genauer als das Runden auf ganze Eier.

## Gugelhupf & Kastenform · measured volumes

A centre tube, fluting or tapered sides make diameter alone misleading. Tare the empty, watertight pan and weigh the water it holds to the rim. Repeat for the other pan. For kitchen measurements, 1 g of water is approximately 1 ml. Equal fill fractions can still produce different depths and baking times.

Bei Mittelrohr, Rillen oder schrägen Wänden hilft die Küchenwaage. Leere, dichte Form aufstellen, Tara drücken und bis zum Rand mit Wasser füllen. Für die zweite Form wiederholen. 1 g Wasser entspricht näherungsweise 1 ml. Den Teig nur bis zur im Rezept empfohlenen Höhe einfüllen. Die Backzeit kann sich ändern.

| Recipe pan · Rezeptform | Target · Zielform | Calculation · Rechnung | Factor · Faktor |
| --- | --- | ---: | ---: |
| Gugelhupf 2,1 l | Gugelhupf 1,6 l | 1600 / 2100 | ×0,76 |
| Gugelhupf 2,1 l | Kastenform 2,5 l | 2500 / 2100 | ×1,19 |
| Kastenform 2,5 l | Gugelhupf 2,1 l | 2100 / 2500 | ×0,84 |

The table shows example capacities. Actual sizes vary. Measure both pans at the same reference level.

Die Volumina sind Beispiele. Miss beide Formen bis zur gleichen Bezugsmarke aus.

## Demo

- [Backform-Vergleich](https://indie-play-lab.wangtao530.workers.dev/backform-vergleich) — Compare several pans or enter measured volumes. Mehrere Formen vergleichen oder Volumen eingeben.
- [Springform 26 auf 20 cm](https://indie-play-lab.wangtao530.workers.dev/backform-vergleich/26-auf-20) — Scale a recipe step by step. Zutaten für die kleinere Springform berechnen.
- [Gugelhupf umrechnen](https://indie-play-lab.wangtao530.workers.dev/backform-vergleich/gugelhupf) — Compare water capacities. Hohlformen mit Wasser ausmessen.
- [Indie Play Lab](https://indie-play-lab.wangtao530.workers.dev/) — Browse the other tools and games. Weitere Werkzeuge und Spiele.

## License · Lizenz

[MIT](LICENSE) © 2026 Sturmfrei-I
