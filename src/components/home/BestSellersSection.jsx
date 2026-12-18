import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductGrid from '../products/ProductGrid';
import { getBestSellers } from '../../data/products';

export default function BestSellersSection() {
  const bestSellers = getBestSellers();

  return (
    <section className="py-20 lg:py-24 bg-[#F3EFE8] border-y border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2.5">
            <p className="overline-label">Most Selected</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              Most Wanted
            </h2>
            <p className="text-sm sm:text-base text-[#5C544B]">
              Customer favorites, selected for everyday sophistication.
            </p>
          </div>
          <Link to="/best-sellers" className="btn-subtle self-start sm:self-auto">
            View Best Sellers
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <ProductGrid products={bestSellers} columns={4} />
      </div>
    </section>
  );
}
