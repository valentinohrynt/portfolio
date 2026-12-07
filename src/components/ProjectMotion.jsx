import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

export const sceneKinds = {
  "ManusiaIn": "signal",
  "Invte": "invite",
  "Kudos": "gift",
  "StockHub": "inventory",
  "AgroSewa": "field",
  "MentalQ": "mind"
};

function Scene({ kind }) {
  switch (kind) {
    case 'signal':
      return <g>
        <rect className="scene-panel" x="45" y="37" width="118" height="111" rx="12" />
        <g className="scene-origin">
          {[0,1,2,3,4].map(i => <rect key={i} className="scene-line" x="61" y={57+i*15} width={[70,84,49,77,62][i]} height="5" rx="2.5" style={{'--step':i}} />)}
        </g>
        <path className="scene-trace" d="M163 93 H191 L206 77 H233 M191 93 L206 109 H233" />
        <circle className="scene-core" cx="190" cy="93" r="8" />
        <g className="scene-destination">
          <rect className="scene-panel" x="233" y="43" width="103" height="101" rx="12" />
          {[0,1,2,3].map(i=><rect key={i} className="scene-line scene-output" x="248" y={65+i*17} width={[61,71,55,66][i]} height="6" rx="3" style={{'--step':i}} />)}
          <path className="scene-check" d="M303 126 l6 6 12-13" />
        </g>
      </g>;
    case 'invite':
      return <g>
        <g className="scene-origin">
          <rect className="scene-panel" x="96" y="68" width="168" height="99" rx="13" />
          <path className="scene-stroke" d="M96 80 L180 130 L264 80 M96 156 L144 109 M264 156 L216 109" />
        </g>
        <g className="scene-letter">
          <rect className="scene-panel scene-paper" x="123" y="20" width="114" height="108" rx="9" />
          <path className="scene-stroke" d="M140 42 H220 M149 92 H211" />
          <path className="scene-accent" d="M180 47 C160 28 150 55 180 77 C210 55 200 28 180 47 Z" />
          <path className="scene-check" d="M171 108 l6 6 12-13" />
        </g>
        <g className="scene-spark"><path d="M73 51 h16 M81 43 v16 M280 37 h18 M289 28 v18 M288 130 h12 M294 124 v12" /></g>
      </g>;
    case 'gift':
      return <g>
        <g className="scene-gift-base">
          <rect className="scene-panel scene-paper" x="120" y="91" width="120" height="69" rx="8" />
          <rect className="scene-accent" x="173" y="91" width="14" height="69" />
          <path className="scene-stroke" d="M122 116 H238" />
        </g>
        <g className="scene-gift-lid">
          <rect className="scene-panel" x="108" y="72" width="144" height="25" rx="6" />
          <rect className="scene-accent" x="173" y="72" width="14" height="25" />
          <path className="scene-stroke" d="M180 73 C131 74 140 27 180 73 C220 27 229 74 180 73" />
        </g>
        <g className="scene-confetti">
          {[[79,49],[103,23],[257,34],[282,67],[72,105],[292,113],[221,12],[144,12]].map(([x,y],i)=><rect key={i} className="scene-particle" x={x} y={y} width="7" height="7" rx="1" style={{'--step':i}} />)}
          <path className="scene-accent" d="M180 24 l5 12 13 2 -9 9 2 13 -11-6 -11 6 2-13 -9-9 13-2 Z" />
        </g>
      </g>;
    case 'inventory':
      return <g>
        <path className="scene-stroke" d="M43 144 H317 M43 103 H317 M43 62 H317 M43 34 V157 M317 34 V157" />
        {[0,1,2,3,4,5].map(i=><g key={i} className="scene-stock" style={{'--step':i}} transform={'translate('+(57+(i%3)*55)+' '+(i<3?108:67)+')'}>
          <rect className="scene-panel scene-paper" width="39" height="31" rx="4" />
          <path className="scene-stroke" d="M0 10 H39 M19 1 V10" />
        </g>)}
        <g className="scene-destination"><rect className="scene-panel" x="229" y="35" width="74" height="94" rx="8" />
          <path className="scene-trace scene-chart" d="M241 105 L253 91 264 96 276 70 291 57" />
          <path className="scene-check" d="M272 111 l6 6 12-13" />
        </g>
      </g>;
    case 'field':
      return <g>
        <g className="scene-field"><path className="scene-stroke" d="M30 159 L128 78 H230 L330 159 M73 159 L150 78 M123 159 L168 78 M183 159 L188 78 M242 159 L208 78 M294 159 L225 78 M55 139 H303 M84 116 H275 M106 97 H254" /></g>
        <g className="scene-tractor">
          <rect className="scene-panel scene-paper" x="112" y="83" width="111" height="28" rx="5" />
          <rect className="scene-panel" x="142" y="53" width="44" height="35" rx="5" />
          <path className="scene-stroke" d="M165 53 V83 M205 83 V64 H214" />
          <circle className="scene-wheel" cx="140" cy="118" r="21" /><circle className="scene-wheel" cx="211" cy="118" r="15" />
          <circle className="scene-core" cx="140" cy="118" r="7" /><circle className="scene-core" cx="211" cy="118" r="5" />
        </g>
        <g className="scene-destination"><path className="scene-panel" d="M266 36 C242 36 233 63 266 88 C299 63 290 36 266 36Z" /><circle className="scene-core" cx="266" cy="55" r="8" /></g>
      </g>;
    case 'mind':
      return <g>
        <circle className="scene-orbit" cx="180" cy="94" r="70" /><circle className="scene-orbit" cx="180" cy="94" r="49" />
        <g className="scene-breath">
          <rect className="scene-panel" x="144" y="15" width="72" height="151" rx="15" />
          <path className="scene-stroke" d="M167 27 H193 M163 153 H197" />
          <circle className="scene-core" cx="180" cy="88" r="22" />
          <path className="scene-stroke" d="M165 88 Q180 108 195 88 M174 80 v2 M186 80 v2" />
        </g>
        <path className="scene-trace" d="M38 94 H81 L94 72 110 119 126 94 H144 M216 94 H236 L250 75 264 113 277 94 H322" />
        <g className="scene-spark"><path d="M71 38 h14 M78 31 v14 M276 140 h14 M283 133 v14" /></g>
      </g>;
    default:
      return <g><rect className="scene-panel" x="110" y="34" width="140" height="120" rx="12" /><circle className="scene-core" cx="180" cy="94" r="28" /></g>;
  }
}

export default function ProjectMotion({ project, index, language }) {
  const [run, setRun] = useState(0);
  const root = useRef(null);
  const id = language === 'id';
  const kind = sceneKinds[project.title] || 'abstract';
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setRun(v => v || 1); observer.disconnect(); }
    }, { threshold: .45 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  const replay = () => setRun(v => v+1);
  return <div ref={root} className={'project-motion project-motion--'+kind} onPointerEnter={e => {if (e.pointerType === 'mouse' && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) replay();}}>
    <span className="motion-index" aria-hidden="true">{String(index+1).padStart(2,'0')} / 06</span>
    <div className="motion-scene-grid" aria-hidden="true" />
    <div className="motion-scene-glow" aria-hidden="true" />
    <svg key={run} className={'project-scene'+(run?' scene-running':'')} viewBox="0 0 360 180" aria-hidden="true" focusable="false">
      <Scene kind={kind} />
    </svg>
    <div className="motion-scene-footer">
      <span>{id ? 'Ilustrasi konsep' : 'Concept illustration'}</span>
      <button type="button" onClick={replay} className="motion-replay" aria-label={(id?'Putar animasi ':'Replay animation for ')+project.title}><Play size={16} />{id?'Putar':'Replay'}</button>
    </div>
  </div>;
}
