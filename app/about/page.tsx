import Link from 'next/link';

export default function AboutPage() {
  return (
    <main style={{ maxWidth: 680, margin: '4rem auto', padding: '0 1.5rem' }}>
      <div style={{ border: '1px solid #1e293b', borderRadius: 16, padding: '2rem', background: '#111827' }}>
        <h1>About · Next.js Static Export</h1>
        <p style={{ color: '#94a3b8' }}>
          File HTML pre-rendered dari rute statis <code>/about</code>.
        </p>
        <Link href="/" style={{ color: '#38bdf8' }}>← Kembali ke Home</Link>
      </div>
    </main>
  );
}
