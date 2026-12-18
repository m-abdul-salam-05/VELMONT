import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MATERIAL_THEMES } from '../../data/categories';

export default function MaterialsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F3EFE8] border-t border-[#E5DFD5]">
      <div className="editorial-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div className="space-y-2.5">
            <p className="overline-label">Tactile Foundation</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              Defined by Materials
            </h2>
            <p className="text-sm sm:text-base text-[#5C544B] max-w-xl">
              Collection themes shaped by restrained natural tones and lasting finishes. Individual material grades are listed on each product page.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {MATERIAL_THEMES.map((mat) => (
            <Link
              key={mat.id}
              to={`/shop?material=${encodeURIComponent(mat.filterValue)}`}
              className="group block bg-[#FAF8F4] border border-[#E5DFD5] overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAE3D7]">
                <img
                  src={mat.image}
                  alt={mat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-medium text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
                    {mat.name}
                  </h3>
                  <ArrowRight className="w-3.5 h-3.5 text-[#83796E] group-hover:text-[#8E6D45] transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                </div>
                <p className="text-xs leading-relaxed text-[#5C544B]">
                  {mat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
