# A Little Corner of Our 18 Months

A private, eight-page friendship site from Aryan to Bauni. Plain HTML, CSS and vanilla JavaScript. No frameworks, no tracking, no external requests.

## Pages
1. index.html: The Flower Garden (about 100 SVG flowers, drifting petals, folded note)
2. page-02.html: Live day counter from 26 June 2025, 6:49 PM IST, plus The Little Shore
3. page-03.html: Somewhere, between 6:49 and forever (December letter)
4. page-04.html: Ten Nicknames, Ten Little Worlds (tap a card to open it)
5. page-05.html: A Little Sindhi, Just for You (Roman Sindhi note, English translation, hidden flower)
6. page-06.html: The Irreplaceable Human Department (humorous case file)
7. page-07.html: The Letter I Never Want You to Miss (rope untie, nine chapters, poem, closing)
8. page-08.html: Eighteen Little Letters for You (envelope archive, random letter, browse)

## Preview locally
Double-click index.html, or from this folder run one of:

    python3 -m http.server 8000

then open http://localhost:8000 in a browser. To view on a phone on the same Wi-Fi, open http://<your-computer-ip>:8000 on the phone. Service workers are not used, so no HTTPS is needed.

## The beach sound
No recording is bundled. The shore sound is generated live with the Web Audio API (filtered brown noise with a slow swell), so it is continuous, needs no download and has no licensing issues. It starts only when someone presses Play, and it never autoplays.

To use a real recording instead:
1. Get a beach-wave recording whose licence allows reuse, for example a CC0 file from freesound.org (check the licence on the page) or a recording you made yourself.
2. Save it as assets/audio/waves.ogg (or .mp3) inside this folder.
3. Replace the generator in js/shore.js with an <audio loop> element pointed at that file, keeping the same Play, Mute and Volume controls.
4. Record the source and licence in a file called CREDITS.md.

## Things to check before you give it to Bauni
- Sindhi: the note on page-05 is written in simple Roman Sindhi and the translation matches it. Please have a native Sindhi speaker read it before you share it.
- Letter lengths: the archive letters on page-08 are shorter than the 250–400 words in the brief. They are complete and personal, but can be expanded in js/letters.js.
- Browser testing: the code was syntax-checked with Node and the links between pages were checked. It has not been run in a live browser on phones, so please open it on your phone once before you share it.
- Privacy: nothing is uploaded or published. Keep the folder private.

## Files
- css/style.css: shared styles, reveal animations, reduced-motion support
- js/main.js: navigation menu, scroll reveals, parallax, soft page transitions
- js/garden.js: the flower garden and folded note
- js/shore.js: counter, sit/wave/flower/stay interactions, wave audio
- js/letter.js: long-letter reader and rope untie
- js/letters.js: the eighteen archive letters
- js/envelopes.js: envelope grid and letter dialog
