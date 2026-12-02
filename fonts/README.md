# Fonts

All fonts are self-hosted woff2 under the SIL Open Font License 1.1, fetched from Google Fonts (fonts.gstatic.com; source of truth github.com/google/fonts). Each family ships a `latin` and a `latin-ext` file, declared with unicode-range in `css/film.css`, so Turkish (Ö ö Ç ç Ş ş Ğ ğ İ ı Ü ü) is covered: the `latin` file carries Ö ö Ç ç Ü ü ı and the `latin-ext` file carries Ş ş Ğ ğ İ. All twelve glyphs were checked in every file pair below.

| Family | Files (bytes) | Source | License | Where it is used |
|---|---|---|---|---|
| Geist (variable, wght 100-900) | geist-latin-wght-normal.woff2 28396, geist-latin-ext-wght-normal.woff2 15308 | https://fonts.google.com/specimen/Geist , github.com/vercel/geist-font | OFL 1.1, (c) 2024 The Geist Project Authors | `--sans`: display (850), subtitles (560), body |
| Geist Mono (variable) | geist-mono-latin-wght-normal.woff2 31368, geist-mono-latin-ext-wght-normal.woff2 14696 (added: the old file had no Ş ş Ğ ğ İ, so words like İSTANBUL fell back to a system mono) | https://fonts.google.com/specimen/Geist+Mono | OFL 1.1, (c) 2024 The Geist Project Authors | `--mono`: `.meta` labels, buttons, tags |
| Instrument Serif (italic only) | instrument-serif-latin-italic-400.woff2 22128, instrument-serif-latin-ext-italic-400.woff2 12384 | https://fonts.google.com/specimen/Instrument+Serif , github.com/Instrument/instrument-serif | OFL 1.1, (c) 2022 The Instrument Serif Project Authors | `--serif`: `em`, `.serif` (replaces the Google Fonts CDN link) |
| Courier Prime (400, 700) | courier-prime-latin-400.woff2 18640, -700 19348, courier-prime-latin-ext-400.woff2 12736, -700 12928 | https://fonts.google.com/specimen/Courier+Prime , github.com/quoteunquoteapps/CourierPrime | OFL 1.1, (c) 2015 The Courier Prime Project Authors | `--receipt`: thermal-receipt paper (opening receipt, Encore receipt in the work scene) |
| Barlow Condensed (500, 700, 800) | barlow-condensed-latin-500/700/800.woff2 21424/22444/22464, barlow-condensed-latin-ext-500/700/800.woff2 14180/14640/14548 | https://fonts.google.com/specimen/Barlow+Condensed , github.com/jpt/barlow | OFL 1.1, (c) 2017 The Barlow Project Authors | `--cond`: rubber stamps, cassette spine and label lettering, scale dial and readouts, stadium scoreboard and goal pop-ups |
| Pixelify Sans (variable, wght 400-700) | pixelify-sans-latin-wght.woff2 12016, pixelify-sans-latin-ext-wght.woff2 8208 | https://fonts.google.com/specimen/Pixelify+Sans , github.com/eifetx/Pixelify-Sans | OFL 1.1, (c) 2021 The Pixelify Sans Project Authors | `--pixel`: Slotro arcade scoreboard |

Courier Prime and Barlow Condensed are static files because Google Fonts publishes no variable build of them. Browsers download only the subset and weight a page actually draws. Only `courier-prime-latin-400.woff2` is preloaded (index.next.html), because the receipt is on the first screen.

The upstream license file for each family, with its exact copyright line, is in `fonts/licenses/`. The license text is identical for all of them and is reproduced here.

## SIL Open Font License, Version 1.1

```
-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```
