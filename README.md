# ShakerSizer

Electrodynamic shaker sizing tool. Enter the test item (DUT) and its random, sine, shock and mixed-mode vibration tests, and it works out the ratings a shaker needs and checks them against an editable shaker list.

## Use

Open the live tool: **https://nosirum.github.io/ShakerSizer/**

To use it offline, download `index.html` and open it in a browser. There is nothing to install or build. Your inputs are saved in that browser only.

## Before relying on a result

- The listed shakers are generic examples, not real products. Replace them with datasheet ratings.
- Fixture, head expander and slip plate masses are estimates until you enter real ones.
- Resonances, amplifier limits and thermal duty are not modelled. Confirm these with the shaker supplier.

The calculation method and assumptions are listed at the bottom of the page.
