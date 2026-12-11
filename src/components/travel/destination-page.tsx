import {useEffect,useState} from 'react';
import {Link} from '@tanstack/react-router';
import {ArrowUpRight,ChevronLeft,ChevronRight,ChevronRight as Crumb,Images,MapPin,Compass,CalendarDays,Sun,Camera} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {formatPrice,type Destination} from '@/data/catalog';
import {travelService,destinationService} from '@/services/catalog-service';
import {PageHeading} from './catalog-pages';
import {TravelCard} from './cards';

interface Album {title:string;images:string[];start:number;}

/** Full-screen photo viewer: photos are only shown when the visitor asks for them. */
function PhotoViewer({album,onClose}:{album:Album|null;onClose:()=>void}){
 const[index,setIndex]=useState(0);
 useEffect(()=>{if(album)setIndex(album.start);},[album]);
 const count=album?.images.length??0;
 const go=(step:number)=>setIndex(i=>(i+step+count)%count);
 useEffect(()=>{if(!album)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);});
 return <Dialog open={!!album} onOpenChange={open=>{if(!open)onClose();}}>
  <DialogContent className="photo-viewer">
   {album&&<>
    <div className="photo-viewer-head"><DialogTitle>{album.title}</DialogTitle><DialogDescription>{index+1} / {count}</DialogDescription></div>
    <div className="photo-viewer-stage">
     <img key={album.images[index]} src={album.images[index]} alt={`${album.title} — photo ${index+1}`}/>
     {count>1&&<><button type="button" className="photo-nav prev" onClick={()=>go(-1)} aria-label="Photo précédente"><ChevronLeft/></button><button type="button" className="photo-nav next" onClick={()=>go(1)} aria-label="Photo suivante"><ChevronRight/></button></>}
    </div>
    {count>1&&<div className="photo-viewer-thumbs">{album.images.map((src,i)=><button type="button" key={src} className={i===index?'active':''} onClick={()=>setIndex(i)} aria-label={`Voir la photo ${i+1}`}><img src={src} alt="" loading="lazy"/></button>)}</div>}
   </>}
  </DialogContent>
 </Dialog>;
}

function SiteCard({site,onOpen}:{site:Destination['sites'][number];onOpen:()=>void}){
 return <article className="dest-site-card">
  <button type="button" className="dest-site-photo" onClick={onOpen} aria-label={`Voir les photos : ${site.name}`}>
   <img src={site.images[0]} alt={site.name} loading="lazy"/>
   <span className="dest-photo-count"><Camera size={13}/>{site.images.length}</span>
  </button>
  <div className="dest-site-body"><h3>{site.name}</h3><p>{site.description}</p><button type="button" className="text-link" onClick={onOpen}>Voir les photos<ArrowUpRight size={14}/></button></div>
 </article>;
}

export function DestinationDetails({id}:{id:string}){
 const d=destinationService.get(id);
 const[album,setAlbum]=useState<Album|null>(null);
 if(!d)return <main className="container-page"><PageHeading title="Destination introuvable" description="Cette destination n’est pas disponible dans notre sélection."/><Button asChild><Link to="/destinations">Découvrir les destinations</Link></Button></main>;
 const results=travelService.list({destination:d.id});
 const fromPrice=results.length?Math.min(...results.map(t=>t.price)):null;
 const openAll=(start=0)=>setAlbum({title:d.name,images:d.gallery,start});
 const facts=[{icon:MapPin,label:'Région',value:d.region},{icon:Compass,label:'Offres',value:results.length?`${results.length} ${results.length>1?'voyages':'voyage'}${fromPrice?` · dès ${formatPrice(fromPrice)}`:''}`:'Sur mesure'},{icon:Sun,label:'Meilleure période',value:'Avril – novembre'},{icon:Images,label:'Photos',value:`${d.gallery.length} ${d.gallery.length>1?'photos':'photo'}`}];
 const others=destinationService.list('',d.region).filter(o=>o.id!==d.id).slice(0,3);
 return <main>
  <section className="trip-hero dest-hero">
   <img className="hero-img" src={d.image} alt={`Découvrir ${d.name}`} fetchPriority="high"/>
   <div className="container-page trip-hero-content animate-entry">
    <nav className="trip-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><Crumb size={12}/><Link to="/destinations">Destinations</Link><Crumb size={12}/><span>{d.name}</span></nav>
    <div className="trip-badges"><span><MapPin size={13}/>{d.region}</span></div>
    <h1>{d.name}</h1>
    <p className="dest-hero-copy">{d.description}.</p>
    <div className="dest-hero-actions">
     <Button asChild size="lg"><Link to="/devis" search={{destination:d.name}}>Imaginer mon voyage<ArrowUpRight/></Link></Button>
     {d.gallery.length>0&&<Button size="lg" variant="secondary" onClick={()=>openAll()}><Images/>Voir les {d.gallery.length} photos</Button>}
    </div>
   </div>
  </section>
  <div className="container-page">
   <div className="trip-facts">{facts.map(f=><div className="trip-fact" key={f.label}><f.icon/><div><small>{f.label}</small><strong>{f.value}</strong></div></div>)}</div>

   <section className="dest-intro">
    <div>
     <span className="eyebrow text-primary">BIENVENUE À {d.name.toUpperCase()}</span>
     <h2>{d.description}</h2>
     <p className="trip-lead">{d.longDescription}</p>
     <p>Nos conseillers connaissent la destination et adaptent chaque étape à votre rythme : hébergements choisis, guides locaux et temps libre pour savourer le voyage.</p>
     <div className="dest-intro-points"><span><CalendarDays size={15}/>Départs d’avril à octobre</span><span><Compass size={15}/>Guide local francophone</span></div>
    </div>
    {d.gallery.length>0&&<button type="button" className="dest-preview" onClick={()=>openAll(d.gallery.length>1?1:0)} aria-label={`Ouvrir la galerie de ${d.name}`}>
     <img src={d.gallery[1]??d.gallery[0]} alt="" loading="lazy"/>
     <span className="dest-preview-label"><Images size={16}/>Ouvrir la galerie<small>{d.gallery.length} {d.gallery.length>1?'photos':'photo'}</small></span>
    </button>}
   </section>

   {d.sites.length>0&&<section className="section">
    <div className="section-head"><div><span className="eyebrow text-primary">À VOIR SUR PLACE</span><h2 className="mt-3!">Les incontournables autour de {d.name}</h2><p>Choisissez un site pour découvrir ses photos.</p></div></div>
    <div className="dest-sites">{d.sites.map(site=><SiteCard key={site.folder} site={site} onOpen={()=>setAlbum({title:site.name,images:site.images,start:0})}/>)}</div>
   </section>}

   <section className="section">
    <div className="section-head"><div><span className="eyebrow text-primary">NOS OFFRES</span><h2 className="mt-3!">Vos aventures à {d.name}</h2><p>Des voyages et expériences soigneusement sélectionnés.</p></div>{results.length>0&&<span className="results-label">{results.length} {results.length>1?'offres':'offre'}</span>}</div>
    {results.length>0?<div className="travel-grid">{results.map(t=><TravelCard key={t.id} travel={t}/>)}</div>:<div className="dest-empty"><h3>Un voyage sur mesure à {d.name} ?</h3><p>Aucune offre n’est encore publiée pour cette destination. Nous pouvons l’intégrer à votre itinéraire.</p><Button asChild variant="outline"><Link to="/devis" search={{destination:d.name}}>Demander un devis</Link></Button></div>}
   </section>

   <section className="dest-cta">
    <img src={d.gallery[d.gallery.length-1]??d.image} alt="" loading="lazy"/>
    <div><span className="eyebrow">VOTRE VOYAGE, VOS ENVIES</span><h2>Composons ensemble votre séjour à {d.name}</h2><p>Racontez-nous vos envies : nous imaginons un itinéraire à votre image.</p><Button asChild variant="secondary" size="lg"><Link to="/devis" search={{destination:d.name}}>Demander un devis gratuit<ArrowUpRight/></Link></Button></div>
   </section>

   {others.length>0&&<section className="section">
    <div className="section-head"><div><h2>Dans la même région</h2><p>D’autres étapes à combiner avec {d.name}.</p></div><Link to="/destinations" className="text-link">Toutes les destinations<ArrowUpRight size={15}/></Link></div>
    <div className="dest-others">{others.map(o=><Link key={o.id} to="/destinations/$slug" params={{slug:o.id}} className="dest-other"><img src={o.image} alt="" loading="lazy"/><div><strong>{o.name}</strong><span>{o.description}</span></div><ArrowUpRight size={16}/></Link>)}</div>
   </section>}
  </div>
  <PhotoViewer album={album} onClose={()=>setAlbum(null)}/>
 </main>;
}
