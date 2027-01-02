/* The one list of topics, modules and lessons. It feeds the main page and the lesson list on every lesson.
   To add a lesson: add a line here and use an existing lesson page as the template.
   A topic appears on the main page as soon as it is listed, so list it when its first module is ready.
   Lesson: [folder, title, one-line idea]. A lesson's page is lessons/<topic folder>/<folder>/.
   A topic can end with a 'Summary' module whose one page is in the folder summary. It isn't numbered or counted as a lesson. */
const TOPICS=[
  {dir:'basic-ee',name:'Basic EE',text:'Sources, resistors, capacitors and inductors: the ideas every circuit is built from.',modules:[
    ['Electrical quantities',[
      ['charge-current-voltage','Charge, current and voltage','What flows, how fast, and with how much energy'],
      ['power-and-energy','Power and energy','P = VI, and energy is power over time']]],
    ['Components',[
      ['resistors-and-ohms-law',"Resistors and Ohm's law",'V = IR'],
      ['capacitors-and-inductors','Capacitors and inductors',"One's voltage can't jump, the other's current can't"]]],
    ['Circuit laws and analysis',[
      ['kcl-and-kvl','KCL and KVL','Count at a node, walk around a loop'],
      ['series-and-parallel','Series, parallel and dividers','Share the voltage, or share the current'],
      ['nodal-and-mesh-analysis','Nodal and mesh analysis','A recipe that solves any resistor circuit'],
      ['thevenin-and-loading','Thevenin and loading','Any linear source is a voltage source plus a resistor'],
      ['norton-equivalent','Norton equivalent','The same source as a current with a resistor beside it']]],
    ['Step response',[
      ['rc-step-response','RC step response','63% of the way after one τ'],
      ['rl-step-response','RL step response','The same climb, now for current'],
      ['rlc-step-response','RLC step response','Overshoot, ringing and damping']]],
    ['AC circuits',[
      ['dc-and-ac','DC vs. AC','One way, or back and forth'],
      ['ac-plus-dc','AC + DC','A sine wave riding on a steady level'],
      ['impedance','Impedance',"Ohm's law for sine waves"]]],
    ['Frequency response',[
      ['bode-plots','Bode plots','Gain and phase at every frequency'],
      ['low-pass-filter','Low-pass filter','Slow waves pass, fast ones fade'],
      ['high-pass-filter','High-pass filter','Fast waves pass, DC is blocked'],
      ['band-pass-filter','Band-pass filter','Only a band in the middle passes']]],
    ['Summary',[
      ['summary','Summary slides','Key equations and plots, with a PDF']]]]},
  {dir:'analog',name:'Analog Circuits Basics',text:'From one transistor to a simple op-amp.',modules:[
    ['The transistor',[
      ['mosfet','The MOSFET','Gate voltage controls a channel'],
      ['modes-and-iv-curves','Modes and I-V curves','Cutoff, triode, saturation and the square law'],
      ['small-signal','Small signal','gm and ro are local slopes']]],
    ['One-transistor amplifiers',[
      ['common-source','Common source','Voltage gain, inverted'],
      ['common-drain','Common drain','Follows the input, drives loads'],
      ['common-gate','Common gate','Low input resistance, passes current'],
      ['choosing-a-stage','Choosing between the three','Rin, Rout, Gm and gain in one table'],
      ['solving-an-amplifier','Solving an amplifier: DC, then AC','Operating point, gm and ro, then gain']]],
    ['Current sources and loads',[
      ['current-mirrors','Current sources and mirrors','Copy a current'],
      ['active-loads','Active Loads','Four loads for a common source, compared'],
      ['cascode','Cascode','Stack two transistors to hold the current still']]],
    ['Building an op-amp',[
      ['differential-pair','Differential pair','Amplify the difference, reject the common'],
      ['common-mode-gain-and-cmrr','Common-mode gain and CMRR','How well the pair rejects what both inputs share'],
      ['five-transistor-op-amp','A simple op-amp','Pair, mirror and tail: five transistors'],
      ['amplifier-bandwidth','Amplifier bandwidth','Gain trades against speed']]],
    ['Summary',[
      ['summary','Summary slides','Key equations and circuits, with a PDF']]]]},
  {dir:'opamp',name:'OpAmp Design',text:'Use an op-amp as an ideal block, then design a real one from its specs.',modules:[
    ['Using an ideal op-amp',[
      ['ideal-op-amp','The ideal op-amp','Huge gain, two rules'],
      ['inverting-and-non-inverting','Inverting and non-inverting amplifiers','Two resistors set the gain'],
      ['buffer','The buffer','Gain of 1, and no loading'],
      ['adding-and-subtracting','Adding and subtracting','One input at a time, then add'],
      ['integrator-and-differentiator','Integrator and differentiator','Swap a resistor for a capacitor'],
      ['finite-gain-and-loop-gain','Finite gain and loop gain','The gain left over corrects the error']]],
    ['Designing a two-stage op-amp',[
      ['op-amp-specs','From ideal to real: the specs','Seven numbers that describe a real op-amp'],
      ['two-stage-op-amp','The two-stage op-amp','Two gains multiply, one current must match'],
      ['phase-margin','Why it rings: phase margin','Feedback that comes back too late'],
      ['miller-compensation','Miller compensation','One capacitor pushes the poles apart'],
      ['nulling-resistor','The zero and the nulling resistor','Close the shortcut through the capacitor'],
      ['slew-rate-and-swing','Slew rate, input range and swing','Limits of current and voltage'],
      ['design-a-two-stage-op-amp','Design it step by step','From a spec sheet to every W/L']]],
    ['Finding offset, CMRR and PSRR',[
      ['offset-voltage','Offset voltage','A small input error, and how to read it'],
      ['finding-cmrr','Finding the CMRR','One test circuit, and the equation behind it'],
      ['finding-psrr','Finding the PSRR','How much supply noise gets through']]],
    ['Summary',[
      ['summary','Summary slides','Key equations and circuits, with a PDF']]]]},
  {dir:'pll',name:'PLL Design',text:'Turn a slow, clean clock into a fast one: the whole loop first, then every block.',modules:[
    ['What a PLL is for',[
      ['pll-applications','PLL applications','Multiply, align, recover and clean a clock'],
      ['what-a-pll-does','What a PLL is','A feedback loop on the phase of a clock']]],
    ['Type I PLL: phase locking',[
      ['phase-locking','Phase locking','Equal frequencies, and a lasting phase error'],
      ['frequency-step','Response to a frequency step','Two conditions for lock, not one'],
      ['phase-domain-model','The phase-domain model','The loop as gains, with its damping'],
      ['type-i-drawbacks','Drawbacks of the Type I PLL','Ripple, static phase error, small range']]],
    ['Type II PLL: phase and frequency locking',[
      ['pfd-and-charge-pump','PFD and charge pump','Lock from any starting frequency'],
      ['loop-filter-c1','Loop filter: C1 alone','Two integrators ring forever'],
      ['loop-filter-r1','Loop filter: add R1','One resistor stops the ringing'],
      ['loop-filter-c2','Loop filter: add C2','Less ripple, for some phase margin'],
      ['add-the-divider','Add the divider','N multiplies the clock and divides the gain'],
      ['open-loop-phase-margin','Open loop: phase margin','Put the unity-gain frequency between zero and pole'],
      ['closed-loop-bandwidth','Closed loop: bandwidth and peaking','What gets through, and what is corrected'],
      ['design-the-loop','Design your 1.9 GHz loop','From a short table to every loop value']]],
    ['Phase detector',[
      ['xor-detector','The XOR detector','One gate, and why it is not enough'],
      ['phase-frequency-detector','The phase-frequency detector','Which clock is early, and by how much'],
      ['dead-zone','Reset delay: dead zone and top speed','Not too short, and not too long']]],
    ['Charge pump',[
      ['charge-pump','The simple charge pump','Pulse width becomes a step of voltage'],
      ['mismatch-and-leakage','Mismatch and leakage','Static phase error, spurs and matched currents'],
      ['charge-pump-switches','What the switches do to V<sub>ctl</sub>','Three small kicks and two fixes'],
      ['better-charge-pump','The bootstrapped charge pump','One op-amp removes the kick']]],
    ['Loop filter',[
      ['what-r-c1-c2-do','What R1, C1 and C2 do','Remember, react, smooth']]],
    ['Voltage-controlled oscillator',[
      ['ring-oscillator','The ring oscillator','An edge that chases itself'],
      ['tuning-and-kvco','Tuning and VCO gain','A voltage sets the speed'],
      ['lc-oscillator','The LC oscillator','A coil, a capacitor and a push']]],
    ['Level shifter',[
      ['level-shifter','From small swing to full swing','From small swing to both supplies']]],
    ['Feedback divider',[
      ['integer-divider','The integer divider','Count N edges, and never miss one'],
      ['fractional-n','Fractional-N','Between two integers, on average']]],
    ['The complete PLL',[
      ['jitter-and-phase-noise','Jitter and phase noise','One error, seen in time and in frequency'],
      ['which-noise-gets-through','Which noise gets through','One bandwidth gives the lowest jitter'],
      ['design-a-pll','Design a PLL step by step','From a spec sheet to all six values']]],
    ['Summary',[
      ['summary','Summary slides','Key equations and circuits, with a PDF']]]]},
  {dir:'digital',name:'Digital Circuits Basics',text:'Transistors as switches: from logic gates to clocked circuits that remember and count.',modules:[
    ['Logic',[
      ['logic-gates','Bits and logic gates','Every input has one answer: the truth table'],
      ['combinational-logic','Combinational logic','Gates that choose and add'],
      ['transistor-analog-vs-digital','The transistor: analog vs. digital','Current source, or switch']]],
    ['CMOS gates',[
      ['cmos-inverter','The CMOS inverter','One transistor pulls up, the other pulls down'],
      ['nand-and-nor','NAND and NOR','Series and parallel switches make the logic'],
      ['transmission-gates','Transmission gates','Two transistors make one good switch'],
      ['gate-delay','Delay','On-resistance times load capacitance'],
      ['power','Power','Every charge of a capacitor costs energy']]],
    ['Clocked circuits',[
      ['latches-and-flip-flops','Latches and flip-flops','Follow while the clock is high, or sample at the edge'],
      ['setup-and-hold','Setup and hold','Data must be still around the clock edge'],
      ['counters','Counters','Synchronous and asynchronous: one shared clock, or a ripple'],
      ['state-machines','State machines','Stored state plus logic: Moore and Mealy']]],
    ['Summary',[
      ['summary','Summary slides','Key equations and circuits, with a PDF']]]]},
  {dir:'transmission-lines',name:'Transmission Lines',text:'What happens when a wire is so long, or an edge so fast, that signals travel as waves.',modules:[
    ['Waves on a wire',[
      ['when-is-a-wire-a-line','When is a wire a transmission line?','When its delay is comparable to the edge'],
      ['characteristic-impedance','Characteristic impedance','What the source sees first']]],
    ['Reflections',[
      ['reflection-coefficient','Reflection coefficient','How much comes back, and with what sign'],
      ['bounce-diagram','The bounce diagram','Follow every trip and add them up'],
      ['termination','Termination','Match an end to stop the bouncing']]],
    ['Real lines',[
      ['line-loss','Loss','High frequencies fade most'],
      ['s-parameters','S-parameters','What comes back, and what gets through']]],
    ['Summary',[
      ['summary','Summary slides','Key equations and plots, with a PDF']]]]},
  {dir:'serdes',name:'Wireline (SerDes) Systems',text:'Send fast bits down a lossy wire and get them back.',modules:[
    ['The link and its problems',[
      ['the-whole-link','The whole link','From serializer to deserializer'],
      ['eye-diagram','Bits and the eye diagram','Overlay every bit; look for the opening'],
      ['lossy-channel','The lossy channel','High frequencies fade most'],
      ['isi-and-pulse-response','ISI and pulse response','One bit smears into its neighbors']]],
    ['Equalizers and clock recovery',[
      ['tx-ffe','Tx FFE','Pre-shape the bits before sending'],
      ['rx-ctle','Rx CTLE','Boost high frequencies, noise included'],
      ['rx-dfe','Rx DFE','Subtract the tails of bits already decided'],
      ['clock-recovery','Clock recovery','Sample at the center of the eye'],
      ['open-the-eye','Open the eye','Tune FFE, CTLE and DFE together']]]]}
];
{
const root=new URL('../',document.currentScript.src).href, $=id=>document.getElementById(id), html=document.documentElement;
/* Progress lives only in this browser: done[lesson]=1, last[topic]=lesson, shut=1 while the list is hidden. */
const KEY='analog-design-made-easy';
const read=()=>{let p={};try{p=JSON.parse(localStorage.getItem(KEY))||{}}catch{}p={shut:p.shut,done:p.done||{},last:p.last||{}};
  if(p.done['serdes/termination']){p.done['transmission-lines/termination']=1;delete p.done['serdes/termination']}   // this lesson changed topic
  return p};
const change=f=>{const p=read();f(p);try{localStorage.setItem(KEY,JSON.stringify(p))}catch{}return p};
const lessons=t=>t.modules.flatMap(([,l])=>l.map(([d,title,idea])=>({id:t.dir+'/'+d,title,idea})));
const extra=id=>id.endsWith('/summary');
const url=id=>root+'lessons/'+id+'/';

function home(){
  const p=read();
  $('topics').innerHTML=TOPICS.map(t=>{
    const all=lessons(t),count=all.filter(l=>!extra(l.id)),n=count.filter(l=>p.done[l.id]).length,at=all.find(l=>l.id===p.last[t.dir])||all[0];
    return `<a href="${url(at.id)}"><img class="lt" src="${root}assets/topics/${t.dir}-light.jpg" alt=""><img class="dk" src="${root}assets/topics/${t.dir}-dark.jpg" alt=""><div><h2>${t.name}</h2><p>${t.text}</p><span>${n?`${n} of ${count.length} lessons done`:`${count.length} lessons`}</span></div></a>`}).join('');
}

function lesson(topic,id){
  const all=lessons(topic),k=all.findIndex(l=>l.id===id),next=all[k+1],prev=all[k-1],narrow=matchMedia('(max-width:820px)');
  let p=change(p=>p.last[topic.dir]=id);
  html.classList.toggle('c-shut',!!p.shut);
  $('c-bar').innerHTML=`<a id="c-home" href="${root}">All topics</a><button class="c-b" id="c-menu" aria-controls="c-side">Lessons</button><span id="c-pos">${extra(id)?'Summary':`${k+1} of ${all.filter(l=>!extra(l.id)).length}`}</span>`+
    (prev?`<a class="c-b" href="${url(prev.id)}">Previous</a>`:'<span class="c-b c-off" aria-hidden="true">Previous</span>')+`<a class="c-b" id="c-next" href="${next?url(next.id):root}">${next?'Next':'Finish'}</a>`;
  $('c-side').innerHTML=`<a id="c-up" href="${root}">All topics</a><div class="c-hd"><h2>${topic.name}</h2><button class="c-x" aria-label="Hide the lesson list">×</button></div>`+
    topic.modules.map(([name,l],m)=>`<details${l.some(x=>topic.dir+'/'+x[0]===id)?' open':''}><summary><span>${extra(topic.dir+'/'+l[0][0])?'After all modules':`Module ${m+1}`}</span><b>${name}</b></summary><ol>${l.map(([d,title,idea])=>{const i=topic.dir+'/'+d;
      return `<li${i===id?' class="c-on"':''}><button class="c-tick" data-id="${i}" aria-label="Finished: ${title}"></button><a href="${url(i)}"${i===id?' aria-current="page"':''}>${title}<small>${idea}</small></a></li>`}).join('')}</ol></details>`).join('');
  const ticks=()=>{p=read();document.querySelectorAll('.c-tick').forEach(b=>b.setAttribute('aria-pressed',!!p.done[b.dataset.id]))};
  const shown=()=>narrow.matches?html.classList.contains('c-open'):!html.classList.contains('c-shut');
  const label=()=>$('c-menu').setAttribute('aria-expanded',shown());
  /* on a wide screen the choice is remembered; on a phone the list opens over the lesson */
  const show=v=>{if(narrow.matches)html.classList.toggle('c-open',v);else{html.classList.toggle('c-shut',!v);change(p=>p.shut=v?0:1)}label();if(!v)$('c-menu').focus({preventScroll:true})};
  $('c-menu').onclick=()=>show(!shown());
  $('c-side').onclick=e=>{const b=e.target.closest('.c-tick');
    if(b){change(p=>{if(p.done[b.dataset.id])delete p.done[b.dataset.id];else p.done[b.dataset.id]=1});ticks()}
    else if(e.target.closest('.c-x')||narrow.matches&&e.target.closest('[aria-current]')){e.preventDefault();show(false)}};
  addEventListener('keydown',e=>{if(e.key==='Escape'&&html.classList.contains('c-open'))show(false)});
  narrow.addEventListener('change',()=>{html.classList.remove('c-open');label()});
  /* moving on to the next lesson, from the bar or from the end of the page, ticks this one */
  document.addEventListener('click',e=>{if(e.target.closest('#c-next,[data-next]'))change(p=>p.done[id]=1)});
  addEventListener('pageshow',ticks);addEventListener('storage',ticks);
  ticks();label();
  const on=$('c-side').querySelector('.c-on');if(on&&on.offsetTop+on.offsetHeight>$('c-side').clientHeight)$('c-side').scrollTop=on.offsetTop-120;
}

if($('topics')){home();addEventListener('pageshow',home)}
else{const id=decodeURI(location.pathname).split('/lessons/').pop().split('/').slice(0,2).join('/'),t=TOPICS.find(t=>lessons(t).some(l=>l.id===id));if(t)lesson(t,id)}
}
