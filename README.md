# Style Cabinet

This is my personal reference library of design styles: README layouts, UI aesthetics and GitHub profiles. Designers call this kind of collection a swipe file. When I have a look in mind but don't know its name, I find something close to it here and point my coding agent at it.

Open the gallery: https://stavarengo.github.io/style-cabinet/

[![The Style Cabinet gallery, showing the category tabs and the first README style cards](site/social.png)](https://stavarengo.github.io/style-cabinet/)

## How I use it

Coding agents usually know the names of design styles, so most of the time I just say the name. When I don't know it, or the agent keeps getting it wrong, I search the gallery for the closest style, open it and copy its link. Then I tell the agent something like this:

> Redo the settings page in more or less this style: https://stavarengo.github.io/style-cabinet/#ui/museumcore

## What's in it

About 280 styles in three categories: README layouts, UI aesthetics and GitHub profiles.

Every style has a drawing made for this site. Many also have a real image that links to where it comes from: a screenshot or reproduction of the style in use, or a render of a sample README made for the site. Most README layouts and GitHub profiles have one. Most UI aesthetics show only the drawing.

The Real and Drawn buttons at the top of the gallery switch the cards between the two. A style without a real image shows its drawing in both modes. Opening a style shows every image it has.

## Plain-text list

The gallery builds its list of styles with JavaScript, so a tool that reads the page without running scripts doesn't see them. [STYLES.md](STYLES.md) has every style as plain Markdown: its name, a short description where it has one, and links to its entry and images. When an agent can't read the gallery, I give it the line from that file instead.

## Run it locally

There is no build step. Clone the repository and open `site/index.html` in a browser.

## Add a style

1. Pick an `<id>` for the style, such as `paper-cutout`: lowercase letters and digits, with single hyphens between words, and not already used in its category. Put the drawing at `site/images/<category>/drawn/<id>.svg`, where `<category>` is `readme`, `ui` or `profiles`.
2. Add an entry to the `items` list in `site/data.js`. The easiest way is to copy an entry from the same group. Keep `category` and `group` as they are. Give it the new `id` and `name`, point `drawn` at the drawing, delete `real`, and rewrite every other field so that nothing describes the style you copied. A README layout also has a `kind`, which is `Visual`, `Structure` or `Profile` and decides the filter it appears under.
3. Run `node scripts/styles.mjs` to update `STYLES.md` and `CREDITS.md`, then `node scripts/check.mjs`. The check fails when `site/data.js` and the files in `site/` don't match, or when either of those two files is out of date.

## Licence and credits

Everything I made for this site is under the [MIT License](LICENSE): the code, the drawings, the sample READMEs in `site/examples/` with their artwork, and the renders of those READMEs.

The other real images show other people's work: screenshots of public pages, and images that are in the public domain or under a licence that allows this use. A few sample READMEs also include someone else's photo, badge or banner. I show all of these as references, each with a link to its source. The MIT License doesn't cover them. Each keeps its own rights and terms. [CREDITS.md](CREDITS.md) lists every real image with its source. Where a licence applies to someone else's work in an image, it also names the author and the licence. If one of them is yours and you want it removed or credited differently, [open an issue](https://github.com/stavarengo/style-cabinet/issues).
