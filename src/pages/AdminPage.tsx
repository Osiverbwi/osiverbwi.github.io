import { lazy, Suspense } from 'react';
import { Navigate } from 'react-router-dom';

const LazyLocalStudioEditor = import.meta.env.DEV
  ? lazy(() => import('./LocalStudioEditor'))
  : null;

export function AdminPage() {
  // Di website publik GitHub Pages (production), rute /admin tidak memuat kode editor sama sekali
  // dan langsung diarahkan kembali ke beranda. Hanya aktif di komputer lokal (`npm run dev`).
  if (!import.meta.env.DEV || !LazyLocalStudioEditor) {
    return <Navigate to="/" replace />;
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-editorial px-6 py-20 text-sm text-editorial-slate">
          Memuat Studio Admin Lokal...
        </div>
      }
    >
      <LazyLocalStudioEditor />
    </Suspense>
  );
}
