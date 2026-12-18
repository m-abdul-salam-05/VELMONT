import { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';

const MATERIALS = ['Stainless Steel', 'Leather', 'Acetate', 'Wood'];
const AVAILABILITIES = ['In Stock', 'Limited Stock'];
const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-5k', label: 'Under PKR 5,000', min: 0, max: 5000 },
  { id: '5k-10k', label: 'PKR 5,000 – 10,000', min: 5000, max: 10000 },
  { id: '10k-plus', label: 'Above PKR 10,000', min: 10000, max: Infinity },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'best-selling', label: 'Best Selling' },
];

export default function ShopPage({ mode = 'all' }) {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = mode === 'category' && slug ? slug : searchParams.get('category') || 'all';
  const initialMaterial = searchParams.get('material') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState(initialMaterial);
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');
  const [sortBy, setSortBy] = useState(
    mode === 'best-sellers' ? 'best-selling' : mode === 'new-arrivals' ? 'newest' : 'featured'
  );
  const [searchText, setSearchText] = useState(initialQuery);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync with route/query changes
  useEffect(() => {
    if (mode === 'category' && slug) {
      setSelectedCategory(slug);
    } else {
      setSelectedCategory(searchParams.get('category') || 'all');
    }
    setSelectedMaterial(searchParams.get('material') || 'all');
    setSearchText(searchParams.get('q') || '');
    if (mode === 'best-sellers') setSortBy('best-selling');
    if (mode === 'new-arrivals') setSortBy('newest');
  }, [mode, slug, searchParams]);

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === (mode === 'category' ? slug : selectedCategory));

  const pageMeta = useMemo(() => {
    if (mode === 'best-sellers') {
      return {
        overline: 'Customer Favorites',
        title: 'Best Sellers',
        description:
          'Most selected essentials across watches, wallets, eyewear, and formal belts.',
      };
    }
    if (mode === 'new-arrivals') {
      return {
        overline: 'Seasonal Edit',
        title: 'New Arrivals',
        description:
          'Recently introduced additions built around understated proportion and everyday durability.',
      };
    }
    if (mode === 'category' && activeCategoryObj) {
      return {
        overline: 'Collection',
        title: activeCategoryObj.name,
        description: activeCategoryObj.description,
      };
    }
    return {
      overline: 'Complete Catalogue',
      title: 'Shop All Accessories',
      description:
        'Explore watches, leather wallets, eyewear, belts, and formal accents curated for Pakistan.',
    };
  }, [mode, activeCategoryObj]);

  useEffect(() => {
    document.title = `${pageMeta.title} — VELMONT`;
  }, [pageMeta.title]);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (mode === 'best-sellers') {
      list = list.filter((p) => p.isBestSeller);
    } else if (mode === 'new-arrivals') {
      list = list.filter((p) => p.isNewArrival);
    }

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedMaterial !== 'all') {
      list = list.filter((p) =>
        p.material.toLowerCase().includes(selectedMaterial.toLowerCase())
      );
    }

    if (selectedAvailability !== 'all') {
      list = list.filter((p) => p.availability === selectedAvailability);
    }

    const priceRange = PRICE_RANGES.find((r) => r.id === selectedPrice);
    if (priceRange && priceRange.id !== 'all') {
      list = list.filter((p) => p.price >= priceRange.min && p.price <= priceRange.max);
    }

    const q = searchText.trim().toLowerCase();
    if (q) {
      const terms = q.split(/\s+/);
      list = list.filter((p) => {
        const hay = `${p.name} ${p.categoryName} ${p.material} ${p.shortDescription} ${(p.tags || []).join(' ')}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      });
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || a.featuredRank - b.featuredRank);
        break;
      case 'best-selling':
        list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || a.featuredRank - b.featuredRank);
        break;
      default:
        list.sort((a, b) => a.featuredRank - b.featuredRank);
        break;
    }

    return list;
  }, [mode, selectedCategory, selectedMaterial, selectedPrice, selectedAvailability, sortBy, searchText]);

  const hasActiveFilters =
    (mode !== 'category' && selectedCategory !== 'all') ||
    selectedMaterial !== 'all' ||
    selectedPrice !== 'all' ||
    selectedAvailability !== 'all' ||
    searchText.trim().length > 0;

  const clearAllFilters = () => {
    if (mode !== 'category') setSelectedCategory('all');
    setSelectedMaterial('all');
    setSelectedPrice('all');
    setSelectedAvailability('all');
    setSearchText('');
    setSearchParams({});
  };

  const FilterControls = () => (
    <div className="space-y-8">
      {/* Search inside collection */}
      <div className="space-y-2.5">
        <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1E1B18]">
          Search
        </p>
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#83796E] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Filter by keyword..."
            aria-label="Filter products by keyword"
            className="w-full pl-9 pr-3 py-2 text-xs bg-[#FFFFFF] border border-[#D1C7B8] text-[#1E1B18] placeholder:text-[#83796E] focus:outline-none focus:border-[#8E6D45]"
          />
        </div>
      </div>

      {/* Category Filter */}
      {mode !== 'category' && (
        <div className="space-y-3 border-t border-[#E5DFD5] pt-6">
          <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1E1B18]">
            Category
          </p>
          <ul className="space-y-2">
            <li>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`text-sm transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'text-[#8E6D45] font-medium'
                    : 'text-[#5C544B] hover:text-[#1E1B18]'
                }`}
              >
                All Collections
              </button>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`text-sm text-left transition-colors cursor-pointer ${
                    selectedCategory === cat.slug
                      ? 'text-[#8E6D45] font-medium'
                      : 'text-[#5C544B] hover:text-[#1E1B18]'
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Material Filter */}
      <div className="space-y-3 border-t border-[#E5DFD5] pt-6">
        <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1E1B18]">
          Material Theme
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedMaterial('all')}
            className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
              selectedMaterial === 'all'
                ? 'bg-[#1E1B18] border-[#1E1B18] text-[#FAF8F4]'
                : 'bg-[#FAF8F4] border-[#D1C7B8] text-[#2C2723] hover:border-[#1E1B18]'
            }`}
          >
            All
          </button>
          {MATERIALS.map((mat) => (
            <button
              key={mat}
              type="button"
              onClick={() => setSelectedMaterial(mat)}
              className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                selectedMaterial === mat
                  ? 'bg-[#1E1B18] border-[#1E1B18] text-[#FAF8F4]'
                  : 'bg-[#FAF8F4] border-[#D1C7B8] text-[#2C2723] hover:border-[#1E1B18]'
              }`}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 border-t border-[#E5DFD5] pt-6">
        <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1E1B18]">
          Price Range
        </p>
        <ul className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <li key={range.id}>
              <button
                type="button"
                onClick={() => setSelectedPrice(range.id)}
                className={`text-sm text-left transition-colors cursor-pointer ${
                  selectedPrice === range.id
                    ? 'text-[#8E6D45] font-medium'
                    : 'text-[#5C544B] hover:text-[#1E1B18]'
                }`}
              >
                {range.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Availability */}
      <div className="space-y-3 border-t border-[#E5DFD5] pt-6">
        <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#1E1B18]">
          Availability
        </p>
        <ul className="space-y-2">
          <li>
            <button
              type="button"
              onClick={() => setSelectedAvailability('all')}
              className={`text-sm transition-colors cursor-pointer ${
                selectedAvailability === 'all'
                  ? 'text-[#8E6D45] font-medium'
                  : 'text-[#5C544B] hover:text-[#1E1B18]'
              }`}
            >
              All Items
            </button>
          </li>
          {AVAILABILITIES.map((av) => (
            <li key={av}>
              <button
                type="button"
                onClick={() => setSelectedAvailability(av)}
                className={`text-sm transition-colors cursor-pointer ${
                  selectedAvailability === av
                    ? 'text-[#8E6D45] font-medium'
                    : 'text-[#5C544B] hover:text-[#1E1B18]'
                }`}
              >
                {av}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full py-2.5 border border-[#8A3D36] text-[#8A3D36] hover:bg-[#8A3D36] hover:text-[#FAF8F4] text-xs uppercase tracking-[0.12em] font-medium transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Collection Header */}
      <section className="bg-[#F3EFE8] border-b border-[#E5DFD5] py-12 sm:py-16">
        <div className="editorial-container">
          <nav aria-label="Breadcrumb" className="text-xs text-[#83796E] mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-[#1E1B18]">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#1E1B18]">Shop</Link>
            {(mode === 'category' || mode === 'best-sellers' || mode === 'new-arrivals') && (
              <>
                <span>/</span>
                <span className="text-[#1E1B18]">{pageMeta.title}</span>
              </>
            )}
          </nav>

          <div className="max-w-2xl space-y-3">
            <p className="overline-label">{pageMeta.overline}</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#1E1B18]">
              {pageMeta.title}
            </h1>
            <p className="text-sm sm:text-base text-[#5C544B] leading-relaxed">
              {pageMeta.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="editorial-container py-10 sm:py-14">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5DFD5]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-[#1E1B18] text-xs uppercase tracking-[0.12em] font-medium text-[#1E1B18]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} />
              Filters
            </button>
            <p className="text-xs uppercase tracking-[0.1em] text-[#5C544B]">
              Showing <strong className="text-[#1E1B18] font-medium">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          <div className="relative flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs uppercase tracking-[0.1em] text-[#83796E] hidden sm:inline">
              Sort by:
            </label>
            <div className="relative">
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-[#FAF8F4] border border-[#D1C7B8] pl-3 pr-8 py-2 text-xs text-[#1E1B18] focus:outline-none focus:border-[#8E6D45] cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#5C544B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 pr-4 border-r border-[#E5DFD5]">
            <FilterControls />
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-[#E5DFD5] bg-[#F3EFE8]/60 space-y-4 px-6">
                <p className="font-display text-xl font-medium text-[#1E1B18]">
                  No pieces match your current filters
                </p>
                <p className="text-sm text-[#5C544B] max-w-md mx-auto">
                  Try widening your price range, clearing the material filter, or browsing all collections.
                </p>
                <button type="button" onClick={clearAllFilters} className="btn-primary">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <ProductGrid products={filteredProducts} columns={3} />
            )}

            <p className="mt-12 pt-6 border-t border-[#E5DFD5] text-[11px] text-[#83796E] leading-relaxed">
              Catalogue preview note: Product prices, SKUs, and specifications shown here are editable sample data for storefront demonstration. Confirm final vendor specifications prior to live sales.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 max-h-[85vh] bg-[#FAF8F4] flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 h-14 border-b border-[#E5DFD5]">
                <h2 className="font-display text-sm uppercase tracking-[0.14em] font-medium">
                  Filter Products
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-2 -mr-2"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <FilterControls />
              </div>
              <div className="p-5 border-t border-[#E5DFD5] bg-[#F3EFE8]">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="btn-primary w-full"
                >
                  View {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
