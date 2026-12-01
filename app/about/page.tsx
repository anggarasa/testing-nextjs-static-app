import Link from 'next/link';

const STAGES = [
  { step: '01', name: 'Riset Tapak & Iklim Mikro', desc: 'Pemetaan orientasi matahari, arah angin, serta kontur tanah lokasi.' },
  { step: '02', name: 'Konsep Massa & Blueprint 3D', desc: 'Pemodelan ruang interaktif lengkap dengan studi pencahayaan alami.' },
  { step: '03', name: 'DED & Rencana Anggaran Biaya', desc: 'Dokumen teknik konstruksi siap tender tanpa biaya tersembunyi.' }
];

export default function AboutPage() {
  return (
    <main style={{ maxWidth: 820, margin: '4rem auto', padding: '0 1.5rem' }}>
      <div style={{ border: '1px solid rgba(217,119,87,0.3)', borderRadius: 16, padding: '2.2rem', background: '#171715' }}>
        <p style={{ fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.14em', color: '#d97757', textTransform: 'uppercase' }}>
          Static Export Route · /about
        </p>
        <h1 style={{ marginTop: 8 }}>Filosofi Desain Karsa Ruang</h1>
        <p style={{ color: '#b7b1a6', lineHeight: 1.7 }}>
          Halaman ini diekspor menjadi HTML statis murni (<code style={{ color: '#d97757' }}>out/about.html</code>) sehingga muat instan tanpa cold start server.
        </p>
        <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
          {STAGES.map((stage) => (
            <div key={stage.step} style={{ borderLeft: '2px solid #d97757', paddingLeft: 14 }}>
              <strong style={{ fontFamily: 'monospace', color: '#d97757' }}>{stage.step} · {stage.name}</strong>
              <p style={{ margin: '4px 0 0', color: '#a59f96', fontSize: 14 }}>{stage.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <Link href="/" style={{ color: '#d97757', fontWeight: 600, textDecoration: 'none' }}>← Kembali ke Studio</Link>
        </div>
      </div>
    </main>
  );
}
