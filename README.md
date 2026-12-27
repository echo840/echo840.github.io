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
- [style.css](assets/css/style.css) controls the layout. [site.js](assets/js/site.js) handles language selection, navigation, figure previews and the citation dialog.

## Publication figures

Each paper links an 800-pixel-wide preview to a lossless WebP in [assets/figures](assets/figures/). Use the figure's original proportions, specify the thumbnail dimensions and provide both `alt` and `data-alt-zh`. The full image loads when the reader opens the figure. Selecting a point zooms in on that part of the image.

| Paper | Figure | Source |
| --- | --- | --- |
| MDPBench | 1, benchmark overview | [arXiv, page 2](https://arxiv.org/pdf/2603.28130v1#page=2) |
| MonkeyOCRv2 | 2, pretraining and transfer | [arXiv, page 4](https://arxiv.org/pdf/2607.11562v2#page=4) |
| MonkeyOCR | 3, parsing pipeline | [arXiv, page 3](https://arxiv.org/pdf/2506.05218v2#page=3) |
| LIRA | 3, model architecture | [ICCV 2025, page 3](https://openaccess.thecvf.com/content/ICCV2025/papers/Li_LIRA_Inferring_Segmentation_in_Large_Multi-modal_Models_with_Local_Interleaved_ICCV_2025_paper.pdf#page=3) |
| Monkey | 2, model architecture | [CVPR 2024, page 2](https://openaccess.thecvf.com/content/CVPR2024/papers/Li_Monkey_Image_Resolution_and_Text_Label_Are_Important_Things_for_CVPR_2024_paper.pdf#page=2) |
