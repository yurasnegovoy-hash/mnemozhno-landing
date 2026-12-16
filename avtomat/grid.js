/* запасные вероятности для показа, розыгрыш идёт на сервере */
(function(root){
const PACK=[
  {w:40,c:['legkost','energiya','devochka']},
  {w:30,c:['zhizn','legkost','energiya']},
  {w:20,c:['muzh','legkost','energiya']},
  {w:10,c:['muzh','zhizn','legkost']}];
const GRID={
 300:{always:[],rows:[{w:35,c:['legkost']},{w:35,c:['devochka']},{w:20,c:['zhizn']},{w:10,c:['muzh']}]},
 500:{always:[],rows:PACK},
 700:{always:['mak'],rows:PACK,bonus:{gipnoz:1,diag:1},per:50}};
for(const p in GRID){const s=GRID[p].rows.reduce((a,r)=>a+r.w,0);if(s!==100)throw Error('сетка '+p+': '+s+'%')}
function rnd(n){const a=new Uint32Array(1),m=4294967296-4294967296%n;do root.crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n}
function roll(p,rand=rnd){let x=rand(10000)/100;for(const row of GRID[p].rows){if(x<row.w)return row;x-=row.w}}
function deck(p,rand=rnd){const g=GRID[p];if(!g.bonus)return null;const d=[];for(const k in g.bonus)for(let i=0;i<g.bonus[k];i++)d.push(k);while(d.length<g.per)d.push(null);for(let i=d.length-1;i>0;i--){const j=rand(i+1);[d[i],d[j]]=[d[j],d[i]]}return d}
root.AVT={GRID,roll,rnd,deck};
})(typeof globalThis!=='undefined'?globalThis:window);
