import { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, X, CheckCircle2 } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { TalentCard } from './TalentCard';
import { mockTalents } from '../data/talents';
import { useSearchParams } from 'react-router';

export function TalentSearch() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Initialize filters from URL params
  useEffect(() => {
    const filter = searchParams.get('filter');
    if (filter === 'immediate') {
      setSelectedAvailability('Immédiate');
      setShowFilters(true);
    } else if (filter === 'shortage') {
       // Ideally we'd set profession here, but shortage is a mix of professions. 
       // For now let's just show the filter panel so user can refine.
       setShowFilters(true);
    }
  }, [searchParams]);

  // Extract unique values for filters
  const professions = useMemo(() => {
    const unique = Array.from(new Set(mockTalents.map(t => t.profession)));
    return unique.sort();
  }, []);

  const countries = useMemo(() => {
    const unique = Array.from(new Set(mockTalents.flatMap(t => t.targetCountries)));
    return unique.sort();
  }, []);

  const availabilities = ['Immédiate', '1 mois', '2-3 mois'];

  // Filter talents
  const filteredTalents = useMemo(() => {
    return mockTalents.filter(talent => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          talent.firstName.toLowerCase().includes(query) ||
          talent.lastName.toLowerCase().includes(query) ||
          talent.profession.toLowerCase().includes(query) ||
          talent.skills.some(s => s.toLowerCase().includes(query)) ||
          talent.currentCountry.toLowerCase().includes(query);
        
        if (!matchesSearch) return false;
      }

      // Profession filter
      if (selectedProfession !== 'all' && talent.profession !== selectedProfession) {
        return false;
      }

      // Country filter
      if (selectedCountry !== 'all' && !talent.targetCountries.includes(selectedCountry)) {
        return false;
      }

      // Availability filter
      if (selectedAvailability !== 'all' && talent.availability !== selectedAvailability) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedProfession, selectedCountry, selectedAvailability]);

  const activeFiltersCount = [
    selectedProfession !== 'all',
    selectedCountry !== 'all',
    selectedAvailability !== 'all'
  ].filter(Boolean).length;

  const resetFilters = () => {
    setSelectedProfession('all');
    setSelectedCountry('all');
    setSelectedAvailability('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 mb-8 text-white">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-6 h-6" />
            <span className="font-semibold">Talents Vérifiés</span>
          </div>
          <h1 className="text-3xl font-bold mb-3">
            Pool de Talents Internationaux Prêts à l'Emploi
          </h1>
          <p className="text-blue-100 text-lg">
            Accédez à des profils vérifiés (vidéo, téléphone, tests techniques) pour vos métiers en tension. 
            Gagnez du temps et de l'argent avec des talents immédiatement disponibles.
          </p>
          <div className="flex gap-4 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Vérification vidéo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Entretien téléphonique</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Tests spécifiques</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Rechercher par métier, compétence, nom, pays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11"
            />
          </div>

          {/* Filter toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtres
            {activeFiltersCount > 0 && (
              <Badge variant="default" className="ml-1">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Métier
                </label>
                <Select value={selectedProfession} onValueChange={setSelectedProfession}>
                  <SelectTrigger>
                    <SelectValue placeholder="Tous les métiers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les métiers</SelectItem>
                    {professions.map((profession) => (
                      <SelectItem key={profession} value={profession}>
                        {profession}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pays ciblé
                </label>
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger>
                    <SelectValue placeholder="Tous les pays" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les pays</SelectItem>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Disponibilité
                </label>
                <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    {availabilities.map((availability) => (
                      <SelectItem key={availability} value={availability}>
                        {availability}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {activeFiltersCount > 0 && (
              <div className="mt-4 flex justify-end">
                <Button variant="ghost" onClick={resetFilters} className="gap-2">
                  <X className="w-4 h-4" />
                  Réinitialiser les filtres
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-semibold text-gray-900">
            {filteredTalents.length} {filteredTalents.length === 1 ? 'talent trouvé' : 'talents trouvés'}
          </h2>
          <p className="text-sm text-gray-600">
            Tous les profils sont vérifiés et validés par nos équipes
          </p>
        </div>
      </div>

      {/* Results grid */}
      {filteredTalents.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTalents.map((talent) => (
            <TalentCard key={talent.id} talent={talent} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Aucun talent trouvé</h3>
            <p className="text-gray-600 mb-4">
              Essayez de modifier vos critères de recherche ou filtres
            </p>
            <Button onClick={resetFilters} variant="outline">
              Réinitialiser la recherche
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
