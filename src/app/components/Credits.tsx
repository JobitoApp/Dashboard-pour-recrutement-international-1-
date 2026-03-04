import { CreditCard } from 'lucide-react';

export function Credits() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
        <CreditCard className="w-8 h-8 text-blue-600" />
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">Crédits & Packs</h2>
      <p className="text-gray-600 max-w-sm">
        Achetez des packs de crédits pour débloquer les coordonnées complètes des talents.
      </p>
    </div>
  );
}
