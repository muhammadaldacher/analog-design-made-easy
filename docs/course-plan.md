# Course plan

For EE undergraduates and new grads. Each lesson covers one basic concept with one or a few key equations, and avoids complex topologies.

## Basic EE

1. **Voltage, current, resistance**: V = IR ([ready](../lessons/basic-ee/voltage-current-resistance/))
2. **Series and parallel**: Share the voltage, or share the current ([ready](../lessons/basic-ee/series-and-parallel/))
3. **KCL and KVL**: Count at a node, walk around a loop ([ready](../lessons/basic-ee/kcl-and-kvl/))
4. **Thevenin and loading**: Any linear source is a voltage source plus a resistor ([ready](../lessons/basic-ee/thevenin-and-loading/))
5. **Norton equivalent**: The same source as a current with a resistor beside it ([ready](../lessons/basic-ee/norton-equivalent/))
6. **Capacitors and inductors**: One's voltage can't jump, the other's current can't ([ready](../lessons/basic-ee/capacitors-and-inductors/))
7. **RC step response**: 63% of the way after one τ ([ready](../lessons/basic-ee/rc-step-response/))
8. **RL step response**: The same climb, now for current ([ready](../lessons/basic-ee/rl-step-response/))
9. **RLC step response**: Overshoot, ringing and damping ([ready](../lessons/basic-ee/rlc-step-response/))
10. **Frequency response**: The same RC, seen as a filter ([ready](../lessons/basic-ee/frequency-response/))

## Analog Circuits Basics

1. **The MOSFET**: Gate voltage controls a channel ([ready](../lessons/analog/mosfet/))
2. **Modes and I-V curves**: Cutoff, triode, saturation and the square law ([ready](../lessons/analog/modes-and-iv-curves/))
3. **Small signal**: gm and ro are local slopes ([ready](../lessons/analog/small-signal/))
4. **Common source**: Voltage gain, inverted ([ready](../lessons/analog/common-source/))
5. **Common drain**: Follows the input, drives loads ([ready](../lessons/analog/common-drain/))
6. **Common gate**: Low input resistance, passes current ([ready](../lessons/analog/common-gate/))
7. **Choosing between the three**: Gain, Rin and Rout side by side ([ready](../lessons/analog/choosing-a-stage/))
8. **Current sources and mirrors**: Copy a current ([ready](../lessons/analog/current-mirrors/))
9. **Differential pair**: Amplify the difference, reject the common ([ready](../lessons/analog/differential-pair/))
10. **Amplifier bandwidth**: Gain trades against speed ([ready](../lessons/analog/amplifier-bandwidth/))
11. **Op-amp and feedback**: High gain plus feedback makes precise gain ([ready](../lessons/analog/op-amp-and-feedback/))

## Wireline (SerDes) Systems

1. **The whole link**: From serializer to deserializer ([ready](../lessons/serdes/the-whole-link/))
2. **Bits and the eye diagram**: Overlay every bit; look for the opening ([ready](../lessons/serdes/eye-diagram/))
3. **The lossy channel**: High frequencies fade most ([ready](../lessons/serdes/lossy-channel/))
4. **ISI and pulse response**: One bit smears into its neighbors ([ready](../lessons/serdes/isi-and-pulse-response/))
5. **Termination**: A mismatch reflects ([ready](../lessons/serdes/termination/))
6. **Tx FFE**: Pre-shape the bits before sending ([ready](../lessons/serdes/tx-ffe/))
7. **Rx CTLE**: Boost high frequencies, noise included ([ready](../lessons/serdes/rx-ctle/))
8. **Rx DFE**: Subtract the tails of bits already decided ([ready](../lessons/serdes/rx-dfe/))
9. **Clock recovery**: Sample at the center of the eye ([ready](../lessons/serdes/clock-recovery/))
10. **Open the eye**: Tune FFE, CTLE and DFE together ([ready](../lessons/serdes/open-the-eye/))

## Lesson format

Lessons are grouped into topics and modules in `assets/course.js`. Every lesson follows the same steps: idea and equation, predict, watch, try, challenge, why, remember.

- Red means voltage. Moving blue dots mean current.
- Circuits open in a flat view. Where a 3D view explains something, a button switches to it, and height there means voltage.
- Derivations sit behind the "Why?" flap.
