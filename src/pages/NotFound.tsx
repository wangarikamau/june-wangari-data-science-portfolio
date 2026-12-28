import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../components/usePageMeta';

export function NotFound() {
  usePageMeta(
    'Page not found | June Wangari Kamau',
    'The page you requested could not be found.',
  );

  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-5 py-20">
      <div className="max-w-xl text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="mt-5 font-serif text-5xl leading-none tracking-[-0.04em] text-ink sm:text-6xl">
          This page is not in the portfolio.
        </h1>
        <p className="mt-5 text-base leading-8 text-muted">
          The link may be outdated or the project may have moved. The project index is still
          available.
        </p>
        <div className="mt-8 flex justify-center">
          <Link to="/projects" className="btn bg-ink text-paper">
            <ArrowLeft className="h-4 w-4" />
            Browse projects
          </Link>
        </div>
      </div>
    </main>
  );
}
