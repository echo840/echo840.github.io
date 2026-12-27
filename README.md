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
- Edit education and internships in `#experience` and honors in `#awards`. Both lists are visible directly below the introduction.
- For each selected paper, add an `article` in `#publications` with a unique ID and its BibTeX entry in [assets/bib](assets/bib/).
- The page and its social preview use the same [portrait](citations.jpeg).
- [style.css](assets/css/style.css) controls the layout. [site.js](assets/js/site.js) handles language selection, navigation and the citation dialog.

The page uses system fonts and plain text links.
