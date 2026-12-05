// Shared unit classification. Keep IDs stable for saves, networking and assets.
const UNIT_CATALOG = Object.freeze({
  ally: Object.freeze({
    knight: Object.freeze({id:'knight',name:'기본 기사',role:'melee',hp:150,attack:15,attackInterval:1.5,moveSpeed:10,attackRange:0.9,upgrades:Object.freeze({path1:Object.freeze([{attackBonus:5},{attackBonus:10}]),path2:Object.freeze([{hpBonus:25},{hpBonus:50}]),path3:Object.freeze([{attackSpeedMultiplier:1.05},{attackSpeedMultiplier:1.10}])}),assetBase:'/assets/ally/knight/'}),
    archer: Object.freeze({id:'archer',name:'궁수',role:'ranged',assetBase:'/assets/ally/archer/'}),
    mage: Object.freeze({id:'mage',name:'마법사',role:'magic',assetBase:'/assets/ally/mage/'})
  }),
  enemy: Object.freeze({
    goblin: Object.freeze({id:'goblin',name:'기본 고블린',role:'melee',hp:70,attack:8,attackInterval:1.3,moveSpeed:10,attackRange:0.4,assetBase:'/assets/enemy/goblin/'})
  }),
  npc: Object.freeze({})
});
if(typeof module!=='undefined'&&module.exports) module.exports=UNIT_CATALOG;
if(typeof window!=='undefined') window.UNIT_CATALOG=UNIT_CATALOG;
