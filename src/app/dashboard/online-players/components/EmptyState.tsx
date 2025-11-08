'use client'

import { Users } from 'lucide-react';

interface EmptyStateProps {
  hasSearchQuery: boolean;
  onClearSearch: () => void;
}

export default function EmptyState({
  hasSearchQuery,
  onClearSearch,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-gray-500">
      <Users className="w-12 h-12 mb-2 opacity-50" />
      <p className="text-lg">
        {hasSearchQuery ? '找不到符合的玩家' : '目前沒有在線玩家'}
      </p>
      {hasSearchQuery && (
        <button
          onClick={onClearSearch}
          className="mt-3 text-sm text-blue-400 hover:text-blue-300"
        >
          清除搜尋
        </button>
      )}
    </div>
  );
}

