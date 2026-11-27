import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ maxWidth: 680, margin: '4rem auto', padding: '0 1.5rem' }}>
      <div style={{ border: '1px solid #1e293b', borderRadius: 16, padding: '2rem', background: '#111827' }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', color: '#38bdf8', textTransform: 'uppercase' }}>
          GarraCode Cloud · Next.js Static Export
        </p>
        <h1 style={{ marginTop: 8 }}>Next.js Static (`output: &apos;export&apos;`)</h1>
        <p style={{ color: '#94a3b8' }}>
          Halaman ini diekspor menjadi HTML statis di <code>/app/out</code> tanpa server runtime Node.js.
        </p>
        <p style={{ color: '#94a3b8' }}>
          Build Env (<code>NEXT_PUBLIC_APP_LABEL</code>): <code>{process.env.NEXT_PUBLIC_APP_LABEL ?? 'not-set'}</code>
        </p>
        <div style={{ marginTop: 20 }}>
          <Link href="/about" style={{ color: '#38bdf8' }}>Buka halaman /about →</Link>
        </div>
      </div>
    </main>
  );
}
