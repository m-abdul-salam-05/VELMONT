import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="bg-[#FAF8F4] min-h-[60vh] flex items-center justify-center py-20">
      <div className="editorial-container text-center max-w-lg space-y-5">
        <p className="overline-label">Error 404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#1E1B18]">
          Page Not Found
        </h1>
        <p className="text-sm text-[#5C544B] leading-relaxed">
          The page you are looking for does not exist or has been relocated. Explore our collection below.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link to="/" className="btn-primary">Return Home</Link>
          <Link to="/shop" className="btn-secondary">Shop All</Link>
        </div>
      </div>
    </div>
  );
}
