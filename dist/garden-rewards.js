// Host integration boundary: replace the demo adapter with a server-authorized reward provider.
// The provider must validate eligibility and idempotency on the server. Front-end counts are not proof.
(()=>{let provider=null;window.GardenRewardGateway={configure(adapter){if(!adapter||typeof adapter.redeem!=='function')throw new TypeError('redeem(request) is required');provider=adapter},async redeem(request){if(provider)return provider.redeem(request);return {id:'DEMO-GARDEN-'+request.offerId,status:'demo',redeemable:false,message:'资格卡已收集'}}}})();
