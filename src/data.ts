import type { Theme } from './theme'
export type Dog = { name:string; age:string; breed:string; shelter:string; distance:string; tags:string[]; tint:(t:Theme)=>string; ring:(t:Theme)=>string; matches:boolean; info:string; likes:string }
export const dogs: Dog[] = [
  { name:'Luna', age:'3 yrs', breed:'Mixed breed, medium', shelter:'Rifugio Amici a 4 Zampe', distance:'4 km', tags:['Good with kids','Vaccinated','House trained'], tint:t=>t.sTint, ring:t=>t.sun, matches:true, info:'3 yrs · Mixed breed · Medium', likes:'38 likes this week' },
  { name:'Otto', age:'7 yrs', breed:'Beagle', shelter:'ENPA Milano', distance:'9 km', tags:['Calm','Senior','Good with cats'], tint:t=>t.vTint, ring:t=>t.violet, matches:false, info:'7 yrs · Beagle · Senior', likes:'12 likes this week' },
  { name:'Brina', age:'1 yr', breed:'Border collie mix', shelter:'Canile di Segrate', distance:'14 km', tags:['High energy','Needs garden','Puppy'], tint:t=>t.mTint, ring:t=>t.mint, matches:true, info:'1 yr · Border collie mix', likes:'51 likes this week' },
  { name:'Pepe', age:'5 yrs', breed:'Jack Russell', shelter:'ENPA Milano', distance:'6 km', tags:['Playful','Vaccinated'], tint:t=>t.cTint, ring:t=>t.coral, matches:false, info:'5 yrs · Jack Russell', likes:'27 likes this week' },
]
