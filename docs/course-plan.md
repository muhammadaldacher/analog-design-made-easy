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
7. **Choosing between the three**: Rin, Rout, Gm and gain in one table, simple or accurate ([ready](../lessons/analog/choosing-a-stage/))
8. **Solving an amplifier: DC, then AC**: Operating point, gm and ro, then gain ([ready](../lessons/analog/solving-an-amplifier/))

**Current sources and loads**

9. **Current sources and mirrors**: Copy a current ([ready](../lessons/analog/current-mirrors/))
10. **Active Loads**: Four loads for a common source, compared ([ready](../lessons/analog/active-loads/))
11. **Cascode**: Stack two transistors to hold the current still ([ready](../lessons/analog/cascode/))

**Building an op-amp**

12. **Differential pair**: Amplify the difference, reject the common ([ready](../lessons/analog/differential-pair/))
13. **Common-mode gain and CMRR**: How well the pair rejects what both inputs share ([ready](../lessons/analog/common-mode-gain-and-cmrr/))
14. **A simple op-amp**: Pair, mirror and tail: five transistors ([ready](../lessons/analog/five-transistor-op-amp/))
15. **Amplifier bandwidth**: Gain trades against speed ([ready](../lessons/analog/amplifier-bandwidth/))

After all modules: **Summary slides**, the key equations and circuits as a PDF ([ready](../lessons/analog/summary/))

Feedback, two-stage op-amps and compensation are in OpAmp Design. Noise and mismatch are left out for now.

## OpAmp Design

**Using an ideal op-amp**

1. **The ideal op-amp**: Huge gain, two rules ([ready](../lessons/opamp/ideal-op-amp/))
2. **Inverting and non-inverting amplifiers**: Two resistors set the gain ([ready](../lessons/opamp/inverting-and-non-inverting/))
3. **The buffer**: Gain of 1, and no loading ([ready](../lessons/opamp/buffer/))
4. **Adding and subtracting**: One input at a time, then add ([ready](../lessons/opamp/adding-and-subtracting/))
5. **Integrator and differentiator**: Swap a resistor for a capacitor ([ready](../lessons/opamp/integrator-and-differentiator/))
6. **Finite gain and loop gain**: The gain left over corrects the error ([ready](../lessons/opamp/finite-gain-and-loop-gain/))

**Designing a two-stage op-amp**

7. **From ideal to real: the specs**: Seven numbers that describe a real op-amp ([ready](../lessons/opamp/op-amp-specs/))
8. **The two-stage op-amp**: Two gains multiply, one current must match ([ready](../lessons/opamp/two-stage-op-amp/))
9. **Why it rings: phase margin**: Feedback that comes back too late ([ready](../lessons/opamp/phase-margin/))
10. **Miller compensation**: One capacitor pushes the poles apart ([ready](../lessons/opamp/miller-compensation/))
11. **The zero and the nulling resistor**: Close the shortcut through the capacitor ([ready](../lessons/opamp/nulling-resistor/))
12. **Slew rate, input range and swing**: Limits of current and voltage ([ready](../lessons/opamp/slew-rate-and-swing/))
13. **Design it step by step**: From a spec sheet to every W/L ([ready](../lessons/opamp/design-a-two-stage-op-amp/))

**Finding offset, CMRR and PSRR**

14. **Offset voltage**: A small input error, and how to read it ([ready](../lessons/opamp/offset-voltage/))
15. **Finding the CMRR**: One test circuit, and the equation behind it ([ready](../lessons/opamp/finding-cmrr/))
16. **Finding the PSRR**: How much supply noise gets through ([ready](../lessons/opamp/finding-psrr/))

After all modules: **Summary slides**, the key equations and circuits as a PDF ([ready](../lessons/opamp/summary/))

## PLL Design

**What a PLL is for**

1. **PLL applications**: Multiply, align, recover and clean a clock ([ready](../lessons/pll/pll-applications/))
2. **What a PLL is**: A feedback loop on the phase of a clock ([ready](../lessons/pll/what-a-pll-does/))

**Type I PLL: phase locking**

3. **Phase locking**: Equal frequencies, and a lasting phase error ([ready](../lessons/pll/phase-locking/))
4. **Response to a frequency step**: Two conditions for lock, not one ([ready](../lessons/pll/frequency-step/))
5. **The phase-domain model**: The loop as gains, with its damping ([ready](../lessons/pll/phase-domain-model/))
6. **Drawbacks of the Type I PLL**: Ripple, static phase error, small range ([ready](../lessons/pll/type-i-drawbacks/))

**Type II PLL: phase and frequency locking**

7. **PFD and charge pump**: Lock from any starting frequency ([ready](../lessons/pll/pfd-and-charge-pump/))
8. **Loop filter: C1 alone**: Two integrators ring forever ([ready](../lessons/pll/loop-filter-c1/))
9. **Loop filter: add R1**: One resistor stops the ringing ([ready](../lessons/pll/loop-filter-r1/))
10. **Loop filter: add C2**: Less ripple, for some phase margin ([ready](../lessons/pll/loop-filter-c2/))
11. **Add the divider**: N multiplies the clock and divides the gain ([ready](../lessons/pll/add-the-divider/))
12. **Open loop: phase margin**: Put the unity-gain frequency between zero and pole ([ready](../lessons/pll/open-loop-phase-margin/))
13. **Closed loop: bandwidth and peaking**: What gets through, and what is corrected ([ready](../lessons/pll/closed-loop-bandwidth/))
14. **Design your 1.9 GHz loop**: From a short table to every loop value ([ready](../lessons/pll/design-the-loop/))

**Phase detector**

15. **The XOR detector**: One gate, and why it is not enough ([ready](../lessons/pll/xor-detector/))
16. **The phase-frequency detector**: Which clock is early, and by how much ([ready](../lessons/pll/phase-frequency-detector/))
17. **Reset delay: dead zone and top speed**: Not too short, and not too long ([ready](../lessons/pll/dead-zone/))

**Charge pump**

18. **The simple charge pump**: Pulse width becomes a step of voltage ([ready](../lessons/pll/charge-pump/))
19. **Mismatch and leakage**: Static phase error, spurs and matched currents ([ready](../lessons/pll/mismatch-and-leakage/))
20. **What the switches do to V_ctl**: Three small kicks and two fixes ([ready](../lessons/pll/charge-pump-switches/))
21. **The bootstrapped charge pump**: One op-amp removes the kick ([ready](../lessons/pll/better-charge-pump/))

**Loop filter**

22. **What R1, C1 and C2 do**: Remember, react, smooth ([ready](../lessons/pll/what-r-c1-c2-do/))

**Voltage-controlled oscillator**

23. **The ring oscillator**: An edge that chases itself ([ready](../lessons/pll/ring-oscillator/))
24. **Tuning and VCO gain**: A voltage sets the speed ([ready](../lessons/pll/tuning-and-kvco/))
25. **The LC oscillator**: A coil, a capacitor and a push ([ready](../lessons/pll/lc-oscillator/))

**Level shifter**

26. **From small swing to full swing**: From small swing to both supplies ([ready](../lessons/pll/level-shifter/))

**Feedback divider**

27. **The integer divider**: Count N edges, and never miss one ([ready](../lessons/pll/integer-divider/))
28. **Fractional-N**: Between two integers, on average ([ready](../lessons/pll/fractional-n/))

**The complete PLL**

29. **Jitter and phase noise**: One error, seen in time and in frequency ([ready](../lessons/pll/jitter-and-phase-noise/))
30. **Which noise gets through**: One bandwidth gives the lowest jitter ([ready](../lessons/pll/which-noise-gets-through/))
31. **Design a PLL step by step**: From a spec sheet to all six values ([ready](../lessons/pll/design-a-pll/))

After all modules: **Summary slides**, the key equations and circuits as a PDF ([ready](../lessons/pll/summary/))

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
