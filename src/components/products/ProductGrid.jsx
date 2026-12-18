import ProductCard from './ProductCard';

export default function ProductGrid({ products, columns = 4 }) {
  const colClass =
    columns === 3
      ? 'grid-cols-2 md:grid-cols-3'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <div className={`grid ${colClass} gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
