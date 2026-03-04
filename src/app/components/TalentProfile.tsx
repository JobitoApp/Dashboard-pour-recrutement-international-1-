import { useParams, Link } from 'react-router';
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Globe,
  Calendar,
  CheckCircle2,
  Mail,
  Phone,
  GraduationCap,
  Award,
  DollarSign,
  Video,
  FileCheck,
  MessageSquare,
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { mockTalents } from '../data/talents';

export function TalentProfile() {
  const { id } = useParams();
  const talent = mockTalents.find((t) => t.id === id);

  if (!talent) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <h2 className="font-semibold text-gray-900 mb-2">Profil non trouvé</h2>
          <p className="text-gray-600 mb-4">Le talent que vous recherchez n'existe pas.</p>
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la recherche
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const allVerified = Object.values(talent.verifications).every((v) => v);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-slate-50 min-h-screen">
      {/* Back button */}
      <div className="mb-6">
        <Link to="/">
          <Button variant="ghost" className="gap-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50">
            <ArrowLeft className="w-4 h-4" />
            Retour au Dashboard
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column - Profile card */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 border-t-4 border-t-blue-600 shadow-md">
            <CardContent className="p-6">
              {/* Photo and basic info */}
              <div className="text-center mb-6">
                <div className="relative inline-block mb-4">
                  <img
                    src={talent.photo}
                    alt={`${talent.firstName} ${talent.lastName}`}
                    className="w-32 h-32 rounded-full object-cover ring-4 ring-white shadow-lg mx-auto"
                  />
                  {allVerified && (
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 p-2 rounded-full ring-4 ring-white shadow-sm" title="Identité et compétences vérifiées">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  {talent.firstName} {talent.lastName}
                </h1>
                <p className="text-blue-700 font-semibold mb-4 text-lg">{talent.profession}</p>
                <Badge
                  variant={talent.availability === 'Immédiate' ? 'default' : 'secondary'}
                  className={
                    talent.availability === 'Immédiate'
                      ? 'bg-amber-400 text-amber-950 hover:bg-amber-500 border-none px-3 py-1 text-xs font-bold'
                      : 'bg-slate-100 text-slate-600'
                  }
                >
                  <Calendar className="w-3 h-3 mr-1.5" />
                  DISPONIBLE : {talent.availability.toUpperCase()}
                </Badge>
              </div>

              {/* Quick info */}
              <div className="space-y-4 mb-8 text-sm bg-slate-50 p-4 rounded-lg border border-slate-100">
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-100 shadow-sm"><MapPin className="w-4 h-4 text-blue-500" /></div>
                  <span className="font-medium">{talent.currentCountry}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-100 shadow-sm"><Briefcase className="w-4 h-4 text-blue-500" /></div>
                  <span className="font-medium">{talent.experience} ans d'expérience</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-100 shadow-sm"><DollarSign className="w-4 h-4 text-blue-500" /></div>
                  <span className="font-medium">{talent.salary}</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button className="w-full gap-2 bg-blue-900 hover:bg-blue-800 shadow-lg shadow-blue-900/20 font-semibold py-6" size="lg">
                  <Mail className="w-5 h-5" />
                  Contacter ce talent
                </Button>
                <Button variant="outline" className="w-full gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 py-6 font-medium">
                  <Phone className="w-5 h-5" />
                  Demander un entretien
                </Button>
              </div>

              {/* Verification status */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                   <ShieldCheck className="w-5 h-5 text-green-600" />
                   Vérifications effectuées
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-green-50 border border-green-100">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-900 font-medium">Identité vérifiée (Passeport)</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-green-50 border border-green-100">
                     <Video className="w-5 h-5 text-green-600 flex-shrink-0" />
                     <span className="text-green-900 font-medium">Entretien vidéo réalisé</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-green-50 border border-green-100">
                     <FileCheck className="w-5 h-5 text-green-600 flex-shrink-0" />
                     <span className="text-green-900 font-medium">Diplômes authentifiés</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-green-50 border border-green-100">
                     <MessageSquare className="w-5 h-5 text-green-600 flex-shrink-0" />
                     <span className="text-green-900 font-medium">Test technique validé</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-400 text-center">
                  Dernière mise à jour le {new Date(talent.verifiedDate).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column - Detailed info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>À propos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{talent.summary}</p>
            </CardContent>
          </Card>

          {/* Target Countries */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Pays ciblés pour mobilité
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {talent.targetCountries.map((country) => (
                  <Badge key={country} variant="secondary" className="text-sm px-3 py-1">
                    {country}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Compétences</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {talent.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="text-sm px-3 py-1 bg-blue-50 border-blue-200 text-blue-700"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Languages */}
          <Card>
            <CardHeader>
              <CardTitle>Langues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {talent.languages.map((lang) => (
                  <div
                    key={lang.language}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="font-medium text-gray-900">{lang.language}</span>
                    <Badge variant="secondary">{lang.level}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Formation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{talent.education}</p>
            </CardContent>
          </Card>

          {/* Certifications */}
          {talent.certifications.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {talent.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Preferred Sectors */}
          <Card>
            <CardHeader>
              <CardTitle>Secteurs préférés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {talent.preferredSectors.map((sector) => (
                  <Badge key={sector} variant="secondary" className="text-sm px-3 py-1">
                    {sector}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
