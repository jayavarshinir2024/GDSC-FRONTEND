import { FaHotel, FaHome, FaPlane, FaUmbrellaBeach, FaBus } from 'react-icons/fa';
import { useState } from 'react';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: 'hotels', label: 'Hotels', icon: FaHotel, badge: null },
    { id: 'homes', label: 'Homes & Apts', icon: FaHome, badge: null },
    { id: 'flighthotel', label: 'Flight + Hotel', icon: FaPlane, badge: 'Bundle & Save' },
    { id: 'flights', label: 'Flights', icon: FaPlane, badge: null },
    { id: 'activities', label: 'Activities', icon: FaUmbrellaBeach, badge: 'New!' },
    { id: 'transfer', label: 'Airport transfer', icon: FaBus, badge: null },
  ];

  return (
    <div className="flex items-center gap-1 bg-white border-b border-gray-200 px-4 overflow-x-auto">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
              isActive
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            <Icon className="text-lg" />
            <span>{tab.label}</span>
            {tab.badge && (
              <span className={`absolute -top-1 -right-1 text-xs px-2 py-0.5 rounded ${
                tab.badge === 'New!' 
                  ? 'bg-red-500 text-white' 
                  : 'bg-red-500 text-white'
              }`}>
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
