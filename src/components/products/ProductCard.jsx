import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '../../store/useStore';
import { formatPKR, calculateDiscountPercent } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const isSaved = useStore((s) => s.wishlist.some((item) => item.id === product.id));

  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants?.[0] || null;
    addToCart(product, 1, defaultVariant, true);
    toast.success(`${product.name} added to bag.`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    if (added) {
      toast.success('Saved to your wishlist.');
    } else {
      toast('Removed from your wishlist.');
    }
  };

  return (
    <article className="group flex flex-col h-full">
      <div className="relative aspect-[4/5] w-full bg-[#F3EFE8] overflow-hidden mb-3.5">
        <Link to={`/products/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Subtle Top-Left Labels (only genuine discounts or New) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {discount > 0 && (
            <span className="bg-[#1E1B18] text-[#FAF8F4] text-[10px] tracking-[0.1em] uppercase font-medium px-2 py-1 leading-none">
              Save {discount}%
            </span>
          )}
          {!discount && product.isNewArrival && (
            <span className="bg-[#FAF8F4]/95 text-[#1E1B18] border border-[#E5DFD5] text-[10px] tracking-[0.1em] uppercase font-medium px-2 py-1 leading-none">
              New
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-8 h-8 bg-[#FAF8F4]/90 hover:bg-[#FAF8F4] border border-[#E5DFD5]/80 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isSaved ? 'fill-[#8E6D45] text-[#8E6D45]' : 'text-[#2C2723]'
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 transition-all duration-300 hidden sm:block">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={product.availability === 'Out of Stock'}
            className="w-full py-2.5 bg-[#1E1B18]/95 hover:bg-[#8E6D45] text-[#FAF8F4] text-[11px] uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
            {product.availability === 'Out of Stock' ? 'Out of Stock' : 'Quick Add'}
          </button>
        </div>
      </div>

      {/* Product Meta */}
      <div className="flex flex-col flex-1 justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] uppercase tracking-[0.12em] text-[#83796E] truncate">
              {product.categoryName}
            </p>
            <span
              className={`text-[10px] tracking-[0.04em] shrink-0 ${
                product.availability === 'Limited Stock'
                  ? 'text-[#8E6D45]'
                  : 'text-[#3F5B48]'
              }`}
            >
              {product.availability}
            </span>
          </div>

          <h3 className="font-display text-[14px] sm:text-[15px] font-medium leading-snug text-[#1E1B18] group-hover:text-[#8E6D45] transition-colors">
            <Link to={`/products/${product.slug}`} className="line-clamp-2">
              {product.name}
            </Link>
          </h3>
        </div>

        <div className="pt-1 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-sm font-medium text-[#1E1B18] tabular-nums">
              {formatPKR(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#83796E] line-through tabular-nums">
                {formatPKR(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Mobile Quick Add Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={product.availability === 'Out of Stock'}
            aria-label={`Add ${product.name} to bag`}
            className="sm:hidden p-2 border border-[#D1C7B8] text-[#1E1B18] hover:border-[#1E1B18] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </article>
  );
}
