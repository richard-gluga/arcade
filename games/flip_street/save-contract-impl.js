// A market is generated from the week and district. Save only decisions and settled amounts.
export const limits = {profit: 100_000_000, earned: 1_000_000_000, flips: 999999, sale: 100_000_000};
export const legacyState = () => ({
  version: 1, day: 1, week: 1, cash: 125000, district: 0, inspected: 0, passed: 0,
  stars: 0, perks: [0,0,0,0], wins: [0,0,0,0], feats: 0,
  best: {profit: 0, earned: 0, flips: 0, sale: 0},
  project: null, bid: null, history: []
});
const int = (x,max=1_000_000_000,min=0) => Number.isSafeInteger(x) && x>=min && x<=max;
const shape = (o,keys) => !!o && typeof o==='object' && !Array.isArray(o) &&
  Object.keys(o).length===keys.length && keys.every(k=>Object.hasOwn(o,k));
const list = (a,len,n) => Array.isArray(a) && a.length===len && Array.from(a).every(x=>int(x,n));
const amount = n=>int(n,100_000_000);
function receipt(h,d){
  return shape(h,['week','district','lot','paid','spent','price','fee','days','stars','grade']) &&
    int(h.week) && int(h.district,d) && int(h.lot,6) &&
    [h.paid,h.spent,h.price,h.fee].every(amount) && int(h.days) && int(h.stars,5) && int(h.grade,100);
}
function project(p,old){
  return shape(p,['lot','paid','spent','start','jobs','paint','door','tries','sale',...(old?[]:['studio'])]) && (old || studio(p.studio)) &&
    int(p.lot,6) && amount(p.paid) && amount(p.spent) && int(p.start) &&
    list(p.jobs,16,3) && int(p.paint,7) && int(p.door,7) && int(p.tries,999999) &&
    (p.sale===null || (shape(p.sale,['ad','pitch','step']) &&
      int(p.sale.ad,2) && int(p.sale.pitch,3) && int(p.sale.step,18)));
}
export const newStudio = () => ({
  decor:[0,0,0,0], yard:[0,0,0], events:[0,0,0], tour:[0,0,0], loan:0, push:0
});
export const secondState = () => ({
  ...legacyState(), version:2, wins:[0,0,0,0,0], offers:Array(7).fill(0), rentals:[], medals:0
});
export const newSite = (week=0) => ({
  week, layout:0, style:0, items:[], clean:0, clues:0, secret:0, annex:0, story:0, chapter:0, deal:0, classic:0
});
const newCity = () => ({
  live:newSite(), sites:[], archive:[], blocks:Array(35).fill(0), councils:Array(5).fill(0),
  bonds:Array(5).fill(3), chapters:Array(5).fill(0), staff:0, tenants:[], projects:Array.from({length:6},()=>({stage:0,choices:0,spent:0,score:0})),
  finds:0, turn:0, revenue:0
});
export const emptyState = () => ({...secondState(),version:3,city:newCity()});
export function migrate(value){
  const s=structuredClone(value);
  if(s.version===3) return s;
  if(s.version===1){
    if(s.project) s.project.studio=newStudio();
    s.wins.push(0);
  }
  const next={...emptyState(),...s,version:3};
  next.city.tenants=next.rentals.map(()=>newTenant());
  if(next.project){
    next.city.live.week=s.week;
    next.city.live.classic=1;
  }
  return next;
}
function studio(t){
  return shape(t,Object.keys(newStudio())) && list(t.decor,4,4) && list(t.yard,3,8) &&
    list(t.events,3,3) && list(t.tour,3,12) && int(t.loan,2) && int(t.push,2) &&
    [t.yard,t.tour].every(a=>new Set(a.filter(Boolean)).size===a.filter(Boolean).length);
}
function rental(r){
  return shape(r,['week','district','lot','value','income','terms','cost']) &&
    int(r.week,1e9,1) && int(r.district,4) && int(r.lot,6) &&
    [r.value,r.income,r.cost].every(amount) && int(r.terms,1e9);
}
export const newTenant=()=>({rent:0,status:0,care:0});
function site(v){
  return shape(v,Object.keys(newSite())) && int(v.week) && int(v.layout,15) && int(v.style,2) && int(v.clean,3) &&
    int(v.clues,7) && int(v.secret,2) && int(v.annex,2) && int(v.story,3) && int(v.chapter,999999) &&
    int(v.deal,3) && int(v.classic,1) && Array.isArray(v.items) && v.items.length<=24 &&
    Array.from(v.items).every(n=>int(n,48*16*4-1)) && new Set(v.items.map(n=>n%48)).size===v.items.length;
}
function memory(a){
  return shape(a,['district','lot','jobs','paint','door','yard','decor','site','price','grade']) &&
    int(a.district,4) && int(a.lot,6) && list(a.jobs,16,3) && int(a.paint,7) && int(a.door,7) &&
    list(a.yard,3,8) && list(a.decor,4,4) && site(a.site) && amount(a.price) && int(a.grade,100);
}
const bounded=(a,n,check)=>Array.isArray(a)&&a.length<=n&&Array.from(a).every(check);
function city(c,s){
  return shape(c,Object.keys(newCity())) && site(c.live) && (!s.project||c.live.week>0) &&
    bounded(c.sites,3,v=>shape(v,['district','site','p','due','job','quality'])&&int(v.district,4)&&
      site(v.site)&&v.site.week>0&&project(v.p,false)&&!v.p.sale&&v.p.start<=s.day&&int(v.due)&&
      int(v.job,15)&&int(v.quality,3)) && c.sites.length+Number(!!s.project||!!s.bid)<=3 &&
    bounded(c.archive,144,memory) && list(c.blocks,35,999999) && list(c.councils,5,7) &&
    list(c.bonds,5,10) && list(c.chapters,5,999999) && int(c.staff,7) &&
    bounded(c.tenants,3,t=>shape(t,['rent','status','care'])&&int(t.rent,2)&&int(t.status,3)&&int(t.care,10)) &&
    c.tenants.length===s.rentals.length && bounded(c.projects,6,v=>shape(v,['stage','choices','spent','score'])&&
      int(v.stage,25)&&int(v.choices,63)&&amount(v.spent)&&int(v.score,10000))&&c.projects.length===6&&
    int(c.finds,65535)&&int(c.turn)&&int(c.revenue,1e12);
}
export function validState(s){
  const old=s?.version===1,d=old?3:4;
  return shape(s,Object.keys(old?legacyState():s?.version===2?secondState():emptyState())) &&
    (old || ((s.version===2||s.version===3) && list(s.offers,7,3) && int(s.medals,65535) &&
      Array.isArray(s.rentals) && s.rentals.length<=3 && Array.from(s.rentals).every(rental))) &&
    (s.version!==3||city(s.city,s)) && int(s.day,1e9,1) && int(s.week,1e9,1) && int(s.cash,1e12) && int(s.district,d) &&
    int(s.inspected,127) && int(s.passed,127) && int(s.stars) &&
    list(s.perks,4,3) && list(s.wins,d+1,999999) && int(s.feats,65535) &&
    shape(s.best,Object.keys(limits)) && Object.keys(limits).every(k=>int(s.best[k],limits[k])) &&
    Array.isArray(s.history) && s.history.length<=30 && Array.from(s.history).every(h=>receipt(h,d)) &&
    (s.project===null || (project(s.project,old) && s.project.start<=s.day)) &&
    (s.bid===null || (s.project===null && shape(s.bid,['lot','price','turn','rival']) &&
      int(s.bid.lot,6) && amount(s.bid.price) && int(s.bid.turn,100) && int(s.bid.rival,2)));
}
export const canReplace=(prev,next)=>validState(next) && (!prev || prev.version<=next.version);
export function mergeAllTime(a,b){
  return Object.fromEntries(Object.entries(limits).map(([k,m])=>[k,Math.max(...[a,b].map(s=>int(s?.[k],m)?s[k]:0))]));
}
export const recordsFromState=s=>mergeAllTime(s?.best,null);
export function mergeRecords(preferred,other){
  const s=validState(preferred)?migrate(preferred):emptyState();
  if(validState(other)) s.best=mergeAllTime(s.best,other.best);
  return s;
}
