import {Link} from '@tanstack/react-router';
import {MapPin,Clock,Star,Check,X,ArrowUpRight,CalendarDays,ShieldCheck,Compass,Users,ChevronRight,Info,FileText,Headphones,CreditCard} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {travelService} from '@/services/catalog-service';
import {destinations,formatPrice,reviews,travels} from '@/data/catalog';
import {PageHeading} from './catalog-pages';
import {ReviewCard,TravelCard} from './cards';
export function TravelDetails({id}:{id:string}){
 const t=travelService.get(id);
 if(!t)return <main className="container-page"><PageHeading title="Voyage introuvable" description="Ce voyage n’est pas disponible. Découvrez nos autres aventures."/><Button asChild><Link to="/voyages">Tous les voyages</Link></Button></main>;
 const destination=destinations.find(d=>d.id===t.destinationId);
 const lat=destination?.lat??-18.9;const lon=destination?.lon??47.5;
 const photos=[...new Set([t.image,...(destination?.gallery??[])])].filter(Boolean);
 const duration=t.days===1?'1 journée':`${t.days} jours / ${t.nights} nuits`;
 const itinerary=t.days===1?[{title:'Une journée d’évasion',text:'Accueil par votre guide, découverte de la destination et activité accompagnée. Pause déjeuner libre et retour en fin de journée.'}]:[{title:`Jour 1 — Bienvenue à ${t.destination}`,text:'Accueil à l’arrivée, transfert et installation à votre hébergement. Rencontre avec votre guide et présentation de l’itinéraire.'},{title:'Jours 2 à 3 — Premières découvertes',text:'Découvrez les paysages emblématiques et les traditions locales avec votre accompagnateur. Des pauses sont prévues pour profiter du rythme de la destination.'},...(t.days>4?[{title:`Jour${t.days-1>4?`s 4 à ${t.days-1}`:' 4'} — Au cœur du voyage`,text:'Explorez les sites naturels et culturels, partagez des rencontres authentiques et profitez de moments de détente. Le programme est adapté aux conditions locales.'}]:[]),{title:`Jour ${t.days} — Un dernier regard`,text:'Dernière matinée libre selon l’horaire de départ, puis transfert. Retour avec de nouvelles histoires à raconter.'}];
 const facts=[{icon:Clock,label:'Durée',value:duration},{icon:Compass,label:'Formule',value:`${t.type} · ${t.style}`},{icon:CalendarDays,label:'Départs',value:'Avril – octobre 2027'},{icon:Users,label:'Accompagnement',value:'Guide local francophone'}];
 const similar=[...travels.filter(o=>o.id!==t.id&&o.destinationId===t.destinationId),...travels.filter(o=>o.id!==t.id&&o.destinationId!==t.destinationId&&destinations.find(d=>d.id===o.destinationId)?.region===destination?.region),...travels.filter(o=>o.id!==t.id&&o.type===t.type)].filter((o,i,all)=>all.findIndex(x=>x.id===o.id)===i).slice(0,3);
 const review=reviews.find(r=>r.destination===t.destination);
 return <main className="trip-page">
  <section className="trip-hero">
   <img className="hero-img" src={t.image} alt={t.name} fetchPriority="high"/>
   <div className="container-page trip-hero-content animate-entry">
    <nav className="trip-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><ChevronRight size={12}/><Link to="/voyages">Voyages</Link><ChevronRight size={12}/><span>{t.name}</span></nav>
    <div className="trip-badges"><span>{t.type}</span>{destination&&<Link to="/destinations/$slug" params={{slug:destination.id}}><MapPin size={13}/>{t.destination} · {destination.region}</Link>}</div>
    <h1>{t.name}</h1>
    <div className="trip-hero-meta"><span><Clock size={15}/>{duration}</span><span><Star size={15} fill="currentColor" className="text-sun"/>{t.rating.toFixed(1)}/5 · {t.reviews} avis fictifs</span><span><CalendarDays size={15}/>Départs d’avril à octobre 2027</span></div>
   </div>
  </section>
  <div className="container-page">
   <div className="trip-facts">{facts.map(f=><div className="trip-fact" key={f.label}><f.icon/><div><small>{f.label}</small><strong>{f.value}</strong></div></div>)}</div>
   <div className="trip-layout">
    <div className="trip-main">
     <section className="trip-section">
      <span className="eyebrow text-primary">L’ESSENTIEL</span>
      <h2>Votre voyage en quelques mots</h2>
      <p className="trip-lead">{t.description}</p>
      {destination&&<p>{destination.longDescription}</p>}
      {destination&&destination.sites.length>0&&<div className="trip-chips">{destination.sites.map(s=><span key={s.folder}><MapPin size={13}/>{s.name}</span>)}</div>}
     </section>
     {photos.length>1&&<section className="trip-section"><h2>En images</h2><div className={`trip-gallery count-${Math.min(photos.length,5)}`}>{photos.slice(0,5).map((src,i)=><img key={src} src={src} alt={`${t.destination} — photo ${i+1}`} loading="lazy"/>)}</div>{destination&&photos.length>5&&<Link className="text-link mt-4" to="/destinations/$slug" params={{slug:destination.id}}>Voir les {photos.length} photos de {destination.name}<ArrowUpRight size={14}/></Link>}</section>}
     <section className="trip-section">
      <h2>Votre programme, jour après jour</h2>
      <p className="form-note">Programme indicatif de démonstration, à confirmer avant toute réservation.</p>
      <ol className="trip-timeline">{itinerary.map((day,i)=><li key={day.title}><span className="trip-step">{i+1}</span><details open={i===0}><summary>{day.title}<ChevronRight size={16}/></summary><p>{day.text}</p></details></li>)}</ol>
     </section>
     <section className="trip-section trip-split">
      <div className="trip-box included"><h3><Check size={18}/>Ce qui est inclus</h3><ul>{['Hébergement selon le programme','Transferts mentionnés dans le circuit','Accompagnement d’un guide local','Activités prévues au programme'].map(text=><li key={text}><Check size={15}/>{text}</li>)}</ul></div>
      <div className="trip-box excluded"><h3><X size={18}/>À prévoir</h3><ul>{['Vols internationaux, sauf mention contraire','Assurance voyage personnelle','Repas non mentionnés et dépenses personnelles','Formalités et visas éventuels'].map(text=><li key={text}><X size={15}/>{text}</li>)}</ul></div>
     </section>
     <section className="trip-section">
      <h2>Bon à savoir</h2>
      <div className="trip-info-grid">
       <div className="trip-info"><Info/><div><h3>Informations pratiques</h3><p>Voyage de type {t.style.toLowerCase()}. Passeport, formalités sanitaires et conditions d’entrée à vérifier selon votre nationalité. Les disponibilités et les prestations sont à confirmer avec notre équipe.</p></div></div>
       <div className="trip-info"><FileText/><div><h3>Conditions de réservation</h3><p>Aucune réservation ni aucun paiement ne sont effectués dans cette version. Le prix est un exemple par personne ; les modalités définitives sont communiquées avant confirmation.</p><Link className="text-link" to="/informations" search={{section:'reservation'}}>Consulter les conditions<ArrowUpRight size={14}/></Link></div></div>
      </div>
     </section>
     <section className="trip-section">
      <h2>Où se situe {t.destination} ?</h2>
      <iframe title={`Localisation de ${t.destination}`} src={`https://www.openstreetmap.org/export/embed.html?bbox=${lon-2}%2C${lat-2}%2C${lon+2}%2C${lat+2}&layer=mapnik&marker=${lat}%2C${lon}`} className="trip-map" loading="lazy"/>
     </section>
     {review&&<section className="trip-section"><h2>Les mots de nos voyageurs</h2><p className="demo-label mb-4">Avis fictif destiné à la démonstration.</p><ReviewCard review={review}/></section>}
    </div>
    <aside className="trip-booking">
     <div className="trip-booking-card">
      <div className="trip-price"><small>À partir de</small><strong>{formatPrice(t.price)}</strong><span>par personne</span></div>
      <div className="trip-booking-rating"><Star size={14} fill="currentColor"/><strong>{t.rating.toFixed(1)}</strong><span>· {t.reviews} avis fictifs</span></div>
      <div className="field"><label htmlFor="detail-date">Prochain départ indicatif</label><select id="detail-date"><option>15 avril 2027</option><option>15 juin 2027</option><option>15 septembre 2027</option></select></div>
      <Button asChild size="lg"><Link to="/reservation" search={{voyage:t.id}}>Demander une réservation<ArrowUpRight/></Link></Button>
      <Button asChild variant="outline" size="lg"><Link to="/devis" search={{destination:t.destination}}>Personnaliser ce voyage</Link></Button>
      <ul className="trip-reassurance"><li><CreditCard size={15}/>Aucun paiement en ligne</li><li><ShieldCheck size={15}/>Partenaires locaux sélectionnés</li><li><Headphones size={15}/>Un conseiller dédié</li></ul>
      <p className="form-note">Offre et tarif de démonstration, disponibilité non garantie.</p>
     </div>
     <Link to="/contact" className="trip-help"><Headphones size={18}/><div><strong>Une question ?</strong><span>Parlons de votre projet</span></div><ArrowUpRight size={16}/></Link>
    </aside>
   </div>
  </div>
  <div className="trip-mobile-cta"><div><small>À partir de</small><strong>{formatPrice(t.price)}</strong></div><Button asChild><Link to="/reservation" search={{voyage:t.id}}>Réserver<ArrowUpRight/></Link></Button></div>
  {similar.length>0&&<section className="container-page section"><div className="section-head"><div><span className="eyebrow text-primary">À DÉCOUVRIR AUSSI</span><h2 className="mt-3!">Vous aimerez aussi</h2><p>D’autres aventures dans la même veine.</p></div><Link to="/voyages" className="text-link">Tous nos voyages<ArrowUpRight size={15}/></Link></div><div className="travel-grid">{similar.map(o=><TravelCard key={o.id} travel={o}/>)}</div></section>}
 </main>;
}
