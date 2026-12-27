const assert=require('node:assert/strict');
const pref=require('../favorite-topics.js');
assert.deepEqual(pref.decode('["ai","ai","bad","tech"]',['ai','tech']),['ai','tech']);
assert.deepEqual(pref.decode('oops',['ai']),[]);
assert.deepEqual(pref.decode('{"ai":true}',['ai']),[]);
assert.deepEqual(pref.filter([{category:'ai'},{category:'tech'}],new Set(['ai'])),[{category:'ai'}]);
console.log('Favorite topics regression: PASS');
