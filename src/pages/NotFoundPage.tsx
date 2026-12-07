import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { useDocumentMeta } from '../utils/seo';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found | Ali Haider Auto Studio',
    description: 'The requested page could not be found at Ali Haider Auto Studio.',
  });

  return (
    <PageTransition>
      <section className="mx-auto max-w-2xl px-4 py-28 text-center">
        <span className="text-xs font-bold tracking-[0.25em] text-amber-600 uppercase">404</span>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-neutral-950 sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          The page you are looking for does not exist. Explore our Hiace High Roof seat covers and
          passenger van poshish collection instead.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-xs font-bold text-neutral-900 hover:border-neutral-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-xs font-bold text-white hover:bg-amber-400 hover:text-black"
          >
            <ShoppingBag className="h-4 w-4" />
            Explore Shop
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
