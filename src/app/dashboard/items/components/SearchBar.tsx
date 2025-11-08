import { Search } from 'lucide-react';

interface SearchBarProps {
  searchId: string;
  onSearchChange: (value: string) => void;
}

export default function SearchBar({ searchId, onSearchChange }: SearchBarProps) {
  return (
    <div className="flex items-center space-x-2 bg-gray-800/50 rounded-lg px-4 py-3 border border-gray-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
      <Search className="w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="搜尋道具 ID..."
        value={searchId}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
      />
      {searchId && (
        <button
          onClick={() => onSearchChange('')}
          className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-700 rounded"
        >
          ✕
        </button>
      )}
    </div>
  );
}
