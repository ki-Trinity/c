import { Button } from "@/components/ui/button";

export default function EmptyState({ clearFilters }: { clearFilters: () => void }) {
  return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-semibold">No products found</h2>
      <p className="text-gray-600 mt-2">Try adjusting your filters or search query.</p>
      <Button onClick={clearFilters} className="mt-4">
        Reset Filters
      </Button>
    </div>
  );
}
