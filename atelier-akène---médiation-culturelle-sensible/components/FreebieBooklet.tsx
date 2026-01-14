
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Download, MessageCircle, Wind, Leaf } from 'lucide-react';

interface PageProps {
  number: number;
  children: React.ReactNode;
  bg?: string;
}

const Page: React.FC<PageProps> = ({ number, children, bg = "bg-akene-creamSoft" }) => (
  <div className={`relative aspect-[1/1.414] w-full max-w-2xl mx-auto ${bg} shadow-2xl p-12 md:p-16 lg:p-20 flex flex-col overflow-hidden border border-stone-100`}>
    {/* Abstract Background Shapes */}
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
      <div className="absolute top-[10%] right-[-10%] w-64 h-64 bg-akene-support/40 organic-blob"></div>
      <div className="absolute bottom-[-5%] left-[10%] w-48 h-48 bg-akene-green/20 organic-blob"></div>
    </div>
    
    <div className="relative z-10 flex flex-col h-full">
      {children}
    </div>
    
    {/* Page Number */}
    {number > 0 && (
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-stone-400 font-bold">
        — {number} —
      </div>
    )}
  </div>
);

const FreebieBooklet: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 8;

  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 0));

  const renderPage = () => {
    switch (currentPage) {
      case 0: // Couverture
        return (
          <Page number={0} bg="bg-white">
            <div className="flex flex-col items-center justify-center h-full text-center space-y-12">
              <div className="w-16 h-1 w-akene-terracotta bg-akene-terracotta"></div>
              <h1 className="text-4xl md:text-5xl font-serif italic text-akene-dark leading-tight">
                Le sensible, les histoires et la créativité en médiation culturelle
              </h1>
              <p className="text-xl font-serif text-stone-500 max-w-sm italic">
                Un regard pour nourrir le lien à soi, aux autres et au vivant
              </p>
              <div className="pt-24 space-y-2">
                <p className="font-title text-2xl text-akene-pink">Atelier Akène</p>
                <p className="text-[10px] uppercase tracking-[0.4em] text-stone-400 font-bold">Médiation sensible, culturelle et créative</p>
              </div>
            </div>
          </Page>
        );
      case 1: // Introduction
        return (
          <Page number={1}>
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-akene-terracotta mb-16">Introduction</h2>
            <h3 className="text-3xl font-serif italic text-akene-dark mb-10">Entrer en relation avant de transmettre</h3>
            <div className="space-y-6 text-stone-600 font-serif text-lg leading-relaxed">
              <p>Dans les expériences culturelles, il ne s’agit pas seulement de transmettre des contenus, des savoirs ou des messages.</p>
              <p>Il s’agit de faire vivre des expériences qui engagent la personne dans sa globalité : corps, émotions, pensée, imaginaire.</p>
              <p className="italic text-akene-dark font-bold pt-4">Il s’agit avant tout de rencontres.</p>
              <p>Rencontres avec un lieu, une œuvre, une histoire. Mais aussi rencontres avec soi-même, avec les autres, avec ce qui nous relie au monde vivant.</p>
              <p>Dès l’enfance, à l’adolescence, et tout au long de la vie, ces expériences façonnent notre manière d’habiter le monde.</p>
            </div>
          </Page>
        );
      case 2: // Le Sensible
        return (
          <Page number={2}>
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-akene-green mb-16">Le Sensible</h2>
            <h3 className="text-3xl font-serif italic text-akene-dark mb-10">Une porte d’entrée universelle</h3>
            <div className="space-y-6 text-stone-600 font-serif text-lg leading-relaxed">
              <p>Le sensible n’est pas réservé à l’enfance. Il est une dimension fondamentale de l’expérience humaine, quel que soit l’âge.</p>
              <p>Il se manifeste d’abord dans l’expérience : dans ce qui est ressenti, perçu, éprouvé, parfois sans mots. Dans une sensation, une émotion, une atmosphère, une présence.</p>
              <p className="text-akene-green font-bold">Ressentir, être touché, être ému, se sentir concerné : ce sont souvent ces moments-là qui ouvrent la disponibilité à la compréhension.</p>
              <p>Le sensible ne s’oppose pas au savoir. Il en est souvent le seuil.</p>
            </div>
            <div className="mt-auto opacity-10">
              <Wind className="w-24 h-24 text-akene-green" />
            </div>
          </Page>
        );
      case 3: // Les Histoires
        return (
          <Page number={3}>
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-akene-pink mb-16">Les Histoires</h2>
            <h3 className="text-3xl font-serif italic text-akene-dark mb-10">Relier l’intime et le collectif</h3>
            <div className="space-y-6 text-stone-600 font-serif text-lg leading-relaxed">
              <p>Les histoires accompagnent l’humanité depuis toujours. Elles traversent les âges, les cultures, les générations.</p>
              <p>Lorsqu’une personne est touchée par une histoire, ce n’est pas seulement sa pensée qui est mobilisée, mais aussi son monde émotionnel, son imaginaire, sa mémoire.</p>
              <p>C’est cet engagement émotionnel qui donne au récit une puissance particulière : il favorise une attention plus profonde et laisse une trace mnésique plus durable.</p>
              <div className="py-4 space-y-2">
                <p className="text-sm uppercase tracking-widest font-bold text-stone-400">Elles permettent :</p>
                <ul className="space-y-1 italic">
                  <li>— de se reconnaître</li>
                  <li>— de se projeter</li>
                  <li>— de donner du sens</li>
                </ul>
              </div>
            </div>
          </Page>
        );
      case 4: // La Créativité
        return (
          <Page number={4}>
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-akene-terracotta mb-16">La Créativité</h2>
            <h3 className="text-3xl font-serif italic text-akene-dark mb-10">Prolonger et intégrer l’expérience</h3>
            <div className="space-y-6 text-stone-600 font-serif text-lg leading-relaxed">
              <p className="text-2xl italic text-akene-terracotta">Créer n’est pas produire un résultat. Créer, c’est s’approprier une expérience.</p>
              <p>La créativité permet de prolonger l’expérience vécue, de lui donner une forme, une continuité. Par le geste, la matière, le dessin ou l’écriture, ce qui a été ressenti trouve un chemin pour se déposer.</p>
              <p>À tous les âges, ces temps de création offrent un espace de ralentissement et un temps d’appropriation personnelle.</p>
              <p>Elle permet à l’expérience culturelle de ne pas rester extérieure, mais de devenir intérieurement signifiante.</p>
            </div>
          </Page>
        );
      case 5: // Monde Vivant
        return (
          <Page number={5}>
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-akene-forest mb-16">Reliance</h2>
            <h3 className="text-3xl font-serif italic text-akene-dark mb-10">Relier les personnes au monde et au vivant</h3>
            <div className="space-y-8 text-stone-600 font-serif text-lg leading-relaxed">
              <p>Ces expériences n'ouvrent pas seulement des savoirs, elles ouvrent avant tout des espaces de relation.</p>
              <div className="grid gap-4">
                <div className="p-4 bg-white/40 rounded-xl border-l-2 border-akene-forest">
                  <span className="font-bold text-akene-dark">Relation à soi</span>, en développant l’écoute et l’attention.
                </div>
                <div className="p-4 bg-white/40 rounded-xl border-l-2 border-akene-pink">
                  <span className="font-bold text-akene-dark">Relation aux autres</span>, en partageant une expérience commune.
                </div>
                <div className="p-4 bg-white/40 rounded-xl border-l-2 border-akene-orange">
                  <span className="font-bold text-akene-dark">Relation au monde vivant</span>, en retrouvant le sentiment d’appartenance.
                </div>
              </div>
              <p className="italic">Ce lien ne se décrète pas. Il se vit dans l’attention portée à ce qui est là, ici et maintenant.</p>
            </div>
          </Page>
        );
      case 6: // Pourquoi aujourd'hui
        return (
          <Page number={6}>
            <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-stone-400 mb-16">Perspective</h2>
            <h3 className="text-3xl font-serif italic text-akene-dark mb-10">Pourquoi ces approches comptent aujourd’hui</h3>
            <div className="space-y-6 text-stone-600 font-serif text-lg leading-relaxed">
              <p>Dans un monde complexe et fragmenté, ces expériences soutiennent une meilleure connexion à soi-même et des relations plus conscientes.</p>
              <p className="text-akene-terracotta italic font-bold text-xl">Elles offrent l’occasion de semer des graines.</p>
              <p>Des graines de questionnement, de sensibilité, de conscience. Certaines germeront rapidement. D’autres prendront du temps.</p>
              <p>Mais toutes participent à construire une capacité plus profonde à comprendre, ressentir, relier et prendre soin.</p>
            </div>
          </Page>
        );
      case 7: // Conclusion & Signature
        return (
          <Page number={7} bg="bg-white">
            <div className="flex flex-col h-full space-y-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-akene-pink">Conclusion</h2>
              <div className="space-y-6 text-stone-600 font-serif text-lg leading-relaxed">
                <p>Ces approches sensibles ne remplacent pas les formes existantes de médiation. Elles viennent les enrichir, les approfondir, les élargir.</p>
                <p>Des espaces où l’on peut ralentir, ressentir, faire des liens, laisser une trace intérieure.</p>
                <p className="text-2xl font-title text-akene-pink pt-4">Elles ne cherchent pas à convaincre. Elles invitent à vivre.</p>
              </div>
              
              <div className="mt-auto pt-10 border-t border-stone-100 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-akene-terracotta text-white rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-akene-dark font-serif italic">Imaginer une collaboration</h4>
                    <p className="text-sm text-stone-500 font-serif italic">Rencontrons-nous pour en parler.</p>
                  </div>
                </div>
                <button className="w-full bg-akene-terracotta text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-akene-pink transition-all">
                  Échangeons autour de votre projet
                </button>
                <div className="text-center">
                  <p className="font-title text-2xl text-akene-pink">L'Atelier Akène</p>
                  <p className="text-[10px] uppercase tracking-widest text-stone-400">www.atelier-akene.fr</p>
                </div>
              </div>
            </div>
          </Page>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-stone-900/90 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8">
      {/* Controls */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6">
        <button onClick={onClose} className="text-white/60 hover:text-white flex items-center gap-2 group transition-colors">
          <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Fermer</span>
        </button>
        <div className="flex items-center gap-4">
          <button className="text-white/60 hover:text-white p-2 bg-white/10 rounded-full transition-colors">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative w-full max-w-2xl flex items-center group">
        {/* Navigation Buttons */}
        <button 
          onClick={prevPage} 
          disabled={currentPage === 0}
          className="absolute -left-16 lg:-left-24 text-white/40 hover:text-white disabled:opacity-0 transition-all p-4"
        >
          <ChevronLeft className="w-12 h-12" />
        </button>
        
        <div className="w-full animate-in fade-in zoom-in duration-500">
          {renderPage()}
        </div>

        <button 
          onClick={nextPage} 
          disabled={currentPage === totalPages - 1}
          className="absolute -right-16 lg:-right-24 text-white/40 hover:text-white disabled:opacity-0 transition-all p-4"
        >
          <ChevronRight className="w-12 h-12" />
        </button>
      </div>

      {/* Progress Dots */}
      <div className="mt-8 flex gap-3">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrentPage(i)}
            className={`w-2 h-2 rounded-full transition-all ${currentPage === i ? 'bg-akene-pink w-8' : 'bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default FreebieBooklet;
