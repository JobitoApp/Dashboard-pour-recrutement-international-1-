import { Link } from 'react-router';
import { MapPin, Briefcase, CheckCircle2, Globe, Calendar, Video, UserCheck, ShieldCheck } from 'lucide-react';
import { Badge } from './ui/badge';
import { Talent } from '../data/talents';

interface TalentCardProps {
  talent: Talent;
}

export function TalentCard({ talent }: TalentCardProps) {
  const allVerified = Object.values(talent.verifications).every(v => v);

  return (
    <Link to={`/talent/${talent.id}`}>
      <div className="bg-white rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-200 overflow-hidden group h-full flex flex-col relative">
        {/* Availability Badge Overlay */}
        {talent.availability === 'Immédiate' && (
           <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-amber-400 text-amber-950 hover:bg-amber-500 border-none px-2 py-0.5 text-[10px] font-bold shadow-sm">
                DISPONIBLE
              </Badge>
           </div>
        )}

        <div className="p-6 flex-1">
          {/* Header with photo and basic info */}
          <div className="flex gap-4 mb-4">
            <div className="relative">
               <img
                 src={talent.photo}
                 alt={`${talent.firstName} ${talent.lastName}`}
                 className="w-20 h-20 rounded-xl object-cover ring-2 ring-gray-100"
               />
               {allVerified && (
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-1 ring-2 ring-white">
                     <ShieldCheck className="w-3 h-3 text-white" />
                  </div>
               )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex flex-col">
                <h3 className="font-bold text-gray-900 truncate text-lg">
                  {talent.firstName} {talent.lastName}
                </h3>
                <p className="text-blue-600 font-medium truncate">{talent.profession}</p>
                
                <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                   <div className="flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded">
                     <MapPin className="w-3.5 h-3.5" />
                     <span>{talent.currentCountry}</span>
                   </div>
                   <div className="flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded">
                     <Briefcase className="w-3.5 h-3.5" />
                     <span>{talent.experience} ans</span>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex gap-2 mb-4 pt-2 border-t border-gray-50">
             <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                <UserCheck className="w-3.5 h-3.5 text-green-600" />
                <span className="font-medium">Identité</span>
             </div>
             <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                <Video className="w-3.5 h-3.5 text-green-600" />
                <span className="font-medium">Vidéo</span>
             </div>
             <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                <span className="font-medium">Compétences</span>
             </div>
          </div>

          {/* Target countries */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-900 mb-2 uppercase tracking-wide">
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>Mobilité vers</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {talent.targetCountries.slice(0, 4).map((country) => (
                <span
                  key={country}
                  className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium border border-blue-100"
                >
                  {country}
                </span>
              ))}
              {talent.targetCountries.length > 4 && (
                <span className="px-2 py-1 bg-gray-50 text-gray-500 rounded-md text-xs font-medium border border-gray-100">
                  +{talent.targetCountries.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Skills */}
          <div className="mb-2">
            <div className="flex flex-wrap gap-1.5">
              {talent.skills.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 mt-auto">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
              Vérifié le {new Date(talent.verifiedDate).toLocaleDateString('fr-FR')}
            </span>
            <span className="text-blue-700 font-bold group-hover:underline">
              Voir le profil →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
