import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  CheckCircle2, 
  Globe, 
  Wrench, 
  PhoneCall, 
  MessageCircle, 
  Sparkles,
  ChevronRight,
  Search
} from 'lucide-react';
import { mockTalents, Talent } from '../data/talents';
import { DashboardTalentCard } from './DashboardTalentCard';
import { Button } from './ui/button';
import { Link } from 'react-router';

const getFlag = (country: string) => {
  const flags: Record<string, string> = {
    'Maroc': '🇲🇦',
    'Tunisie': '🇹🇳',
    'Algérie': '🇩🇿',
    'Sénégal': '🇸🇳',
    'Côte d\'Ivoire': '🇨🇮',
    'France': '🇫🇷',
    'Belgique': '🇧🇪',
    'Suisse': '🇨🇭',
    'Canada': '🇨🇦',
    'Allemagne': '🇩🇪',
    'Espagne': '🇪🇸',
    'Portugal': '🇵🇹',
    'Roumanie': '🇷🇴',
    'Qatar': '🇶🇦',
    'Pays-Bas': '🇳🇱',
    'Luxembourg': '🇱🇺',
    'Royaume-Uni': '🇬🇧',
    'Norvège': '🇳🇴',
  };
  return flags[country] || '🌍';
};

const Section = ({ title, icon: Icon, talents, link, badge }: { title: string, icon?: any, talents: Talent[], link?: string, badge?: string }) => (
  <div className="mb-10">
    <div className="flex items-center justify-between px-6 mb-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
          {Icon && <Icon className="w-5 h-5 text-blue-600" />}
        </div>
        <div>
           <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
             {title}
             {badge && <span className="bg-amber-100 text-amber-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wide font-bold">{badge}</span>}
           </h2>
           <p className="text-sm text-slate-500 font-medium">
             {talents.length} candidats disponibles
           </p>
        </div>
      </div>
      {link && (
        <Link to={link} className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
          Voir tout <ChevronRight className="w-4 h-4 ml-1" />
        </Link>
      )}
    </div>
    
    <div className="flex overflow-x-auto pb-8 px-6 gap-5 snap-x snap-mandatory scrollbar-hide -mx-4 md:mx-0 md:px-0 scroll-smooth">
      {talents.map((talent) => (
        <div key={talent.id} className="snap-center shrink-0 first:pl-2 last:pr-2">
          <DashboardTalentCard talent={{...talent, currentCountry: getFlag(talent.currentCountry)}} />
        </div>
      ))}
    </div>
  </div>
);

export function Dashboard() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  // Filter Logic
  const immediateTalents = mockTalents.filter(t => t.availability === 'Immédiate');
  const verifiedTalents = mockTalents.filter(t => Object.values(t.verifications).every(v => v));
  const shortageTalents = mockTalents.filter(t => ['Infirmier diplômé d\'État', 'Électricien industriel', 'Soudeur TIG/MIG', 'Plombier-chauffagiste', 'Mécanicien poids lourds'].includes(t.profession));
  const frenchTalents = mockTalents.filter(t => t.languages.some(l => l.language === 'Français' && ['Natif', 'C1', 'C2'].includes(l.level)));
  const newTalents = [...mockTalents].sort((a, b) => new Date(b.verifiedDate).getTime() - new Date(a.verifiedDate).getTime()).slice(0, 5);
  
  // Apply Quick Filter if active
  const getFilteredList = () => {
    switch (activeFilter) {
      case 'immediate': return immediateTalents;
      case 'verified': return verifiedTalents;
      case 'mobility': return mockTalents; // Assuming all are mobile for now
      case 'shortage': return shortageTalents;
      default: return mockTalents;
    }
  };

  return (
    <div className="pb-24 pt-0 bg-slate-50 min-h-screen">
       {/* Hero / Value Prop Banner */}
       <div className="bg-slate-900 text-white px-6 py-8 mb-8">
          <div className="max-w-4xl">
             <div className="flex items-center gap-2 mb-3">
               <span className="bg-blue-600 text-xs font-bold px-2 py-0.5 rounded text-white tracking-wider">ENTREPRISES</span>
               <div className="h-px bg-slate-700 flex-1"></div>
             </div>
             <h1 className="text-3xl font-bold mb-3 tracking-tight">
               Recrutez des talents internationaux <span className="text-blue-400">déjà vérifiés</span>.
             </h1>
             <p className="text-slate-300 text-lg mb-6 max-w-2xl leading-relaxed">
               Ne perdez plus de temps. Accédez à un pool de candidats validés : identité, vidéo, entretien technique et disponibilité confirmée.
             </p>
             <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-400">
               <div className="flex items-center gap-2">
                 <div className="bg-green-500/20 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-400" /></div>
                 Identité vérifiée
               </div>
               <div className="flex items-center gap-2">
                 <div className="bg-blue-500/20 p-1 rounded-full"><PhoneCall className="w-4 h-4 text-blue-400" /></div>
                 Entretien réalisé
               </div>
               <div className="flex items-center gap-2">
                 <div className="bg-purple-500/20 p-1 rounded-full"><Globe className="w-4 h-4 text-purple-400" /></div>
                 Mobilité validée
               </div>
             </div>
          </div>
       </div>

      {/* Quick Filters */}
      <div className="flex overflow-x-auto gap-3 px-4 mb-8 scrollbar-hide py-2 sticky top-16 bg-gray-50/95 backdrop-blur z-30 -mx-4 md:mx-0 md:px-0 border-b border-gray-100">
        <Button 
          variant={activeFilter === 'immediate' ? 'default' : 'outline'} 
          className={`rounded-full whitespace-nowrap ${activeFilter === 'immediate' ? 'bg-blue-900 text-white' : 'bg-white border-gray-200 text-gray-700 shadow-sm'}`}
          onClick={() => setActiveFilter(activeFilter === 'immediate' ? null : 'immediate')}
        >
          <Zap className={`w-4 h-4 mr-2 ${activeFilter === 'immediate' ? 'text-yellow-400' : 'text-yellow-500'}`} />
          Disponible immédiatement
        </Button>
        <Button 
          variant={activeFilter === 'verified' ? 'default' : 'outline'} 
          className={`rounded-full whitespace-nowrap ${activeFilter === 'verified' ? 'bg-blue-900 text-white' : 'bg-white border-gray-200 text-gray-700 shadow-sm'}`}
          onClick={() => setActiveFilter(activeFilter === 'verified' ? null : 'verified')}
        >
          <CheckCircle2 className={`w-4 h-4 mr-2 ${activeFilter === 'verified' ? 'text-green-400' : 'text-green-500'}`} />
          Profils vérifiés
        </Button>
        <Button 
          variant={activeFilter === 'mobility' ? 'default' : 'outline'} 
          className={`rounded-full whitespace-nowrap ${activeFilter === 'mobility' ? 'bg-blue-900 text-white' : 'bg-white border-gray-200 text-gray-700 shadow-sm'}`}
          onClick={() => setActiveFilter(activeFilter === 'mobility' ? null : 'mobility')}
        >
          <Globe className="w-4 h-4 mr-2 text-blue-500" />
          Prêts mobilité internationale
        </Button>
        <Button 
          variant={activeFilter === 'shortage' ? 'default' : 'outline'} 
          className={`rounded-full whitespace-nowrap ${activeFilter === 'shortage' ? 'bg-blue-900 text-white' : 'bg-white border-gray-200 text-gray-700 shadow-sm'}`}
          onClick={() => setActiveFilter(activeFilter === 'shortage' ? null : 'shortage')}
        >
          <Wrench className="w-4 h-4 mr-2 text-orange-500" />
          Métiers en tension
        </Button>
      </div>

      {/* Sections */}
      {activeFilter ? (
        <Section title="Résultats du filtre" icon={Search} talents={getFilteredList()} />
      ) : (
        <>
          <Section 
            title="Talents disponibles immédiatement" 
            badge="PRIORITAIRE"
            icon={Zap} 
            talents={immediateTalents} 
            link="/explorer?filter=immediate"
          />
          
          <Section 
            title="Profils vérifiés et validés" 
            badge="TRUST"
            icon={CheckCircle2} 
            talents={verifiedTalents}
            link="/explorer?filter=verified"
          />
          
          <Section 
            title="Métiers en tension" 
            badge="BTP & INDUSTRIE"
            icon={Wrench} 
            talents={shortageTalents}
            link="/explorer?filter=shortage"
          />
          
          <Section 
            title="Profils francophones" 
            icon={MessageCircle} 
            talents={frenchTalents}
            link="/explorer?filter=french"
          />
          
          <Section 
            title="Nouveaux talents" 
            badge="NEW"
            icon={Sparkles} 
            talents={newTalents}
            link="/explorer?sort=newest"
          />
        </>
      )}
    </div>
  );
}
