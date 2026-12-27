# Course plan

For EE undergraduates and new grads. Each lesson covers one basic concept with one or a few key equations, and avoids complex topologies.

## Basic Electrical Engineering

1. **Voltage, current, resistance**: V = IR
2. **Series**: Same current; voltage divides
3. **Parallel**: Same voltage; current divides
4. **KCL**: Current in equals current out
5. **KVL**: Voltages around a loop sum to zero
6. **Thevenin and loading**: Any linear source is a voltage source plus a resistor
7. **Capacitors**: Voltage can't jump
8. **Inductors**: Current can't jump
9. **RC step response**: 63% of the way after one τ ([ready](../lessons/basic-ee/rc-step-response/))
10. **RL and RLC steps**: L/R, then ringing and damping
11. **Frequency response**: The same RC, seen as a filter

## Basic Analog Design

1. **The MOSFET**: Gate voltage controls a channel ([ready](../lessons/analog/mosfet/))
2. **Modes of operation**: Cutoff, triode, saturation
3. **I-V curves**: The square law, and where you sit on it
4. **Small signal**: gm and ro are local slopes
5. **Common source**: Voltage gain, inverted
6. **Common drain**: Follows the input, drives loads
7. **Common gate**: Low input resistance, passes current
8. **Choosing between the three**: Gain, Rin and Rout side by side
9. **Current sources and mirrors**: Copy a current
10. **Differential pair**: Amplify the difference, reject the common
11. **Amplifier bandwidth**: Gain trades against speed
12. **Op-amp and feedback**: High gain plus feedback makes precise gain

## Basic SerDes and IO

1. **The whole link**: From serializer to deserializer
2. **Bits and the eye diagram**: Overlay every bit; look for the opening
3. **The lossy channel**: High frequencies fade most
4. **ISI and pulse response**: One bit smears into its neighbors
5. **Termination**: A mismatch reflects
6. **Tx FFE**: Pre-shape the bits before sending
7. **Rx CTLE**: Boost high frequencies, noise included
8. **Rx DFE**: Subtract the tails of bits already decided
9. **Clock recovery**: Sample at the center of the eye
10. **Open the eye**: Tune FFE, CTLE and DFE together

## Lesson format

Every lesson follows the same steps: idea and equation, predict, watch, try, challenge, why, remember.

- Height and red mean voltage. Moving blue dots mean current.
- 3D is used only where it explains something; other views are flat plots.
- Derivations sit behind the "Why?" flap.
