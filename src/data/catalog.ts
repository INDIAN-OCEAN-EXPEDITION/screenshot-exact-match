// Every folder of src/assets is a destination and its photos are loaded automatically.
// A sub-folder inside a destination folder is a site of that destination (e.g. Diégo-Suarez/Mer D'émeraude).
const assetFiles = import.meta.glob('../assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {eager:true, import:'default'}) as Record<string,string>;
const segments=(path:string)=>path.slice(path.indexOf('/assets/')+'/assets/'.length).split('/').map(s=>s.normalize('NFC'));
const fileName=(path:string)=>path.split('/').pop()??'';
const byNaturalName=(a:string,b:string)=>fileName(a).localeCompare(fileName(b),'fr',{numeric:true});
/** Photos of an asset folder (`Destination` or `Destination/Site`), sub-folders included, the file containing `cover` first. */
export const folderImages=(folder:string,cover?:string):string[]=>{const wanted=folder.normalize('NFC').split('/');const paths=Object.keys(assetFiles).filter(p=>{const parts=segments(p);return parts.length>wanted.length&&wanted.every((w,i)=>parts[i]===w);}).sort(byNaturalName);if(cover)paths.sort((a,b)=>Number(fileName(b).includes(cover))-Number(fileName(a).includes(cover)));return paths.map(p=>assetFiles[p]).filter((src):src is string=>Boolean(src));};
const first=(folder:string,cover?:string)=>folderImages(folder,cover)[0]??'';

const DIEGO='Diégo-Suarez';
export const images = {
 hero:first('Isalo','Parc-national'),
 baobabs:first('Morondava','avenue-baobab'),
 boat:first('Tsiribihina'),
 emeraude:first(`${DIEGO}/Mer D'émeraude`),
 tsingy:first(`${DIEGO}/Les tsingy de l'Ankarana`),
 tulear:first('Tulear'),
 ranomafana:first('Fianarantsoa','Ranomafana'),
 antananarivo:first('Antananarivo'),
};

export type Region='Hautes Terres'|'Sud'|'Ouest'|'Côte Est'|'Nord';
export const regions:Region[]=['Hautes Terres','Sud','Ouest','Côte Est','Nord'];
export interface Site {name:string;folder:string;description:string;images:string[];}
export interface Destination {id:string;name:string;folder:string;description:string;longDescription:string;image:string;gallery:string[];sites:Site[];region:Region;lat:number;lon:number;count:number;}
export interface Travel {id:string;name:string;destination:string;destinationId:string;image:string;type:'Voyage organisé'|'Circuit'|'Excursion'|'Séjour';days:number;nights:number;price:number;rating:number;reviews:number;date:string;style:string;description:string;}
export interface Review {name:string;destination:string;rating:number;comment:string;date:string;}
export interface Article {id:string;title:string;image:string;category:string;date:string;excerpt:string;paragraphs:string[];}

type DestinationSeed=Omit<Destination,'image'|'gallery'|'count'|'sites'>&{cover?:string;sites?:Omit<Site,'images'>[]};
const destinationSeeds:DestinationSeed[] = [
 {id:'morondava',name:'Morondava',folder:'Morondava',cover:'avenue-baobab',region:'Ouest',lat:-20.28,lon:44.28,description:'L’allée des Baobabs au coucher du soleil',longDescription:'Sur la côte ouest, Morondava est la porte d’entrée de l’allée des Baobabs, des villages de pêcheurs et des longues plages du canal du Mozambique.'},
 {id:'isalo',name:'Isalo',folder:'Isalo',cover:'Parc-national',region:'Sud',lat:-22.55,lon:45.37,description:'Canyons, piscines naturelles et grès sculptés',longDescription:'Le parc national de l’Isalo dévoile des massifs ruiniformes, des canyons verdoyants, des piscines naturelles et ses célèbres pachypodiums.'},
 {id:'diego-suarez',name:'Diégo-Suarez',folder:DIEGO,cover:'10.',region:'Nord',lat:-12.28,lon:49.29,description:'Tsingy, lagon turquoise et baie mythique',longDescription:'Antsiranana, que l’on appelle Diego-Suarez, s’ouvre sur l’une des plus belles baies du monde. Autour de la ville : la Mer d’Émeraude, la Montagne des Français et les tsingy de l’Ankarana.',sites:[
  {name:'Diégo Ville',folder:'Diégo Ville',description:'Une baie mythique, l’architecture coloniale et une ambiance cosmopolite.'},
  {name:'La Mer d’Émeraude',folder:'Mer D\'émeraude',description:'Un lagon aux eaux transparentes et des îlots de sable blanc, à rejoindre en boutre depuis Ramena.'},
  {name:'La Montagne des Français',folder:'La montagne des Français Anosiravo',description:'Le massif d’Anosiravo : forêt sèche, baobabs, grottes et panorama sur la baie.'},
  {name:'Les Tsingy de l’Ankarana',folder:'Les tsingy de l\'Ankarana',description:'Une forêt de pierre aux aiguilles calcaires, des grottes et de nombreux lémuriens.'},
 ]},
 {id:'antananarivo',name:'Antananarivo',folder:'Antananarivo',region:'Hautes Terres',lat:-18.91,lon:47.52,description:'La capitale aux mille collines',longDescription:'Tana dévoile ses quartiers perchés, le Rova, ses marchés animés et ses rizières aux portes de la ville : le point de départ idéal de votre voyage.'},
 {id:'antsirabe',name:'Antsirabe',folder:'Antsirabe',region:'Hautes Terres',lat:-19.87,lon:47.03,description:'La ville d’eaux et des pousse-pousse',longDescription:'Antsirabe séduit par ses avenues coloniales, ses pousse-pousse colorés, ses ateliers d’artisans et ses lacs volcaniques alentour.'},
 {id:'ambositra',name:'Ambositra',folder:'Ambositra',region:'Hautes Terres',lat:-20.53,lon:47.24,description:'La capitale de l’art zafimaniry',longDescription:'Au cœur du pays betsileo, Ambositra est réputée pour la marqueterie et la sculpture sur bois zafimaniry, un savoir-faire inscrit au patrimoine de l’UNESCO.'},
 {id:'fianarantsoa',name:'Fianarantsoa',folder:'Fianarantsoa',region:'Hautes Terres',lat:-21.45,lon:47.09,description:'Vieille ville, vignobles et forêt de Ranomafana',longDescription:'Fianarantsoa marie sa haute ville historique, ses vignobles et ses rizières en terrasses, à deux pas de la forêt tropicale du parc de Ranomafana.'},
 {id:'manakara',name:'Manakara',folder:'Manakara',region:'Côte Est',lat:-22.15,lon:48.01,description:'Le canal des Pangalanes et l’océan Indien',longDescription:'Terminus du train Fianarantsoa–Côte Est, Manakara s’étire entre le canal des Pangalanes, les pirogues et les plages bordées de cocotiers.'},
 {id:'tsiribihina',name:'Tsiribihina',folder:'Tsiribihina',region:'Ouest',lat:-19.7,lon:44.5,description:'La descente du fleuve en pirogue',longDescription:'Plusieurs jours de navigation sur la Tsiribihina, entre gorges, villages sakalava, bivouacs sur les bancs de sable et nuits étoilées.'},
 {id:'tulear',name:'Tuléar',folder:'Tulear',region:'Sud',lat:-23.35,lon:43.67,description:'Plages, récifs et soleil du Sud-Ouest',longDescription:'Toliara ouvre la route d’Ifaty, d’Anakao et de leurs récifs coralliens, entre forêts d’épineux et villages de pêcheurs vezo.'},
];

const makeTravel = (id:string,name:string,destinationId:string,type:Travel['type'],days:number,price:number,style='Découverte',image?:string):Travel => {const seed=destinationSeeds.find(d=>d.id===destinationId);const destinationName=seed?.name??destinationId;return {id,name,destinationId,destination:destinationName,type,days,nights:Math.max(0,days-1),price,image:image||(seed?first(seed.folder,seed.cover):''),rating:4.8,reviews:24,date:'2027-04-15',style,description:`Découvrez ${destinationName} à travers un itinéraire soigneusement conçu. Entre rencontres locales, paysages remarquables et moments de détente, profitez d’un voyage accompagné qui laisse toute sa place à l’émerveillement.`};};
export const travels:Travel[] = [
 makeTravel('decouverte-madagascar','Découverte de Madagascar','antananarivo','Voyage organisé',8,1490),
 makeTravel('baobabs-morondava','Morondava et l’allée des Baobabs','morondava','Séjour',5,890,'Détente'),
 makeTravel('nord-emeraude','Le Nord, de Diego à la Mer d’Émeraude','diego-suarez','Voyage organisé',9,1790,'Détente'),
 makeTravel('grand-tour-madagascar','Grand Tour de Madagascar','fianarantsoa','Circuit',14,2290,'Aventure'),
 makeTravel('rn7-hautes-terres','La RN7 et les Hautes Terres','antsirabe','Circuit',10,1690),
 makeTravel('aventure-sud','Aventure dans le Sud, de l’Isalo à Tuléar','isalo','Circuit',9,1590,'Aventure'),
 makeTravel('descente-tsiribihina','Descente de la Tsiribihina','tsiribihina','Circuit',6,1190,'Aventure'),
 makeTravel('tsingy-ankarana','Les Tsingy de l’Ankarana','diego-suarez','Excursion',1,85,'Randonnée',images.tsingy),
 makeTravel('lagon-emeraude','Journée en boutre sur la Mer d’Émeraude','diego-suarez','Excursion',1,95,'Bateau',images.emeraude),
 makeTravel('montagne-francais','Randonnée à la Montagne des Français','diego-suarez','Excursion',1,55,'Randonnée',first(`${DIEGO}/La montagne des Français Anosiravo`)),
 makeTravel('artisans-ambositra','Les artisans zafimaniry d’Ambositra','ambositra','Excursion',1,45,'Culture'),
 makeTravel('pangalanes-manakara','Pirogue sur le canal des Pangalanes','manakara','Excursion',1,50,'Bateau'),
 makeTravel('ranomafana-lemuriens','Ranomafana, sur la piste des lémuriens','fianarantsoa','Excursion',1,65,'Randonnée',images.ranomafana),
 makeTravel('tana-escapade','Escapade à Antananarivo','antananarivo','Séjour',4,690),
 makeTravel('plages-tulear','Plages et récifs de Tuléar','tulear','Séjour',7,1290,'Détente'),
];
export const destinations:Destination[] = destinationSeeds.map(({cover,sites=[],...d})=>{const gallery=folderImages(d.folder,cover);return {...d,image:gallery[0]??'',gallery,sites:sites.map(s=>({...s,images:folderImages(`${d.folder}/${s.folder}`)})),count:travels.filter(t=>t.destinationId===d.id).length};});

export const reviews:Review[]=[
 {name:'Sophie L.',destination:'Morondava',rating:5,comment:'Un voyage magnifique, des paysages à couper le souffle et une équipe aux petits soins. Nous sommes rentrés avec des souvenirs inoubliables !',date:'Octobre 2026'},
 {name:'Thomas & Julie',destination:'La Mer d’Émeraude',rating:5,comment:'Tout était parfaitement organisé, du premier échange au retour. Une vraie parenthèse au paradis. Nous repartirons les yeux fermés.',date:'Septembre 2026'},
 {name:'Marc D.',destination:'Isalo',rating:5,comment:'Un itinéraire sur mesure qui correspondait exactement à nos envies. De belles rencontres et des endroits que nous n’aurions jamais trouvés seuls.',date:'Août 2026'},
];
export const articles:Article[]=[
 {id:'incontournables-madagascar',title:'Madagascar : 10 merveilles à découvrir',image:images.baobabs,category:'Carnet de voyage',date:'18 novembre 2026',excerpt:'Des baobabs majestueux aux tsingy de l’Ankarana, laissez-vous surprendre par la Grande Île.',paragraphs:['Madagascar est une destination qui ne ressemble à aucune autre. La diversité de ses paysages, sa faune unique et l’accueil chaleureux de ses habitants invitent à prendre le temps.','Commencez par l’allée des Baobabs de Morondava au coucher du soleil. Poursuivez vers les tsingy de l’Ankarana, puis les sentiers de l’Isalo. Le parc de Ranomafana, près de Fianarantsoa, permet de découvrir les lémuriens dans leur habitat naturel.','Au nord, la Mer d’Émeraude et la baie de Diego offrent des lagons lumineux et des fonds marins remarquables. Dans les Hautes Terres, d’Antananarivo à Ambositra, découvrez les marchés, les villages et les savoir-faire locaux.','Prévoyez un itinéraire réaliste : les trajets peuvent être longs. Un guide local et une organisation adaptée vous permettront de profiter pleinement de chaque étape.']},
 {id:'quand-partir-madagascar',title:'Quand partir à Madagascar ?',image:images.tsingy,category:'Conseils & inspirations',date:'12 novembre 2026',excerpt:'Saison sèche, saison des pluies : choisissez le meilleur moment pour votre voyage.',paragraphs:['Madagascar se découvre surtout pendant la saison sèche, d’avril à novembre. La saison des pluies, de décembre à mars, rend certaines pistes difficiles, notamment à l’ouest et au nord.','D’avril à juin, les paysages sont encore verts et les températures agréables. De septembre à novembre, la chaleur revient et c’est la saison idéale pour les lémuriens et les baleines à bosse.','Les Hautes Terres sont plus fraîches, surtout en juillet et août : prévoyez une petite laine pour Antananarivo, Antsirabe ou Fianarantsoa.','Vérifiez toujours les conditions locales avant votre départ et adaptez votre itinéraire à la saison.']},
 {id:'plages-madagascar',title:'Les plus belles plages de Madagascar',image:images.emeraude,category:'Évasion',date:'5 novembre 2026',excerpt:'Notre sélection de petits coins de paradis, entre sable blanc et eaux cristallines.',paragraphs:['De la Mer d’Émeraude aux plages de Tuléar, Madagascar dévoile des rivages aux personnalités bien différentes. Chacun promet une autre façon de ralentir.','Au nord, le lagon de la Mer d’Émeraude et la baie de Diego invitent à la navigation. Au sud-ouest, Ifaty et Anakao sont réputés pour leurs récifs. À l’est, Manakara s’étire le long des Pangalanes.','Préservez ces lieux fragiles : ne laissez aucun déchet, respectez les coraux et préférez les opérateurs qui prennent soin de leur environnement.']},
];
export const formatPrice=(price:number)=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(price);
