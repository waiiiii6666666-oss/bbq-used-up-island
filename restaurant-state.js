(function(root){
const ITEMS=[
 ['signature','signature','MOO KATA TABLE','泰式猪锅组合','中央烤盘与外围汤锅的双重体验。','pork'],
 ['pork','meat','PORK BELLY','猪五花肉','粉白相间的漫画食材拼盘。','pork'],
 ['lettuce','vegetables','GREEN & CRUNCHY','生菜拼盘','为你的虚拟餐桌添一点绿。','lettuce'],
 ['mushroom','vegetables','FOREST FRIENDS','菌菇拼盘','香菇与金针菇的趣味组合。','shiitake'],
 ['shrimp','seafood','SHRIMP PARADE','鲜虾拼盘','把海洋色彩加入自选套餐。','shrimp'],
 ['soup','soup','GOLDEN SOUP','金色汤底概念','为你的食材搭配一锅金色暖汤。','corn'],
 ['drink','drinks','CITRUS POP','柑橘气泡饮概念','一杯亮黄色的快乐灵感。','tomato']
].map(([id,category,en,name,description,art])=>({id,category,en,name,description,art}));
const OFFERS=[{id:'dish',name:'小岛餐盘收藏卡',cost:{pork:1,veg:1},icon:'🍽'},{id:'badge',name:'Gon 餐桌探索徽章',cost:{points:15},badge:true,icon:'★'},{id:'coupon',name:'餐厅礼遇券',cost:{points:25},coupon:true,icon:'🎟'},{id:'set',name:'聚餐套餐资格卡',cost:{pork:2,veg:3,points:20},icon:'🎁'}];
const fresh=()=>({version:1,people:'2',cart:{},broth:'golden',cards:[],bookings:[],motion:true});
function load(raw){try{const s=JSON.parse(raw);if(!s||typeof s!=='object')return fresh();return {...fresh(),people:['2','4','6','family'].includes(s.people)?s.people:'2',cart:Object.fromEntries(ITEMS.map(i=>[i.id,Math.max(0,Math.min(20,Math.floor(Number(s.cart?.[i.id])||0)))])),broth:['golden','clear','veggie'].includes(s.broth)?s.broth:'golden',cards:Array.isArray(s.cards)?s.cards.slice(0,30):[],bookings:Array.isArray(s.bookings)?s.bookings.slice(0,30):[],motion:s.motion!==false}}catch{return fresh()}}
function change(s,id,n){if(!ITEMS.some(i=>i.id===id)||!Number.isInteger(n))return false;s.cart[id]=Math.max(0,Math.min(20,(s.cart[id]||0)+n));return true}
function recommend(s,people){if(!['2','4','6','family'].includes(people))return false;s.people=people;const n=people==='family'?4:Number(people);s.cart={signature:1,pork:n,lettuce:Math.ceil(n/2),mushroom:Math.ceil(n/2),shrimp:Math.ceil(n/2),soup:1,drink:n};return true}
const day=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
function booking(s,b,now=Date.now()) {const today=new Date(now+8*3600000).toISOString().slice(0,10),date=String(b.date||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date<today)return {ok:false,message:'请选择今天或之后的有效日期'};if(!['2','4','6','family'].includes(b.people)||!['11:30','13:00','17:30','19:00','20:30'].includes(b.time)||!['friends','family','date'].includes(b.type))return {ok:false,message:'请选择完整的用餐信息'};if(Date.parse(date+'T'+b.time+':00+08:00')<=now)return {ok:false,message:'这个时段已经过去，请选择未来时段'};const record={...b,id:'DEMO-TABLE-'+now,createdAt:now,demo:true};s.bookings.unshift(record);s.bookings=s.bookings.slice(0,30);return {ok:true,record}}
const api={ITEMS,OFFERS,fresh,load,change,recommend,day,booking};if(typeof module==='object')module.exports=api;else root.RestaurantModel=api;
})(typeof window==='object'?window:globalThis);
