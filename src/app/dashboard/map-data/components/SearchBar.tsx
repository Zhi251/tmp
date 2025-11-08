import { Search } from 'lucide-react';

interface SearchBarProps {
  searchId: string;
  onSearchChange: (value: string) => void;
}

export default function SearchBar({ searchId, onSearchChange }: SearchBarProps) {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-lg border border-gray-700 p-6">
      <div className="flex items-center space-x-2 bg-gray-800/50 rounded-lg px-4 py-3 border border-gray-600 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
        <Search className="w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="搜尋地圖 ID..."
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
    </div>
  );
}

