'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate } from 'motion';

const PROJECTS = [
  { title: 'Villa Uluwatu Cliff', cat: 'Hospitality', area: '420 m²', year: '2026', city: 'Bali' },
  { title: 'Rumah Kebayoran Courtyard', cat: 'Residensial', area: '310 m²', year: '2026', city: 'Jakarta Selatan' },
  { title: 'Kantor Senopati Timber', cat: 'Komersial', area: '680 m²', year: '2025', city: 'Jakarta' },
  { title: 'Paviliun Dago Mist', cat: 'Residensial', area: '260 m²', year: '2026', city: 'Bandung' }
];

const TIERS = {
  Minimalis: 6500000,
  Tropis: 8500000,
  Flagship: 12000000
} as const;

export default function HomePage() {
  const scopeRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLParagraphElement>(null);
  const [filter, setFilter] = useState<'Semua' | 'Residensial' | 'Komersial' | 'Hospitality'>('Semua');
  const [areaSqm, setAreaSqm] = useState(220);
  const [tier, setTier] = useState<keyof typeof TIERS>('Tropis');

  const estimatedBudget = areaSqm * TIERS[tier];
  const visibleProjects = filter === 'Semua' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo('.karsa-hero', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' });
      gsap.utils.toArray<SVGGeometryElement>('.blueprint-stroke').forEach((el) => {
        const len = el.getTotalLength();
        gsap.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' });
      });
    }, scopeRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (priceRef.current) animate(priceRef.current, { scale: [0.97, 1] }, { duration: 0.25 });
  }, [areaSqm, tier]);

  return (
    <div ref={scopeRef} style={{ minHeight: '100vh', background: '#111110', color: '#f5f2eb', backgroundImage: 'linear-gradient(to right, rgba(217,119,87,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,119,87,0.06) 1px, transparent 1px)', backgroundSize: '56px 56px' }}>
      <header style={{ borderBottom: '1px solid rgba(245,242,235,0.1)', background: 'rgba(17,17,16,0.9)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <strong style={{ letterSpacing: '0.04em' }}>KARSA RUANG STUDIO</strong>
          <nav style={{ display: 'flex', gap: '1.5rem', fontSize: 14, alignItems: 'center' }}>
            <a href="#portfolio" style={{ color: '#c4bfb6', textDecoration: 'none' }}>Karya</a>
            <a href="#estimator" style={{ color: '#c4bfb6', textDecoration: 'none' }}>Estimasi</a>
            <Link href="/about" style={{ color: '#d97757', textDecoration: 'none', fontWeight: 600 }}>Tentang Studio →</Link>
          </nav>
        </div>
      </header>

      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '4.5rem 1.5rem 3.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
        <div>
          <span className="karsa-hero" style={{ display: 'inline-block', fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#d97757', border: '1px solid rgba(217,119,87,0.35)', padding: '6px 12px', borderRadius: 999 }}>
            Next.js Static Export · Architecture Firm
          </span>
          <h1 className="karsa-hero" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', lineHeight: 1.06, marginTop: 18, marginBottom: 16 }}>
            Garis arsitektur tropis yang <span style={{ color: '#d97757' }}>presisi &amp; bernapas.</span>
          </h1>
          <p className="karsa-hero" style={{ color: '#b7b1a6', lineHeight: 1.7, maxWidth: 520 }}>
            Studio perancangan hunian &amp; ruang komersial berbasis kayu jati rekayasa, beton ekspos, dan pencahayaan silang alami.
          </p>
          <p className="karsa-hero" style={{ fontFamily: 'monospace', fontSize: 12, color: '#8f8a80', marginTop: 14 }}>
            Build Env Label: {process.env.NEXT_PUBLIC_APP_LABEL ?? 'static-export-ready'}
          </p>
        </div>

        <div className="karsa-hero" style={{ border: '1px solid rgba(245,242,235,0.14)', borderRadius: 16, padding: '1.5rem', background: '#171715' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 11, color: '#9e988e' }}>
            <span>ELEVATION BLUEPRINT · SKALA 1:100</span>
            <span style={{ color: '#d97757' }}>REV 04</span>
          </div>
          <svg viewBox="0 0 380 210" style={{ width: '100%', marginTop: 12 }} aria-label="Sketsa arsitektur garis bergerak">
            <rect className="blueprint-stroke" x="25" y="75" width="330" height="105" fill="none" stroke="rgba(245,242,235,0.35)" strokeWidth="1.5" />
            <polyline className="blueprint-stroke" points="15,78 190,22 365,78" fill="none" stroke="#d97757" strokeWidth="2.5" />
            <line className="blueprint-stroke" x1="125" y1="75" x2="125" y2="180" stroke="rgba(217,119,87,0.6)" strokeWidth="1.5" />
            <line className="blueprint-stroke" x1="255" y1="75" x2="255" y2="180" stroke="rgba(217,119,87,0.6)" strokeWidth="1.5" />
            <rect className="blueprint-stroke" x="155" y="112" width="70" height="68" fill="none" stroke="#f5f2eb" strokeWidth="1.8" />
            <line x1="15" y1="196" x2="365" y2="196" stroke="rgba(217,119,87,0.35)" strokeDasharray="5 5" />
          </svg>
        </div>
      </section>

      <section id="portfolio" style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem 3rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div>
            <p style={{ fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.12em', color: '#d97757', margin: 0 }}>01 · PILIHAN KARYA</p>
            <h2 style={{ marginTop: 6, fontSize: '1.6rem' }}>Proyek Terbangun</h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['Semua', 'Residensial', 'Komersial', 'Hospitality'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: '1px solid rgba(245,242,235,0.16)',
                  background: filter === cat ? '#d97757' : 'transparent',
                  color: filter === cat ? '#111110' : '#f5f2eb',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16, marginTop: 20 }}>
          {visibleProjects.map((project) => (
            <article key={project.title} style={{ border: '1px solid rgba(245,242,235,0.14)', borderRadius: 14, padding: '1.4rem', background: '#181816' }}>
              <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#d97757' }}>{project.cat} · {project.year}</span>
              <h3 style={{ marginTop: 8, marginBottom: 6, fontSize: 18 }}>{project.title}</h3>
              <p style={{ margin: 0, color: '#a59f96', fontSize: 13 }}>{project.city} · Luas {project.area}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="estimator" style={{ maxWidth: 1100, margin: '0 auto', padding: '1rem 1.5rem 5rem' }}>
        <div style={{ border: '1px solid rgba(217,119,87,0.35)', borderRadius: 16, padding: '2rem', background: '#171614', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          <div>
            <p style={{ fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.12em', color: '#d97757', margin: 0 }}>02 · ESTIMATOR KONSTRUKSI</p>
            <h2 style={{ marginTop: 8 }}>Simulasi Anggaran Bangun</h2>
            <label style={{ display: 'block', marginTop: 16, fontSize: 14 }}>
              Luas Bangunan: <strong style={{ color: '#d97757', fontFamily: 'monospace' }}>{areaSqm} m²</strong>
              <input type="range" min={80} max={800} step={10} value={areaSqm} onChange={(e) => setAreaSqm(Number(e.target.value))} style={{ width: '100%', marginTop: 8, accentColor: '#d97757' }} />
            </label>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {(Object.keys(TIERS) as Array<keyof typeof TIERS>).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTier(item)}
                  style={{
                    flex: 1,
                    padding: '9px 10px',
                    borderRadius: 10,
                    border: '1px solid rgba(245,242,235,0.16)',
                    background: tier === item ? '#f5f2eb' : 'transparent',
                    color: tier === item ? '#111110' : '#f5f2eb',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div style={{ border: '1px solid rgba(245,242,235,0.1)', borderRadius: 12, padding: '1.5rem', background: '#111110', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#9e988e' }}>ESTIMASI RANCANGAN &amp; FISIK</span>
            <p ref={priceRef} style={{ fontFamily: 'monospace', fontSize: '2rem', fontWeight: 700, color: '#d97757', margin: '10px 0' }}>
              Rp {estimatedBudget.toLocaleString('id-ID')}
            </p>
            <span style={{ fontSize: 13, color: '#a59f96' }}>Termasuk gambar kerja IMB/PBG, struktur, dan pengawasan berkala.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
