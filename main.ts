import { mkdirSync, writeFileSync } from "fs";

const text = `DIY Beginner Perfume — Black Opium Inspired (30 g batch)

Ingredients (g):
- Coffee CO2 extract: 0.6
- Vanillin: 1.2
- Jasmine absolute: 0.9
- Benzyl acetate (orange blossom): 0.6
- Ethyl 2-methylbutyrate (pear accord): 0.3
- Pink pepper EO: 0.3
- Patchouli EO: 0.9
- Cedarwood EO: 0.9
- Perfumer's alcohol: to 30 g total

Steps:
1. Weigh each oil into a glass vial on a kitchen scale.
2. Add in order: patchouli, cedarwood, pink pepper, jasmine, benzyl acetate, pear accord, vanillin, coffee extract.
3. Top up with perfumer's alcohol to 30 g total.
4. Cap tightly, shake gently 1 min.
5. Macerate in a dark, cool place 2-4 weeks, shaking every few days.
6. Rest (cure) undisturbed 1 more week before use.
7. Patch test on inner forearm, wait 24h, check for irritation first.

Safety: Flammable, keep from flame/heat. Avoid broken skin and eyes. Stop if irritation occurs. Keep from children/pets.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf-8");
console.log(`Character count: ${text.length}`);
