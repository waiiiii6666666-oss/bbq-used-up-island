(()=>{
// Shared local demo wallet. Server authorization is required before real rewards exist.
const KEY='bbq-wallet-v1',snapshots=new WeakMap();let wallet;const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
function get(){if(wallet)return wallet;wallet=read(KEY);if(!wallet){wallet={coins:(read('bbq-pet-v1')?.coins??100)+(read('bbq-garden-v1')?.coins??120),ids:[]};localStorage.setItem(KEY,JSON.stringify(wallet))}return wallet}
function write(){localStorage.setItem(KEY,JSON.stringify(wallet))}
function attach(s){s.coins=get().coins;snapshots.set(s,s.coins);return s}
function commit(s){const before=snapshots.get(s);if(before===undefined)return attach(s);const delta=s.coins-before;if(delta){get().coins=Math.max(0,get().coins+delta);write()}attach(s)}
function reward(id,coins=0){if(get().ids.includes(id))return;get().coins+=coins;get().ids.push(id);write()}
function supplies(id,r){for(const [key,field,values] of [['bbq-pet-v1','stock',r.petFood],['bbq-garden-v1','seeds',r.seeds]]){if(!values)continue;const model=key.includes('pet')?window.FarmModel:window.GardenModel,s=model.load(localStorage.getItem(key));s.sharedClaims=s.sharedClaims||[];if(s.sharedClaims.includes(id))continue;for(const [k,n] of Object.entries(values))if(k in s[field])s[field][k]+=n;s.sharedClaims.push(id);localStorage.setItem(key,JSON.stringify(s))}window.dispatchEvent(new Event('island:supplies'))}
window.SharedWallet={inventory:()=>({seeds:read('bbq-garden-v1')?.seeds||window.GardenModel?.fresh().seeds||{},petFood:read('bbq-pet-v1')?.stock||window.FarmModel?.fresh().stock||{}}),get:()=>get().coins,attach,commit,reward,supplies,reset(){wallet={coins:220,ids:[]};write()}};
window.addEventListener('storage',e=>{if(e.key===KEY){wallet=null;window.dispatchEvent(new Event('island:wallet'))}});
})();
