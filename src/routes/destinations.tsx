import {createFileRoute} from '@tanstack/react-router';
import {pageHead} from '@/lib/seo';
import {DestinationsPage} from '@/components/travel/catalog-pages';
export const Route=createFileRoute('/destinations')({head:()=>pageHead('Destinations — Madagascar vous attend','Antananarivo, Morondava, Isalo, les Tsingy de l’Ankarana, la Mer d’Émeraude et toutes nos destinations à Madagascar.'),component:Page});
function Page(){return <DestinationsPage/>;}
