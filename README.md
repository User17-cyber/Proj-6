# Drillion

An 8-bit trivia dig straight down through the Earth. Pilot the Drillion, a drilling machine, from the surface through the soil, crust, mantle and core. You get 7 prompts, like *"Name a country that borders at least 4 other countries."* Any answer that fits scores, but **rarer answers score more**: the most obvious answer is worth about 10 points, an obscure one up to 100.

**Points are drill power.** Each layer takes a set number of points to drill through, and each prompt comes from the layer the drill has reached. You have **25 seconds of fuel** per prompt. A wrong answer digs up plain rock and running out of fuel scores nothing: either way, 0 points and the drill doesn't move. **Reach 500 points and you dig all the way through the planet to China** (the view flips over, because China is upside down from where you started). Points after that are a bonus.

Good answers burst gems out of the drill; epic and legendary ones add a shock ring, screen flash and shake.

## Play

Open `drillion/index.html` in a browser. No build step or server is needed.

## The dig

| Points | Layer | Real depth | What's down there | Category |
| --- | --- | --- | --- | --- |
| 0 | Topsoil | 0–2 m | Humus, clay subsoil, broken rock, roots, worms | Buried coins |
| 50 | The crust | 2 m–35 km | Sedimentary strata (with fossils and groundwater), then granite with gold veins and geodes | Gems |
| 120 | Upper mantle | 35–660 km | Solid peridotite rich in olivine; diamonds form around 150 km | Elements |
| 190 | Lower mantle | 660–2,890 km | Red-hot, slowly churning rock | Myth and the underworld |
| 260 | Outer core | 2,890–5,150 km | Liquid iron and nickel | Space |
| 330 | Inner core | 5,150–6,371 km | Solid iron, about as hot as the Sun's surface | Countries |
| 400 | The far side | 6,371–12,742 km | The same layers in reverse, up to the surface | Capital cities |
| 500 | China | 12,742 km drilled | You made it | Bonus |

Depth is linear inside each layer. The depth readout shows how far below the surface you are (it climbs back to 0 on the far side) and a rough real temperature, from 15 °C at the surface to about 5,400 °C at the centre. Each prompt is built fresh from about 270 templates and parameters. Prompts never repeat within a dig, and prompts from recent digs are avoided.

(Geography footnote: a straight line through the centre from most of the USA actually comes out in the Indian Ocean. The game sends you to China anyway, as promised.)

## How rarity is scored

Each answer in the game's data has a fame score from 1 to 100. For a prompt, the game estimates the share of divers who would think of an answer as `90% × (fame ÷ top fame among valid answers)^1.6`, and awards `100 − share` points. Tiers: Common (1–29), Uncommon (30–54), Rare (55–74), Epic (75–89), Legendary (90–100).

Typos are forgiven (edit-distance matching), plurals and alternate names work ("Burkina", "Kiev", "Scorpio"), and answers that are not in the category (a city for a country prompt, a planet for an element) get a retry instead of a penalty.

## Files

- `drillion/index.html`, `drillion/style.css`: page and 8-bit styling
- `drillion/js/engine.js`: prompt templates, answer matching, rarity scoring
- `drillion/js/art.js`: the pixel-art Earth cross-section, drill and effects
- `drillion/js/audio.js`: chiptune sound effects
- `drillion/js/main.js`: game flow
- `drillion/js/data/*.js`: countries, capitals, space, elements, myth, gems and coins
- `drillion/tools/test-engine.js`: engine checks (`node drillion/tools/test-engine.js`)
- `drillion/tools/build.js`: bundles everything into one file, `drillion/dist/drillion.html`
