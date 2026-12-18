import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

export default function CategorySection() {
  return (
    <section className="py-20 lg:py-24 bg-[#FAF8F4]">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2.5">
            <p className="overline-label">Collections</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              Explore the Collection
            </h2>
            <p className="text-sm sm:text-base text-[#5C544B]">
              Essential accessories for the modern gentleman.
            </p>
          </div>
          <Link to="/shop" className="btn-subtle self-start sm:self-auto">
            View All Products
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.id}
              to={cat.route}
              className={`group flex flex-col ${idx % 2 === 1 ? 'lg:mt-8' : ''}`}
            >
              <div className="relative aspect-[4/5] bg-[#F3EFE8] overflow-hidden mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-[#1E1B18]/0 group-hover:bg-[#1E1B18]/10 transition-colors duration-300" />
              </div>

              <div className="space-y-1.5 pr-2">
                <h3 className="font-display text-lg font-medium text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#5C544B]">
                  {cat.description}
                </p>
                <span className="inline-flex items-center gap-1.5 pt-1 text-[11px] uppercase tracking-[0.12em] font-medium text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
                  Explore Category
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
