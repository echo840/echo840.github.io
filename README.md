# Zhang Li

[Academic homepage](https://echo840.github.io/) · [中文主页](https://echo840.github.io/?lang=zh) · [Google Scholar](https://scholar.google.com/citations?user=8TGkMdgAAAAJ&hl=en)

A static academic homepage published from the root of `main` on GitHub Pages. The English page, news archive, research links and BibTeX downloads work without JavaScript.

## Preview locally

Run the following command from the repository root, then open [the local homepage](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Update the site

- Edit the content in [index.html](index.html). Short translations use `data-zh`. Longer passages have an English and a Chinese version.
- Add new announcements to the top of `#news`. Move earlier items into the list under `details.archive` to keep three recent items visible.
- For each selected paper, add an `article` in `#publications` with a unique ID, its illustration in [assets/img](assets/img/) and its BibTeX entry in [assets/bib](assets/bib/).
- The photo is [citations.jpeg](citations.jpeg). The social preview is [preview.jpg](assets/img/preview.jpg).
- [style.css](assets/css/style.css) controls the layout. [site.js](assets/js/site.js) handles language selection, navigation and the citation dialog.

Newsreader and DM Sans are self-hosted under the [SIL Open Font License](assets/fonts/). The archived GitHub star badges are provided by Shields.io.
