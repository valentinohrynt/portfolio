import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, RotateCw } from 'lucide-react';
import { buildCar, buildFaces, paintCar } from './voxelGeometry';

const faces = buildFaces(buildCar());
const initialAngle = .72;

export default function MotionLab({ language }) {
  const canvasRef = useRef(null);
  const panelRef = useRef(null);
  const angle = useRef(initialAngle);
  const drag = useRef(null);
  const drawRef = useRef(null);
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [supported, setSupported] = useState(true);
  const id = language === 'id';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let ctx;
    try { ctx = canvas.getContext('2d'); } catch (_) { setSupported(false); return undefined; }
    if (!ctx) { setSupported(false); return undefined; }
    ctx.imageSmoothingEnabled = false;
    let visible = true;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let observer;
    const draw = () => paintCar(ctx, faces, angle.current, elapsed);
    drawRef.current = draw;
    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
    function tick(now) {
      frame = 0;
      if (paused || !visible || document.hidden) return;
      if (!last) last = now;
      const delta = now - last;
      if (delta >= 32) {
        if (!drag.current) angle.current = (angle.current + Math.min(delta, 65) * .00030) % (Math.PI * 2);
        elapsed += Math.min(delta, 65);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      stop();
      if (visible && !document.hidden) {
        draw();
        if (!paused) frame = requestAnimationFrame(tick);
      }
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      if (panelRef.current) observer.observe(panelRef.current);
    }
    const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const reduce = (event) => { if (event.matches) setPaused(true); };
    if (media && media.addEventListener) media.addEventListener('change', reduce);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      stop();
      if (observer) observer.disconnect();
      if (media && media.removeEventListener) media.removeEventListener('change', reduce);
      document.removeEventListener('visibilitychange', sync);
      drawRef.current = null;
      drag.current = null;
    };
  }, [paused]);

  const rotate = (amount) => {
    angle.current = (angle.current + amount) % (Math.PI * 2);
    if (drawRef.current) drawRef.current();
  };

  return (
    <section className="motion-lab" aria-labelledby="motion-lab-title">
      <div className="motion-layout">
        <div className="motion-copy">
          <span className="motion-kicker"><span className="status-light" /> {id ? 'Eksperimen kreatif / 01' : 'Creative experiment / 01'}</span>
          <h2 id="motion-lab-title">{id ? 'Dibangun dari' : 'Built from'} <em>{id ? 'piksel.' : 'pixels.'}</em></h2>
          <p>{id ? 'Eksplorasi grafis 3D bergaya retro. Mobil ini dirender secara langsung dari geometri voxel menggunakan Canvas dan JavaScript.' : 'An exploration of retro 3D graphics. This car is rendered live from voxel geometry using Canvas and JavaScript.'}</p>
          <div className="motion-tags"><span>Canvas 2D</span><span>Voxel geometry</span><span>JavaScript</span></div>
        </div>
        <div className="voxel-panel" ref={panelRef}>
          <div className="voxel-toolbar"><span><i /> {id ? 'STUDIO VOXEL' : 'VOXEL STUDIO'}</span><span>{supported ? (paused ? 'PAUSED' : 'LIVE') : 'OFFLINE'}</span></div>
          <div className="voxel-viewport">
            {supported ? <canvas ref={canvasRef} width={320} height={190}
              role="img" aria-label={id ? 'Mobil sport biru 3D bergaya piksel' : 'Pixelated blue 3D sports car'}
              onPointerDown={(event) => { if (event.button !== 0) return; drag.current = { x: event.clientX, pointer: event.pointerId }; event.currentTarget.setPointerCapture(event.pointerId); }}
              onPointerMove={(event) => { if (!drag.current || drag.current.pointer !== event.pointerId) return; rotate((event.clientX - drag.current.x) * .012); drag.current.x = event.clientX; }}
              onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}
            /> : <p className="voxel-fallback">{id ? 'Pratinjau 3D tidak tersedia di browser ini.' : '3D preview is unavailable in this browser.'}</p>}
          </div>
          <div className="voxel-controls">
            <span>{id ? 'Geser untuk memutar' : 'Drag to orbit'}</span>
            <div>
              <button type="button" disabled={!supported} onClick={() => rotate(-Math.PI / 6)} aria-label={id ? 'Putar ke kiri' : 'Rotate left'}><RotateCcw size={16} /></button>
              <button type="button" disabled={!supported} onClick={() => setPaused(v => !v)} aria-label={paused ? (id ? 'Lanjutkan animasi' : 'Resume animation') : (id ? 'Jeda animasi' : 'Pause animation')} >{paused ? <Play size={16} /> : <Pause size={16} />}</button>
              <button type="button" disabled={!supported} onClick={() => rotate(Math.PI / 6)} aria-label={id ? 'Putar ke kanan' : 'Rotate right'}><RotateCw size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
