import { Link } from 'react-router';
import { MapPin, Briefcase, CheckCircle2, Globe, Unlock, Star, PhoneCall, Video, ShieldCheck, UserCheck } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Talent } from '../data/talents';
import { motion } from 'motion/react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface DashboardTalentCardProps {
  talent: Talent;
}

export function DashboardTalentCard({ talent }: DashboardTalentCardProps) {
  const allVerified = Object.values(talent.verifications).every(v => v);

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md min-w-[300px] w-[300px] flex flex-col overflow-hidden relative transition-all duration-300"
    >
      {/* Top Banner / Cover */}
      <div className="h-24 bg-gradient-to-r from-slate-800 to-blue-900 relative">
        <div className="absolute top-3 right-3 flex gap-2">
          {talent.availability === 'Immédiate' && (
             <Badge className="bg-amber-400 text-amber-950 hover:bg-amber-500 border-none px-2 py-0.5 text-[10px] font-bold shadow-sm flex items-center gap-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-700"></span>
              </span>
              DISPONIBLE
            </Badge>
          )}
        </div>
      </div>

      {/* Profile Image & Main Info */}
      <div className="px-5 pb-5 -mt-12 flex flex-col flex-1 relative z-10">
        <div className="flex justify-between items-end mb-3">
          <div className="relative">
            <img
              src={talent.photo}
              alt={`${talent.firstName} ${talent.lastName}`}
              className="w-24 h-24 rounded-xl object-cover ring-4 ring-white shadow-md bg-white"
            />
            {allVerified && (
              <div className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-1.5 ring-2 ring-white shadow-sm" title="Profil 100% Vérifié">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          
          {/* Trust Badges - Mini */}
          <div className="flex flex-col gap-1.5 items-end mb-1">
             <div className="flex items-center gap-1 text-[10px] font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                <UserCheck className="w-3 h-3 text-blue-600" />
                <span>Identité</span>
             </div>
             <div className="flex items-center gap-1 text-[10px] font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                <Video className="w-3 h-3 text-blue-600" />
                <span>Vidéo</span>
             </div>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="font-bold text-gray-900 truncate text-lg leading-tight mb-1">
            {talent.profession}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
             <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {talent.currentCountry}</span>
             <span className="text-gray-300">•</span>
             <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {talent.experience} ans</span>
          </div>
        </div>

        {/* Mobility Pill */}
        <div className="bg-blue-50/50 rounded-lg p-3 mb-4 border border-blue-100/50">
           <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 mb-2">
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>Mobilité validée vers :</span>
           </div>
           <div className="flex flex-wrap gap-1.5">
              {talent.targetCountries.slice(0, 3).map(country => (
                <span key={country} className="px-2 py-0.5 bg-white border border-blue-100 text-blue-700 text-[10px] font-medium rounded shadow-sm">
                  {country}
                </span>
              ))}
              {talent.targetCountries.length > 3 && (
                <span className="px-1.5 py-0.5 text-blue-400 text-[10px] font-medium">+ {talent.targetCountries.length - 3}</span>
              )}
           </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100">
          <Link to={`/talent/${talent.id}`}>
            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/10 group h-10 rounded-lg font-medium">
              <Unlock className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform text-blue-400" />
              Voir le profil complet
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
