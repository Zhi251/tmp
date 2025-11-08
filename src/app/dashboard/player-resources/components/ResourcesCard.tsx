'use client'

import { useState } from 'react';
import { Gem, Coins, Edit2, Check, X } from 'lucide-react';

interface ResourcesCardProps {
  diamonds: number;
  gold: number;
  onUpdateDiamonds: (newValue: number) => void;
  onUpdateGold: (newValue: number) => void;
}

export default function ResourcesCard({ diamonds, gold, onUpdateDiamonds, onUpdateGold }: ResourcesCardProps) {
  const [editingDiamonds, setEditingDiamonds] = useState(false);
  const [editingGold, setEditingGold] = useState(false);
  const [tempDiamonds, setTempDiamonds] = useState(diamonds.toString());
  const [tempGold, setTempGold] = useState(gold.toString());

  const handleSaveDiamonds = () => {
    const value = parseInt(tempDiamonds);
    if (!isNaN(value) && value >= 0) {
      onUpdateDiamonds(value);
      setEditingDiamonds(false);
    }
  };

  const handleSaveGold = () => {
    const value = parseInt(tempGold);
    if (!isNaN(value) && value >= 0) {
      onUpdateGold(value);
      setEditingGold(false);
    }
  };

  const handleCancelDiamonds = () => {
    setTempDiamonds(diamonds.toString());
    setEditingDiamonds(false);
  };

  const handleCancelGold = () => {
    setTempGold(gold.toString());
    setEditingGold(false);
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 shadow-lg">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Coins className="w-5 h-5" />
        玩家資源
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Diamonds */}
        <div className="bg-gradient-to-br from-cyan-600/20 to-cyan-700/20 rounded-lg p-4 border-2 border-cyan-600/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium">
              <Gem className="w-4 h-4" />
              鑽石
            </div>
            {!editingDiamonds && (
              <button
                onClick={() => {
                  setTempDiamonds(diamonds.toString());
                  setEditingDiamonds(true);
                }}
                className="text-cyan-400 hover:text-cyan-300 transition-colors p-1 hover:bg-cyan-500/20 rounded"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {editingDiamonds ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={tempDiamonds}
                onChange={(e) => setTempDiamonds(e.target.value)}
                className="flex-1 bg-gray-900 text-white px-3 py-2 rounded border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                min="0"
                autoFocus
              />
              <button
                onClick={handleSaveDiamonds}
                className="p-2 bg-green-600 hover:bg-green-500 text-white rounded transition-colors"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={handleCancelDiamonds}
                className="p-2 bg-red-600 hover:bg-red-500 text-white rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-white text-2xl font-bold">{diamonds.toLocaleString()}</div>
          )}
        </div>

        {/* Gold */}
        <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-700/20 rounded-lg p-4 border-2 border-yellow-600/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-yellow-400 text-sm font-medium">
              <Coins className="w-4 h-4" />
              金幣
            </div>
            {!editingGold && (
              <button
                onClick={() => {
                  setTempGold(gold.toString());
                  setEditingGold(true);
                }}
                className="text-yellow-400 hover:text-yellow-300 transition-colors p-1 hover:bg-yellow-500/20 rounded"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {editingGold ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={tempGold}
                onChange={(e) => setTempGold(e.target.value)}
                className="flex-1 bg-gray-900 text-white px-3 py-2 rounded border border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                min="0"
                autoFocus
              />
              <button
                onClick={handleSaveGold}
                className="p-2 bg-green-600 hover:bg-green-500 text-white rounded transition-colors"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={handleCancelGold}
                className="p-2 bg-red-600 hover:bg-red-500 text-white rounded transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-white text-2xl font-bold">{gold.toLocaleString()}</div>
          )}
        </div>
      </div>
    </div>
  );
}

