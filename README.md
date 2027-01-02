# Analog Design Made Easy

**Website: [https://muhammadaldacher.github.io/web-analog-design-made-easy/](https://muhammadaldacher.github.io/web-analog-design-made-easy/)**

Short interactive lessons for EE undergraduates and new grads. Each lesson covers one idea on a circuit you can play with.

**Topics ready now:**

- Basic EE: 19 lessons and a [summary PDF](lessons/basic-ee/summary/basic-ee-summary.pdf)
- Analog Circuits Basics: 15 lessons and a [summary PDF](lessons/analog/summary/analog-circuits-summary.pdf)
- OpAmp Design: 16 lessons and a [summary PDF](lessons/opamp/summary/opamp-design-summary.pdf)
- PLL Design: 31 lessons and a [summary PDF](lessons/pll/summary/pll-design-summary.pdf)
- Digital Circuits Basics: 12 lessons and a [summary PDF](lessons/digital/summary/digital-circuits-summary.pdf)
- Transmission Lines: 7 lessons and a [summary PDF](lessons/transmission-lines/summary/transmission-lines-summary.pdf)
- Wireline (SerDes) Systems: 9 lessons

See the [course plan](docs/course-plan.md) for the full lesson list.

## Run it

It's a static site with no build step. Open `index.html` in a browser, or serve the folder:

    python3 -m http.server

Pages load Three.js and fonts from public CDNs, so you need to be online.

## Layout

- `index.html`: main page with one card per topic
- `assets/course.js`: the list of topics, modules and lessons, which feeds the main page and the lesson list on every lesson
- `assets/course.css`: the top bar and lesson list around each lesson
- `assets/topics/`: a light and a dark picture for each topic card
- `lessons/<topic>/<lesson>/index.html`: one page per lesson
- `docs/course-plan.md`: lesson list and format

A lesson lays itself out by the width of its own column, so use `@container` and `cqi` in lesson pages instead of `@media (max-width)` and `vw`.

Finished lessons are remembered only in the reader's own browser.
