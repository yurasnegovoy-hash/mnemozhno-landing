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
 700:{always:['mak'],rows:PACK,bonus:{gipnoz:10,diag:10}}};
for(const p in GRID){const s=GRID[p].rows.reduce((a,r)=>a+r.w,0);if(s!==100)throw Error('сетка '+p+': '+s+'%')}
function rnd(n){const a=new Uint32Array(1),m=4294967296-4294967296%n;do root.crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n}
function roll(p,rand=rnd){let x=rand(10000)/100;for(const row of GRID[p].rows){if(x<row.w)return row;x-=row.w}}
function bonus(p,rand=rnd){let x=rand(10000)/100;for(const k in GRID[p].bonus||{}){if(x<GRID[p].bonus[k])return k;x-=GRID[p].bonus[k]}return null}
root.AVT={GRID,roll,rnd,bonus};
})(typeof globalThis!=='undefined'?globalThis:window);
