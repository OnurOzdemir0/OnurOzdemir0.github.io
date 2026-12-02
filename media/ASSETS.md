# Portfolio media manifest (new assets)
All paths relative to media/. Sizes in px. New files total about 3 MB.

## Tigloos (Unreal Engine intern, 08-10/2023) - source https://tigloos.com/wp-content/uploads/2022/03/ (the site's hero-slider images; they show a car-garage game, in-game garage scenes with car name and rank HUD; the site names no game title)
| path | size | shows | use |
|---|---|---|---|
| tigloos/vw-type2.jpg | 1600x900 | Volkswagen Type 2 in Karakoy Garage | Tigloos card/gallery |
| tigloos/cadillac.jpg | 1600x900 | 1965 Cadillac Sedan, Springfield Garage, dark | gallery |
| tigloos/mercedes-g.jpg | 1600x900 | Mercedes G-Class AMG, Karakoy Garage | gallery |
| tigloos/mustang-shelby.jpg | 1600x900 | Yellow Mustang Shelby, St. Paul Garage | hero/card image (most colourful) |
| tigloos/nissan-z.jpg | 1600x900 | Rusty Nissan Z restoration, St. Paul Garage | gallery |
| tigloos/koenigsegg-regera.jpg | 1600x900 | Orange Koenigsegg Regera, Springfield Garage | gallery |
| logos/tigloos.png | 300x163 RGBA | Tigloos Games logo | logo |

## Limina Games (Unity intern, 10/2023-08/2024) - source https://liminagames.com/games/*
Games on the site: Farmed & Dangerous, Crewed, Viral Descent, Grill on Wheels.
| path | size | shows | use |
|---|---|---|---|
| limina/gow-1.jpg | 1600x900 | Grill on Wheels: customers at the truck window, burgers grilling | card |
| limina/gow-2.jpg | 1600x900 | Grill on Wheels: serving window, thumbs up | gallery |
| limina/gow-3.jpg | 1600x900 | Grill on Wheels: making a pizza | gallery |
| limina/gow-4.jpg | 1600x900 | Grill on Wheels: burger topping station | gallery |
| limina/gow-trailer-thumb.jpg | 1280x720 | YouTube maxres thumbnail oU0aZLuPpc4, "Grill on Wheels v1.0 UPDATE" | video link thumb |
| limina/farmed-keyart.jpg | 1600x916 | Farmed & Dangerous key art | optional |
| limina/viral-1.jpg | 1600x900 | Viral Descent screenshot (dark horror VR) | optional |
| logos/grill-on-wheels.png | 1197x606 RGBA | Grill on Wheels logo | logo |
| logos/limina.svg | 512x512 | Limina favicon (SVG wrapper around embedded raster, 9 KB) | logo/favicon |

## Encore (Software Engineer, 05/2025-09/2026) - source https://encore.com.tr/wp-content/uploads/2021/10/
| logos/encore-white.png | 1116x430 RGBA | white Encore logo (needs dark background) | logo |
| logos/encore-ncr-partner.png | 500x139 RGBA | partner badge image from site ("Platinum Solution Provider" file name; verify wording before using it as the "NCR Voyix Gold Partner" claim) | optional |

## Extra projects (YouTube maxresdefault, https://i.ytimg.com/vi/<id>/maxresdefault.jpg)
| extra-pond.jpg | 1280x720 | HLbWQ0_G_BU, Save the pond (top-down character with item on sand) |
| extra-hallway.jpg | 1280x720 | IqnP_dSTLzw, Shining-inspired hallway UE 5.1 (picture on wall, red carpet) |
| extra-icarus.jpg | 1280x720 | sF05mBz9ybk, Icarus title screen, Epic Mega Jam 2023 |

## Delivery Guy (Unity) - source C:\Proj\portfolio\media\deliveryguy-trailer.mp4 (ffmpeg frames) and C:\Proj\MotoKurye-final\Assets\2D
| dg-shot-1.jpg | 1280x720 | trailer t=2s, "DELIVERY GUY" title over gameplay, HUD $974 | hero |
| dg-shot-2.jpg | 1280x720 | t=8s, delivery marker and $ popups next to orange building | gallery |
| dg-shot-3.jpg | 1280x720 | t=11s, bowling-pin smash gameplay | gallery |
| dg-shot-4.jpg | 1280x720 | t=17s, combo gameplay, street | gallery |
| deliveryguy/cover-square.jpg | 1080x1080 | yellow Vespa scooter store/cover art in cartoon city | card/cover |
| deliveryguy/cover-featured.jpg | 1024x500 | wide faded cover art (featured graphic), text-overlay friendly | banner |
| deliveryguy/donut.png | 512x512 RGBA | donut icon (in-game UI sprite) | decoration |
| deliveryguy/full-motorcycle-helmet.png | 512x512 RGBA | orange helmet icon | decoration |

## Slotro (Unity) - source C:\Proj\Slotro and slotro-trailer.mp4
| slotro-shot-1.jpg | 1280x720 | trailer t=7s, game board with 3 of a kind | gallery |
| slotro-shot-2.jpg | 1280x720 | t=15s, Card Pack pick screen | gallery |
| slotro-shot-3.jpg | 1280x720 | t=19s, flush gameplay | gallery |
| slotro-shot-4.jpg | 1280x720 | t=29s, closing logo card | gallery |
| slotro/logo-white.png | 1200x400 RGBA | pixel "slotro" logo, white (for dark bg) | decoration |
| slotro/logo-dark.png | 1200x400 RGBA | dark-bg version of the logo (the file looks identical on black) | decoration |
| slotro/icon.png | 1024x1024 | pixel "S" app icon | favicon/card |
| slotro/button-red.png, button-blue.png | 504x168 RGBA | pixel UI buttons | decoration |
| slotro/hands.png | 602x500 RGBA | hands art | decoration |
| slotro/money.png | 1200x507 RGBA | money art | decoration |
| slotro/felt-bg.jpg | 1024x583 | green marbled felt background | section bg |
| cards/{spades,hearts,diamonds,clubs}-{king,queen,jack}.png, {suit}-ace.png (4), card-back.png | 288x432 RGBA | pixel playing cards, exported from the game's .aseprite files at 8x nearest-neighbour (native 36x54); use `image-rendering: pixelated` | floating decorative cards |

## Not obtained / notes
- FutbolSim: nothing visually useful beyond existing futbolsim.jpg (only controller icons and a Pngtree scoreboard, not his own art); skipped.
- Slotro joker/slot-symbol sprites do not exist as image files (jokers are code/text only). Cards were the best decoration.
- Delivery Guy has no store screenshots folder; cover art + trailer frames used. Vespa textures are huge and not useful.
- Tigloos site does not name its games. Limina site has no Grill on Wheels screenshots beyond the four above.
- Encore logo is PNG only (no SVG found). No Encore logo with colour; only white version.
