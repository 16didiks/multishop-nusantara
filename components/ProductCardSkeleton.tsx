export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 animate-pulse">
      <div className="h-48 w-full bg-gray-200 rounded-lg mb-4" />

      <div className="h-4 w-20 bg-gray-200 rounded mb-2" />
      <div className="h-5 w-40 bg-gray-300 rounded" />
    </div>
  );
}
