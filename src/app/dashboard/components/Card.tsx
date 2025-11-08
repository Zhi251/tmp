import Link from 'next/link';
import { ReactNode } from 'react';

interface CardProps {
  title: string;
  description?: string;
  icon: ReactNode;
  href: string;
  iconColor?: string;
}

export default function Card({ title, description, icon, href, iconColor = 'bg-blue-500' }: CardProps) {
  return (
    <Link href={href}>
      <div className="group bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 cursor-pointer border border-gray-800 hover:border-gray-600 h-full hover:bg-gray-850">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`${iconColor} p-4 rounded-full text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
        </div>
      </div>
    </Link>
  );
}
