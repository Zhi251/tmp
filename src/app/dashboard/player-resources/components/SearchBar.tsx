import { Search } from 'lucide-react';

interface SearchBarProps {
  searchId: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ searchId, onSearchChange, onSearch }: SearchBarProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="flex items-center space-x-3">
      <div className="flex-1 flex items-center space-x-2 bg-gray-800/50 rounded-lg px-4 py-3 border border-gray-700 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
        <Search className="w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="輸入玩家 ID 搜尋..."
          value={searchId}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyPress={handleKeyPress}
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
      <button
        onClick={onSearch}
        disabled={!searchId}
        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-300 border border-blue-500/30 hover:border-blue-400/50 disabled:border-gray-600"
      >
        搜尋
      </button>
    </div>
  );
}

