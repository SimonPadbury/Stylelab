# Stylelab

Version: 1-alpha-3

CSS filsize: 50 kb minified (11.7 kb gzipped)

Docs and demos at [https://simonpadbury.github.io/Stylelab/](https://simonpadbury.github.io/Stylelab/)

## Notes

Stylelab has more than 100 custom properties (tokens), a CSS reset and classless HTML styling, 1D flexbox and 2D grid layouts, decoration (margin, padding, border, border-radius, box shadow, and colors for border, text and background), plus image handling, overlays (filters, glass, and black tinted gradients), and several common simple CSS components (e.g. `.card`, `.cluster`, `.pile`, `.details`, `.dialog`, and `.popover`). Colors are set using OKLCH and a tone scale, that combines both lightness and chroma. Nothing in Stylelab requires JavaScript to power it.

Stylelab aims at being “most things most web designers want” in a modern CSS library, while being small enough to be included whole in a project. Stylelab (the single file `stylelab.min.css` itself) is written entirely in modern CSS and requires no Sass preprocessing, no build, and no purge step. It can be used as-is — just drop it into your project and link it in your HTML head. Stylelab is suited for both static sites and website content management systems. The documentation is understandable for content creators to design e.g. landing pages directly within their CMS editor (if it has “advanced” access to their article HTML so that they can assign CSS classes).

Stylelab uses container queries throughout for layouts, some larger spacing utilities, and responsive enlarged text wrappers (`.reader`, `.display`, and `.promo`). The HTML body tag sets `container-type: inline-size` — and the optional `.container` class can set a component-specific container context. (For the traditional “container” styling that sets a max-width and uses margin-inline auto centering, you want Stylelab’s `.wrap` class.)

Three `@container` thresholds (breakpoints):

* `sm`: 28rem (i.e. 448px at default text size 16px)
* `md`: 45rem (720px)
* `lg`: 64rem (1024px)

Download minified CSS only: [https://simonpadbury.github.io/Stylelab/css/stylelab.min.css](https://simonpadbury.github.io/Stylelab/css/stylelab.min.css)

Install via Git: [https://github.com/SimonPadbury/Stylelab.git](https://github.com/SimonPadbury/Stylelab.git)
