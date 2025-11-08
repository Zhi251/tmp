import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  status?: 'normal' | 'warning' | 'error';
  iconColor?: string;
}

export default function StatsCard({
  title,
  value,
  icon,
  trend,
  status = 'normal',
  iconColor = 'bg-blue-600'
}: StatsCardProps) {
  const statusColors = {
    normal: 'border-gray-800',
    warning: 'border-yellow-600',
    error: 'border-red-600'
  };

  const statusIndicators = {
    normal: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500'
  };

  return (
    <div className={`bg-gray-900 rounded-xl p-6 border-2 ${statusColors[status]} shadow-lg hover:shadow-xl transition-all duration-300`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <p className="text-gray-400 text-sm font-medium">{title}</p>
            {status !== 'normal' && (
              <div className={`w-2 h-2 rounded-full ${statusIndicators[status]} animate-pulse`}></div>
            )}
          </div>
          <p className="text-3xl font-bold text-white mb-2">{value}</p>
          {trend && (
            <div className="flex items-center space-x-1">
              {trend.isPositive ? (
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
              )}
              <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {Math.abs(trend.value)}%
              </span>
              <span className="text-gray-500 text-xs">vs 昨日</span>
            </div>
          )}
        </div>
        <div className={`${iconColor} p-3 rounded-lg shadow-lg`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

