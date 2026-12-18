import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductGrid from '../products/ProductGrid';
import { getNewArrivals } from '../../data/products';

export default function NewArrivalsSection() {
  const newArrivals = getNewArrivals().slice(0, 4);

  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F4] border-t border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2.5">
            <p className="overline-label">Seasonal Edit</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              New Arrivals
            </h2>
            <p className="text-sm sm:text-base text-[#5C544B]">
              Recently introduced pieces across watches, wallets, eyewear, and formal accents.
            </p>
          </div>
          <Link to="/new-arrivals" className="btn-subtle self-start sm:self-auto">
            View All New Arrivals
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <ProductGrid products={newArrivals} columns={4} />
      </div>
    </section>
  );
}
