import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  colorFrom: string;
  colorTo: string;
  borderColor: string;
  hoverShadow: string;
  iconOpacity?: string;
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  colorFrom,
  colorTo,
  borderColor,
  hoverShadow,
  iconOpacity = 'opacity-50'
}: StatsCardProps) {
  return (
    <div className={`bg-gradient-to-br ${colorFrom} ${colorTo} rounded-xl p-4 shadow-lg border ${borderColor} ${hoverShadow} transition-shadow duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`${colorFrom.includes('purple') ? 'text-purple-100' : colorFrom.includes('blue') ? 'text-blue-100' : 'text-green-100'} text-sm font-medium`}>
            {title}
          </p>
          <p className="text-white text-2xl font-bold mt-1">{value}</p>
        </div>
        <Icon className={`w-10 h-10 ${colorFrom.includes('purple') ? 'text-purple-200' : colorFrom.includes('blue') ? 'text-blue-200' : 'text-green-200'} ${iconOpacity}`} />
      </div>
    </div>
  );
}

