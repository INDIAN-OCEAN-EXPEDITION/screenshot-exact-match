import {describe,it,expect} from 'vitest';
import {travelService,destinationService} from '@/services/catalog-service';
import {simulateRequest} from '@/services/request-service';
describe('Travel catalog rules',()=>{
 it('contains the requested Madagascar example at 1490 euros for 8 days and 7 nights',()=>{expect(travelService.get('decouverte-madagascar')).toMatchObject({price:1490,days:8,nights:7,destination:'Antananarivo'});});
 it('searches destinations without accent sensitivity',()=>{expect(destinationService.list('diego').map(d=>d.id)).toEqual(['diego-suarez']);expect(destinationService.list('emeraude').map(d=>d.id)).toEqual(['diego-suarez']);});
 it('loads every destination gallery from its asset folder',()=>{for(const d of destinationService.list())expect(d.gallery.length,d.id).toBeGreaterThan(0);const diego=destinationService.get('diego-suarez');expect(diego?.gallery).toHaveLength(12);expect(diego?.sites.map(site=>site.images.length)).toEqual([3,3,3,3]);});
 it('filters by destination and budget together',()=>{const result=travelService.list({destination:'antananarivo',maxPrice:1000});expect(result.map(t=>t.id)).toEqual(['tana-escapade']);});
 it('filters excursions separately',()=>{const result=travelService.list({type:'Excursion'});expect(result).toHaveLength(6);expect(result.every(t=>t.days===1)).toBe(true);});
 it('returns an explicit demonstration receipt rather than a booking',async()=>{const receipt=await simulateRequest({name:'Camille',email:'camille@example.com',message:'Un voyage à Madagascar'});expect(receipt.status).toBe('demo');expect(receipt.reference.startsWith('IOE-')).toBe(true);});
});
