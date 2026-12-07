(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CheckinModel=api})(typeof window==='undefined'?globalThis:window,function(){
const MILESTONES=[{days:7,title:'WEEK OF JOY',cn:'一周快乐金币',icon:'◉',reward:{coins:100}},{days:10,title:'LUCKY LITTLE TEN',cn:'幸运抽奖机会',icon:'✦',reward:{spins:1}},{days:20,title:'GON GIFT CLUB',cn:'品牌礼品收藏卡',icon:'🎁',reward:{badges:1},card:'gift'},{days:30,title:'ISLAND SUPERSTAR',cn:'高级奖励与专属徽章',icon:'♛',reward:{coins:200,points:50,badges:1},card:'premium'}];
const PRIZES=[{id:'coins',name:'快乐金币 ×30',icon:'◉',color:'#ffe035',reward:{coins:30}},{id:'points',name:'岛屿积分 ×12',icon:'✦',color:'#73da35',reward:{points:12}},{id:'coupon',name:'用餐礼遇礼遇券',icon:'🎟',color:'#ff4f97',reward:{},card:'coupon'},{id:'badge',name:'Gon 幸运收藏徽章',icon:'♛',color:'#24bffc',reward:{badges:1}}];
const dayKey=(now=Date.now())=>new Date(now+28800000).toISOString().slice(0,10);
const previous=d=>new Date(Date.parse(d+'T00:00:00Z')-86400000).toISOString().slice(0,10);
function fresh(){return {version:1,records:{},claims:{},spins:1,welcome:true,draws:[],pending:null,coupons:[],outbox:[],sequence:0,motion:true}}
function load(raw){let p;try{p=JSON.parse(raw)}catch{}if(!p||p.version!==1)return fresh();return {...fresh(),...p,records:{...p.records},claims:{...p.claims},draws:Array.isArray(p.draws)?p.draws:[],coupons:Array.isArray(p.coupons)?p.coupons:[],outbox:Array.isArray(p.outbox)?p.outbox:[]}}
function streak(s,now=Date.now()){const today=dayKey(now);let d=s.records[today]?today:previous(today),n=0;while(s.records[d]){n++;d=previous(d)}return n}
function longest(s){let best=0,n=0,last='';for(const d of Object.keys(s.records).sort()){n=last===previous(d)?n+1:1;best=Math.max(best,n);last=d}return best}
function queue(s,kind,r){const id='checkin-'+kind+'-'+(++s.sequence);s.outbox.push({id,...r});return id}
function check(s,now=Date.now()){const day=dayKey(now);if(s.records[day])return {ok:false,message:'今天已签到，明天再来和 Gon 见面！'};s.records[day]={at:now};const veg=Number(day.slice(-2))%2===0;queue(s,'day-'+day,{coins:16,points:4,seeds:{lettuce:1},petFood:{feed:1},...(veg?{veg:1,produce:{tomato:1}}:{pork:1})});return {ok:true,message:'签到成功！金币、积分、种子、饲料与食材卡已入库。',streak:streak(s,now),day}}
function unlocked(s,days){return longest(s)>=days}
function addCard(s,kind,now,id){const names={coupon:'Gon 用餐礼遇礼遇券',gift:'Gon 品牌礼品收藏卡',premium:'USED UP 高级奖励卡'};s.coupons.push({id:'DEMO-'+id,kind,name:names[kind],amount:'待配置',validity:'待配置',status:'available',createdAt:now,redeemable:false})}
function claim(s,days,now=Date.now()){const m=MILESTONES.find(m=>m.days===days);if(!m||!unlocked(s,days)||s.claims[days])return {ok:false,message:s.claims[days]?'这份奖励已领取':'连续签到达到目标后解锁'};s.claims[days]=now;const {spins=0,...r}=m.reward;s.spins+=spins;const id=queue(s,'milestone-'+days,r);if(m.card)addCard(s,m.card,now,id);return {ok:true,message:days+' DAYS 奖励已领取！'}}
function beginDraw(s,random,now=Date.now()){if(s.pending)return {ok:false,message:'这次抽奖正在揭晓'};if(s.spins<1)return {ok:false,message:'抽奖次数不足，连续签到 10 天解锁下一次'};s.spins--;const index=Math.min(3,Math.max(0,Math.floor(random*4))),id='draw-'+(++s.sequence);s.pending={id,index,at:now};return {ok:true,index,id}}
function finishDraw(s,now=Date.now()){if(!s.pending)return null;const d=s.pending,p=PRIZES[d.index];s.pending=null;s.draws.unshift({...d,finishedAt:now,name:p.name});queue(s,d.id,p.reward);if(p.card)addCard(s,p.card,now,d.id);return p}
function simulateUse(s,id){const c=s.coupons.find(c=>c.id===id);if(!c||c.status!=='available')return false;c.status='simulated';return true}
function migrate(s,legacy){const d=legacy?.lastDay;if(Object.keys(s.records).length===0&&/^\d{4}-\d{2}-\d{2}$/.test(d||'')){s.records[d]={at:Date.parse(d+'T04:00:00Z'),legacy:true};return true}return false}
return {MILESTONES,PRIZES,dayKey,previous,fresh,load,streak,longest,check,unlocked,claim,beginDraw,finishDraw,simulateUse,migrate};
});
