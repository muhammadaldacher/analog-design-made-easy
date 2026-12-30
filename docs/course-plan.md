# Course plan

For EE undergraduates and new grads. Each lesson covers one basic concept with one or a few key equations, and avoids complex topologies.

## Basic EE

**Electrical quantities**

1. **Charge, current and voltage**: What flows, how fast, and with how much energy ([ready](../lessons/basic-ee/charge-current-voltage/))
2. **Power and energy**: P = VI, and energy is power over time ([ready](../lessons/basic-ee/power-and-energy/))

**Components**

3. **Resistors and Ohm's law**: V = IR ([ready](../lessons/basic-ee/resistors-and-ohms-law/))
4. **Capacitors and inductors**: One's voltage can't jump, the other's current can't ([ready](../lessons/basic-ee/capacitors-and-inductors/))

**Circuit laws and analysis**

5. **KCL and KVL**: Count at a node, walk around a loop ([ready](../lessons/basic-ee/kcl-and-kvl/))
6. **Series, parallel and dividers**: Share the voltage, or share the current ([ready](../lessons/basic-ee/series-and-parallel/))
7. **Nodal and mesh analysis**: A recipe that solves any resistor circuit ([ready](../lessons/basic-ee/nodal-and-mesh-analysis/))
8. **Thevenin and loading**: Any linear source is a voltage source plus a resistor ([ready](../lessons/basic-ee/thevenin-and-loading/))
9. **Norton equivalent**: The same source as a current with a resistor beside it ([ready](../lessons/basic-ee/norton-equivalent/))

**Step response**

10. **RC step response**: 63% of the way after one τ ([ready](../lessons/basic-ee/rc-step-response/))
11. **RL step response**: The same climb, now for current ([ready](../lessons/basic-ee/rl-step-response/))
12. **RLC step response**: Overshoot, ringing and damping ([ready](../lessons/basic-ee/rlc-step-response/))

**AC circuits**

13. **DC vs. AC**: One way, or back and forth ([ready](../lessons/basic-ee/dc-and-ac/))
14. **AC + DC**: A sine wave riding on a steady level ([ready](../lessons/basic-ee/ac-plus-dc/))
15. **Impedance**: Ohm's law for sine waves ([ready](../lessons/basic-ee/impedance/))

**Frequency response**

16. **Bode plots**: Gain and phase at every frequency ([ready](../lessons/basic-ee/bode-plots/))
17. **Low-pass filter**: Slow waves pass, fast ones fade ([ready](../lessons/basic-ee/low-pass-filter/))
18. **High-pass filter**: Fast waves pass, DC is blocked ([ready](../lessons/basic-ee/high-pass-filter/))
19. **Band-pass filter**: Only a band in the middle passes ([ready](../lessons/basic-ee/band-pass-filter/))

After all modules: **Summary slides**, the key equations and plots as a PDF ([ready](../lessons/basic-ee/summary/))

## Analog Circuits Basics

**The transistor**

1. **The MOSFET**: Gate voltage controls a channel ([ready](../lessons/analog/mosfet/))
2. **Modes and I-V curves**: Cutoff, triode, saturation and the square law ([ready](../lessons/analog/modes-and-iv-curves/))
3. **Small signal**: gm and ro are local slopes ([ready](../lessons/analog/small-signal/))

**One-transistor amplifiers**

4. **Common source**: Voltage gain, inverted ([ready](../lessons/analog/common-source/))
5. **Common drain**: Follows the input, drives loads ([ready](../lessons/analog/common-drain/))
6. **Common gate**: Low input resistance, passes current ([ready](../lessons/analog/common-gate/))
7. **Choosing between the three**: Gain, Rin and Rout side by side ([ready](../lessons/analog/choosing-a-stage/))
8. **More accurate equations**: Add RS and ro back, and see when they matter ([ready](../lessons/analog/accurate-equations/))

**Current sources and loads**

9. **Current sources and mirrors**: Copy a current ([ready](../lessons/analog/current-mirrors/))
10. **PMOS and active loads**: Four loads for a common source, compared ([ready](../lessons/analog/pmos-and-active-loads/))
11. **Cascode**: Stack two transistors to hold the current still ([ready](../lessons/analog/cascode/))

**Building an op-amp**

12. **Differential pair**: Amplify the difference, reject the common ([ready](../lessons/analog/differential-pair/))
13. **A simple op-amp**: Pair, mirror and tail: five transistors ([ready](../lessons/analog/five-transistor-op-amp/))
14. **Amplifier bandwidth**: Gain trades against speed ([ready](../lessons/analog/amplifier-bandwidth/))
15. **Op-amp and feedback**: High gain plus feedback makes precise gain ([ready](../lessons/analog/op-amp-and-feedback/))

After all modules: **Summary slides**, the key equations and circuits as a PDF ([ready](../lessons/analog/summary/))

Two-stage op-amps, compensation, noise and mismatch are left out for now.

## Digital Circuits Basics

**Logic**

1. **Bits and logic gates**: Every input has one answer: the truth table ([ready](../lessons/digital/logic-gates/))
2. **Combinational logic**: Gates that choose and add ([ready](../lessons/digital/combinational-logic/))
3. **The transistor: analog vs. digital**: Current source, or switch ([ready](../lessons/digital/transistor-analog-vs-digital/))

**CMOS gates**

4. **The CMOS inverter**: One transistor pulls up, the other pulls down ([ready](../lessons/digital/cmos-inverter/))
5. **NAND and NOR**: Series and parallel switches make the logic ([ready](../lessons/digital/nand-and-nor/))
6. **Transmission gates**: Two transistors make one good switch ([ready](../lessons/digital/transmission-gates/))
7. **Delay**: On-resistance times load capacitance ([ready](../lessons/digital/gate-delay/))
8. **Power**: Every charge of a capacitor costs energy ([ready](../lessons/digital/power/))

**Clocked circuits**

9. **Latches and flip-flops**: Follow while the clock is high, or sample at the edge ([ready](../lessons/digital/latches-and-flip-flops/))
10. **Setup and hold**: Data must be still around the clock edge ([ready](../lessons/digital/setup-and-hold/))
11. **Counters**: Synchronous and asynchronous: one shared clock, or a ripple ([ready](../lessons/digital/counters/))
12. **State machines**: Stored state plus logic: Moore and Mealy ([ready](../lessons/digital/state-machines/))

After all modules: **Summary slides**, the key equations and circuits as a PDF ([ready](../lessons/digital/summary/))

Verilog, memories and synchronizers are left out for now.

## Transmission Lines

**Waves on a wire**

1. **When is a wire a transmission line?**: When its delay is comparable to the edge ([ready](../lessons/transmission-lines/when-is-a-wire-a-line/))
2. **Characteristic impedance**: What the source sees first ([ready](../lessons/transmission-lines/characteristic-impedance/))

**Reflections**

3. **Reflection coefficient**: How much comes back, and with what sign ([ready](../lessons/transmission-lines/reflection-coefficient/))
4. **The bounce diagram**: Follow every trip and add them up ([ready](../lessons/transmission-lines/bounce-diagram/))
5. **Termination**: Match an end to stop the bouncing ([ready](../lessons/transmission-lines/termination/))

**Real lines**

6. **Loss**: High frequencies fade most ([ready](../lessons/transmission-lines/line-loss/))
7. **S-parameters**: What comes back, and what gets through ([ready](../lessons/transmission-lines/s-parameters/))

After all modules: **Summary slides**, the key equations and plots as a PDF ([ready](../lessons/transmission-lines/summary/))

Standing waves and the Smith chart are left for RF Systems.

## Wireline (SerDes) Systems

1. **The whole link**: From serializer to deserializer ([ready](../lessons/serdes/the-whole-link/))
2. **Bits and the eye diagram**: Overlay every bit; look for the opening ([ready](../lessons/serdes/eye-diagram/))
3. **The lossy channel**: High frequencies fade most ([ready](../lessons/serdes/lossy-channel/))
4. **ISI and pulse response**: One bit smears into its neighbors ([ready](../lessons/serdes/isi-and-pulse-response/))
5. **Tx FFE**: Pre-shape the bits before sending ([ready](../lessons/serdes/tx-ffe/))
6. **Rx CTLE**: Boost high frequencies, noise included ([ready](../lessons/serdes/rx-ctle/))
7. **Rx DFE**: Subtract the tails of bits already decided ([ready](../lessons/serdes/rx-dfe/))
8. **Clock recovery**: Sample at the center of the eye ([ready](../lessons/serdes/clock-recovery/))
9. **Open the eye**: Tune FFE, CTLE and DFE together ([ready](../lessons/serdes/open-the-eye/))

## Lesson format

Lessons are grouped into topics and modules in `assets/course.js`. Every lesson follows the same steps: idea and equation, predict, watch, try, challenge, why, remember.

- Red means voltage. Moving blue dots mean current.
- Circuits open in a flat view. Where a 3D view explains something, a button switches to it, and height there means voltage.
- Derivations sit behind the "Why?" flap.
