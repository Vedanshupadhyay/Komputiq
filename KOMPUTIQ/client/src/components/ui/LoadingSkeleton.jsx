/**
 * LoadingSkeleton — placeholder cards shown while data loads.
 */
const LoadingSkeleton = ({ count = 3, type = 'card' }) => {
  if (type === 'detail') {
    return (
      <div className="animate-pulse space-y-6">
        <div className="skeleton h-10 w-2/3 rounded" />
        <div className="skeleton h-6 w-1/4 rounded" />
        <div className="skeleton h-64 w-full rounded" />
        <div className="space-y-3">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-5/6 rounded" />
          <div className="skeleton h-4 w-4/6 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className={`grid gap-6 ${count >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-card overflow-hidden animate-pulse">
          <div className="skeleton h-48 w-full" />
          <div className="p-6 space-y-3">
            <div className="skeleton h-3 w-1/4 rounded" />
            <div className="skeleton h-5 w-3/4 rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-5/6 rounded" />
            <div className="skeleton h-4 w-16 rounded mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
