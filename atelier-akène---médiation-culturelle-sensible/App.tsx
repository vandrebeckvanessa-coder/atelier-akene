
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FreebieBooklet from './components/FreebieBooklet';
import { 
  Leaf, 
  Palette, 
  MapPin, 
  Layers, 
  Sparkles,
  MessageCircle,
  Clock,
  CheckCircle2,
  ArrowRight,
  Wind,
  Waves,
  BookOpen
} from 'lucide-react';

const App: React.FC = () => {
  const [isBookletOpen, setIsBookletOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-akene-support selection:text-akene-dark">
      <Navbar />

      {/* DIGITAL BOOKLET MODAL */}
      {isBookletOpen && <FreebieBooklet onClose={() => setIsBookletOpen(false)} />}

      {/* BLOC 1: HERO */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-akene-creamSoft">
        <div className="absolute top-[15%] right-[5%] w-96 h-96 bg-akene-support/30 organic-blob -z-10 animate-float"></div>
        <div className="absolute bottom-[10%] left-[5%] w-64 h-64 bg-akene-green/10 organic-blob -z-10 animate-pulse"></div>
        <div className="absolute top-40 left-10 opacity-10 -z-10 select-none pointer-events-none">
          <Wind className="w-32 h-32 text-akene-terracotta" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 relative">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white text-akene-green text-xs font-bold uppercase tracking-widest border border-akene-green/20 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-akene-yellow animate-ping"></span>
              <span>Médiation culturelle sensible</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-serif leading-[1] text-akene-dark">
              Transformer les visites en <span className="font-title text-akene-pink block mt-2">expériences vivantes</span>
            </h1>
            
            <p className="text-xl font-serif italic text-stone-600 leading-relaxed max-w-lg">
              Atelier Akène conçoit des expériences de médiation sensibles et créatives pour les lieux culturels et scientifiques, à destination du jeune public.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <a href="#contact" className="bg-akene-terracotta text-white px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest hover:bg-akene-pink transition-all shadow-xl shadow-akene-pink/10 flex items-center justify-center gap-3 group">
                Parlons de votre projet
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => setIsBookletOpen(true)}
                className="bg-white/50 backdrop-blur-sm text-akene-dark border border-akene-support px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 group"
              >
                <BookOpen className="w-5 h-5 text-akene-pink group-hover:scale-110 transition-transform" />
                Découvrir l'Essai Poétique
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10 aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl border-[12px] border-white group">
              <img 
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800" 
                alt="Main d'enfant peignant" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-akene-terracotta/30 to-transparent"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 bg-akene-cream p-4 pb-12 rounded-lg shadow-xl border border-white rotate-6 hover:rotate-0 transition-transform duration-500 max-w-[200px] z-20 hidden md:block">
              <img src="https://images.unsplash.com/photo-1453749024858-4bca89bd9edc?auto=format&fit=crop&q=80&w=300" className="rounded-sm mb-4" />
              <p className="font-title text-akene-terracotta text-lg text-center leading-tight">La graine qui pousse</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 2: THE PROBLEM/CONTEXT */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[30%] h-[120%] bg-akene-cream/30 organic-blob -z-10 opacity-60"></div>
        <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
          <div className="inline-block px-6 py-2 bg-akene-orange/10 rounded-full text-akene-orange font-bold text-xs uppercase tracking-widest mb-4">L'enjeu</div>
          <h2 className="text-4xl md:text-5xl font-serif italic text-akene-dark leading-tight">
            ❝ L’expérience culturelle devient encore plus féconde lorsqu’elle engage le <span className="text-akene-green">sensible</span>, le <span className="text-akene-terracotta">corps</span> et la <span className="text-akene-pink">création</span>. ❞
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 text-left pt-8">
            <p className="text-lg font-serif text-stone-600 leading-relaxed italic border-l-2 border-akene-orange pl-8">
              Dans un monde saturé d’écrans et de rythmes rapides, proposer de véritables expériences capables de laisser une trace devient central pour les lieux culturels.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Il ne s'agit pas de "transmettre plus", mais de <strong className="text-akene-dark">semer autrement</strong>. Pour que la visite ne soit plus consommée, mais vécue, ressentie et intégrée.
            </p>
          </div>
        </div>
      </section>

      {/* BLOC 3: VISION / PILLARS */}
      <section id="vision" className="py-32 bg-akene-creamSoft scroll-mt-header relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center space-y-4">
            <h2 className="text-5xl font-serif text-akene-dark">Une médiation fondée sur le senti</h2>
            <div className="font-title text-3xl text-akene-pink">Accompagner le vivant</div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 mb-24">
            <div className="group bg-white p-12 rounded-[50px] shadow-sm hover:shadow-xl transition-all duration-500 border border-akene-support/50">
              <div className="w-16 h-16 bg-akene-green/10 text-akene-green rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Leaf className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-serif mb-6 text-akene-dark italic">Le sensible</h3>
              <p className="text-stone-600 leading-relaxed text-lg font-serif">
                Mobiliser les sens et l’attention pour favoriser une <strong>présence réelle</strong>. Ouvrir un autre rapport aux œuvres et aux lieux par l'émotion et le corps.
              </p>
              <div className="mt-8 h-1 w-20 bg-akene-orange rounded-full opacity-30 group-hover:w-full transition-all duration-700"></div>
            </div>
            
            <div className="group bg-white p-12 rounded-[50px] shadow-sm hover:shadow-xl transition-all duration-500 border border-akene-support/50">
              <div className="w-16 h-16 bg-akene-terracotta/10 text-akene-terracotta rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Palette className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-serif mb-6 text-akene-dark italic">La création</h3>
              <p className="text-stone-600 leading-relaxed text-lg font-serif">
                Le prolongement de l'expérience par la main. Permettre aux enfants de s’approprier ce qu’ils ont rencontré pour en laisser une <span className="text-akene-pink italic">trace personnelle</span>.
              </p>
              <div className="mt-8 h-1 w-20 bg-akene-pink rounded-full opacity-30 group-hover:w-full transition-all duration-700"></div>
            </div>
          </div>

          <div className="bg-akene-terracotta rounded-[60px] p-12 lg:p-24 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 organic-blob -mr-40 -mt-40 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-akene-yellow/20 organic-blob -ml-40 -mb-40 blur-3xl"></div>
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-5xl lg:text-6xl font-serif mb-8 italic leading-tight">❝ Semer plutôt que remplir ❞</h3>
                <p className="text-xl text-akene-cream/90 leading-relaxed mb-10 font-serif italic">
                  Chaque atelier est une graine. On ne plaque pas un savoir, on sème quelque chose qui pousse, qui mûrit et qui transforme subtilement le visiteur.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {['Émerveillement', 'Émotion', 'Lien au vivant', 'Trace intérieure', 'Temps lent', 'Corps'].map((seed) => (
                  <div key={seed} className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20">
                    <Sparkles className="w-4 h-4 text-akene-yellow" />
                    <span className="text-sm font-bold uppercase tracking-widest">{seed}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FREEBIE CTA SECTION */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-akene-cream rounded-[60px] p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-12 border border-akene-support/20 shadow-xl">
             <div className="lg:w-1/3 w-48 relative">
                <div className="aspect-[1/1.414] bg-white shadow-2xl rounded-sm p-4 border border-stone-100 rotate-[-5deg] transform hover:rotate-0 transition-transform duration-500">
                   <div className="h-full border border-akene-support/30 p-4 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-8 h-0.5 bg-akene-terracotta"></div>
                      <p className="font-serif italic text-xs text-akene-dark">Le sensible, les histoires et la créativité</p>
                      <div className="pt-8">
                         <p className="font-title text-akene-pink">Akène</p>
                      </div>
                   </div>
                </div>
             </div>
             <div className="lg:w-2/3 space-y-6">
                <div className="inline-block px-4 py-1 bg-white rounded-full text-[10px] font-bold uppercase tracking-widest text-akene-terracotta">Ressource gratuite</div>
                <h3 className="text-4xl font-serif italic text-akene-dark leading-tight">Plongez dans l'approche Akène avec notre livret d'introduction</h3>
                <p className="text-stone-600 font-serif text-lg italic">
                  Un essai poétique de 8 pages pour explorer comment le sensible et le récit nourrissent le lien au vivant.
                </p>
                <button 
                  onClick={() => setIsBookletOpen(true)}
                  className="bg-akene-dark text-white px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-akene-pink transition-all shadow-lg flex items-center gap-3"
                >
                  Lire le livret numérique
                  <BookOpen className="w-4 h-4" />
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* BLOC 4: OFFERS */}
      <section id="offres" className="py-32 bg-white scroll-mt-header">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <div className="text-akene-blue font-title text-3xl">Nos collaborations</div>
              <h2 className="text-5xl font-serif text-akene-dark italic leading-tight">Des projets co-construits avec vos équipes</h2>
            </div>
            <p className="text-xl text-stone-500 font-serif max-w-md italic">
              Nous adaptons chaque format à votre lieu, vos publics et vos intentions pédagogiques.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {[
              { 
                icon: <Clock className="w-8 h-8" />, 
                color: 'akene-blue',
                title: 'Temps ponctuels', 
                desc: 'Ateliers, parcours ou exploration sur une séance unique, une journée ou un week-end thématique.',
                tag: 'Séance'
              },
              { 
                icon: <Layers className="w-8 h-8" />, 
                color: 'akene-terracotta',
                title: 'Parcours & Cycles', 
                desc: 'Conception de cycles de séances pour un approfondissement progressif et une appropriation durable.',
                tag: 'Accompagnement',
                featured: true
              },
              { 
                icon: <Sparkles className="w-8 h-8" />, 
                color: 'akene-yellow',
                title: 'Sur mesure', 
                desc: 'Co-construction de dispositifs spécifiques, accompagnement de projets transversaux et réflexion sur l’accueil.',
                tag: 'Conseil'
              }
            ].map((offer, idx) => (
              <div key={idx} className={`flex flex-col p-10 rounded-[50px] border transition-all duration-500 group ${offer.featured ? 'bg-akene-cream border-akene-terracotta/20 shadow-xl scale-105 z-10' : 'bg-stone-50 border-stone-100 hover:bg-white hover:shadow-lg'}`}>
                <div className={`text-${offer.color} mb-8 group-hover:scale-110 transition-transform`}>{offer.icon}</div>
                <h3 className="text-2xl font-bold text-akene-dark mb-4">{offer.title}</h3>
                <p className="text-stone-600 mb-8 flex-grow leading-relaxed font-serif text-lg">{offer.desc}</p>
                <div className={`text-[10px] font-bold uppercase tracking-[0.3em] opacity-60`}>{offer.tag}</div>
              </div>
            ))}
          </div>

          {/* Bibliocreatif Focus */}
          <div className="bg-akene-dark text-white rounded-[60px] p-12 lg:p-20 relative overflow-hidden group">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-akene-blue/20 organic-blob -z-0 opacity-40"></div>
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="space-y-8">
                <div className="inline-block px-4 py-1 border border-akene-support/30 rounded-full text-xs font-bold uppercase tracking-widest text-akene-support">Cœur de métier</div>
                <h3 className="text-4xl lg:text-5xl font-serif italic">Les dispositifs bibliocréatifs</h3>
                <p className="text-stone-300 text-xl font-serif leading-relaxed italic">
                  Le récit ouvre l'expérience, le lieu devient un espace à habiter, et la création permet d'ancrer durablement ce qui a été vécu.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Exploration par le récit', 'Manipulation sensible', 'Adaptation tout âge', 'Immersion narrative'].map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-stone-400">
                      <CheckCircle2 className="w-5 h-5 text-akene-orange" />
                      <span className="text-sm font-bold uppercase tracking-widest text-white/80">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="aspect-square rounded-[40px] overflow-hidden border-8 border-white/5 relative group-hover:rotate-1 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1544924799-59894415720b?auto=format&fit=crop&q=80&w=800" 
                  alt="Livres et création" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-akene-dark/20 group-hover:bg-transparent transition-colors"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 5: PUBLIC & PLACES */}
      <section id="publics" className="py-32 bg-akene-cream scroll-mt-header relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white -z-0 rounded-l-[200px] hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-5xl font-serif text-akene-dark italic leading-tight">Pour les lieux qui accueillent le vivant</h2>
                <div className="sketchy-border w-40"></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  'Musées & Patrimoine', 'Sites Nature & Zoos', 'Médiathèques', 'Centres de sciences', 'Lieux d’interprétation', 'Collectivités'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 p-5 bg-white rounded-[25px] shadow-sm hover:shadow-md transition-shadow group">
                    <div className="w-10 h-10 bg-akene-creamSoft text-akene-orange rounded-full flex items-center justify-center group-hover:bg-akene-orange group-hover:text-white transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-akene-dark font-bold text-sm uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="p-8 bg-akene-support/30 rounded-[40px] border border-akene-support relative overflow-hidden">
                <div className="absolute top-[-20px] right-[-20px] opacity-10">
                  <Waves className="w-24 h-24 text-akene-terracotta" />
                </div>
                <div className="flex items-center gap-4 text-akene-terracotta font-bold text-sm uppercase tracking-widest mb-4">
                  <MapPin className="w-5 h-5" />
                  Territoires
                </div>
                <p className="text-stone-700 font-serif text-lg italic">
                  Nous intervenons principalement en <strong>Charente-Maritime, Charente et Gironde</strong>. D’autres territoires possibles selon projets.
                </p>
              </div>
            </div>
            
            <div className="space-y-12">
              <h2 className="text-5xl font-serif text-akene-dark italic text-right lg:text-left">Publics & contextes</h2>
              
              <div className="space-y-6">
                {[
                  { title: 'Enfants & Ados', desc: 'Cœur de cible des dispositifs bibliocréatifs et sensibles.', color: 'akene-forest' },
                  { title: 'Familles & Liens', desc: 'Temps partagés pour favoriser l’intergénérationnel et le récit commun.', color: 'akene-pink' },
                  { title: 'Scolaires & Groupes', desc: 'Projets pédagogiques incarnés intégrés aux programmes.', color: 'akene-blue' }
                ].map((target) => (
                  <div key={target.title} className="bg-white p-8 rounded-[35px] shadow-sm border-l-[12px] group hover:translate-x-2 transition-transform" style={{ borderColor: `var(--${target.color})`, borderLeftColor: `rgb(var(--tw-color-${target.color}))` }}>
                    <h4 className="text-2xl font-serif font-bold text-akene-dark mb-2 italic">{target.title}</h4>
                    <p className="text-stone-500 font-serif text-lg leading-relaxed">{target.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white/50 backdrop-blur-md p-8 rounded-[40px] border border-white/80 shadow-inner mt-12">
                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-stone-400 mb-6">Aussi pour...</h3>
                <div className="flex flex-wrap gap-3">
                  {['Petite enfance', 'Structures de soin', 'Hôpitaux', 'Socio-médical', 'Entreprises (QVT)'].map((tag) => (
                    <span key={tag} className="px-4 py-2 bg-white text-akene-dark text-[10px] font-bold uppercase tracking-widest rounded-full border border-stone-100 shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 6: PROCESS */}
      <section id="demarche" className="py-32 bg-white scroll-mt-header relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 space-y-6">
            <div className="font-title text-3xl text-akene-blue">La démarche</div>
            <h2 className="text-5xl font-serif text-akene-dark italic">Une collaboration simple et fluide</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-[40px] left-0 right-0 h-[1px] bg-akene-support/30 -z-0"></div>
            
            {[
              { num: '1', title: 'Rencontre', desc: 'Échange pour comprendre votre lieu, vos publics et vos intentions.' },
              { num: '2', title: 'Sur mesure', desc: 'Élaboration d’un projet adapté à votre cadre et vos contraintes.' },
              { num: '3', title: 'Action', desc: 'Mise en œuvre des temps de médiation dans le respect des personnes.' },
              { num: '4', title: 'Bilan', desc: 'Partage des observations et ressentis pour nourrir la suite.' }
            ].map((step, idx) => (
              <div key={idx} className="group text-center space-y-8 relative z-10">
                <div className="w-20 h-20 bg-white border-2 border-akene-support text-akene-terracotta rounded-full flex items-center justify-center text-2xl font-serif font-bold mx-auto group-hover:bg-akene-terracotta group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-xl shadow-stone-100">
                  {step.num}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-akene-dark uppercase tracking-widest">{step.title}</h3>
                  <p className="text-stone-500 font-serif italic text-lg leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 flex justify-center">
            <div className="inline-flex flex-wrap justify-center items-center gap-10 px-10 py-6 bg-akene-creamSoft rounded-full border border-akene-support/30 text-akene-dark/70 font-bold text-xs uppercase tracking-[0.2em]">
              <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-akene-forest" /> Dialogue</span>
              <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-akene-pink" /> Écoute</span>
              <span className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-akene-orange" /> Ajustement</span>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 7: CTA */}
      <section id="contact" className="py-32 bg-akene-creamSoft scroll-mt-header relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 select-none pointer-events-none">
          <Wind className="absolute top-10 left-10 w-40 h-40 rotate-45" />
          <Wind className="absolute bottom-10 right-10 w-64 h-64 -rotate-12" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-white rounded-[70px] p-12 lg:p-24 shadow-2xl shadow-akene-support/50 border border-white space-y-12 relative">
            <div className="w-24 h-24 bg-akene-terracotta/10 text-akene-terracotta rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
              <MessageCircle className="w-12 h-12" />
            </div>
            <h2 className="text-5xl lg:text-6xl font-serif text-akene-dark italic leading-tight">Imaginer une collaboration</h2>
            <p className="text-2xl text-stone-500 font-serif italic leading-relaxed">
              Si ces approches résonnent avec votre lieu et vos envies, rencontrons-nous pour en parler.
            </p>
            <div className="pt-8">
              <button className="bg-akene-terracotta text-white px-12 py-6 rounded-3xl text-sm font-bold uppercase tracking-widest hover:bg-akene-pink hover:shadow-2xl transition-all active:scale-95 shadow-xl shadow-akene-terracotta/20">
                Échangeons autour de votre projet
              </button>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-stone-400">C’est le début d’une belle aventure</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 bg-white border-t border-akene-support/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="text-akene-pink font-title text-4xl">L'Atelier Akène</span>
            <p className="text-stone-400 font-serif italic">Médiation culturelle sensible & créative</p>
          </div>
          
          <div className="flex flex-col items-center gap-6">
            <div className="flex gap-10">
              {['Vision', 'Offres', 'Publics', 'Démarche'].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-bold uppercase tracking-widest text-stone-400 hover:text-akene-terracotta transition-colors">{link}</a>
              ))}
            </div>
            <p className="text-stone-300 text-[10px] uppercase tracking-[0.4em]">© {new Date().getFullYear()} L’Atelier Akène — Charente-Maritime</p>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 bg-akene-creamSoft rounded-full flex items-center justify-center text-akene-dark hover:bg-akene-support transition-colors shadow-sm">
              <span className="sr-only">LinkedIn</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
