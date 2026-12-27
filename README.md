# Analog Design Made Easy

**Website: [https://muhammadaldacher.github.io/analog-design-made-easy/](https://muhammadaldacher.github.io/analog-design-made-easy/)**

Short interactive lessons for EE undergraduates and new grads, covering basic electrical engineering, basic analog design, and basic SerDes/IO.

**Ready now:** [Voltage, current, resistance](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/voltage-current-resistance/), [Series and parallel](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/series-and-parallel/), [KCL and KVL](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/kcl-and-kvl/), [Thevenin and loading](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/thevenin-and-loading/), [Norton equivalent](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/norton-equivalent/), [Capacitors and inductors](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/capacitors-and-inductors/), [RC step response](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/rc-step-response/), [RL and RLC steps](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/rl-and-rlc-steps/), [Frequency response](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/basic-ee/frequency-response/), [The MOSFET](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/mosfet/), [Modes and I-V curves](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/modes-and-iv-curves/), [Small signal](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/small-signal/), [Common source](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/common-source/), [Common drain](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/common-drain/), [Common gate](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/common-gate/), [Choosing between the three](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/choosing-a-stage/), [Current sources and mirrors](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/current-mirrors/), [Differential pair](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/differential-pair/), [Amplifier bandwidth](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/amplifier-bandwidth/), [Op-amp and feedback](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/analog/op-amp-and-feedback/), [The whole link](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/the-whole-link/), [Bits and the eye diagram](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/eye-diagram/), [The lossy channel](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/lossy-channel/), [ISI and pulse response](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/isi-and-pulse-response/), [Termination](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/termination/), [Tx FFE](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/tx-ffe/), [Rx CTLE](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/rx-ctle/), [Rx DFE](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/rx-dfe/), [Clock recovery](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/clock-recovery/) and [Open the eye](https://muhammadaldacher.github.io/analog-design-made-easy/lessons/serdes/open-the-eye/). See the [course plan](docs/course-plan.md) for the full list.

## Run it

It's a static site with no build step. Open `index.html` in a browser, or serve the folder:

    python3 -m http.server

Pages load Three.js and fonts from public CDNs, so you need to be online.

## Layout

- `index.html`: home page with the three courses
- `lessons/<course>/<lesson>/index.html`: one self-contained page per lesson
- `docs/course-plan.md`: lesson list and format
