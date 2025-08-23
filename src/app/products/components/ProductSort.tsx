interface Props {
  sortOption: string;
  setSortOption: (option: string) => void;
}

export default function ProductSort({ sortOption, setSortOption }: Props) {
  return (
    <select
      value={sortOption}
      onChange={(e) => setSortOption(e.target.value)}
      className="border rounded p-2"
    >
      <option value="popularity">Sort by Popularity</option>
      <option value="price-asc">Price: Low → High</option>
      <option value="price-desc">Price: High → Low</option>
      <option value="rating">Sort by Rating</option>
      <option value="newest">Newest First</option>
    </select>
  );
}
