# Getting research material online

A short guide for researchers who have a paper, some data or a small tool and want other people to see it.

**Read it at <https://kitmacleod.github.io/getting-research-material-online/>**

## Change a page

Each page is a `.qmd` file. Edit it on GitHub and commit to `main`, and the site updates itself. To preview on your computer, install [Quarto](https://quarto.org/docs/get-started/) and run `quarto preview`.

## Counting visits

`visits.js` counts visits with [GoatCounter](https://www.goatcounter.com). The site's code, `getting-research-material-online`, is set at the top of that file. To stop counting, empty it and remove the note in the footer in `_quarto.yml`. The code is not a secret, but never put the account's password in this repository.

The figures are at [getting-research-material-online.goatcounter.com](https://getting-research-material-online.goatcounter.com), after signing in.

To leave out your own visits, open the site once in each browser you use with `#toggle-goatcounter` at the end of the address.

## Licence

Code and text: [MIT](LICENSE). Fonts have their own licence in `assets/fonts/`.
