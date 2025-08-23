interface Props {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function ProductSearch({ searchTerm, setSearchTerm }: Props) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="border rounded p-2 w-full md:w-64"
    />
  );
}
