(function(root){
  'use strict';
  function decode(raw, valid){
    try{
      var parsed=JSON.parse(raw);
      return Array.isArray(parsed)?Array.from(new Set(parsed.filter(function(id){return valid.includes(id);} ))):[];
    }catch(e){return [];}
  }
  function filter(items, topics){
    return items.filter(function(item){return topics.has(item.category);});
  }
  var api={decode:decode,filter:filter};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.FavoriteTopics=api;
})(typeof globalThis==='object'?globalThis:this);
