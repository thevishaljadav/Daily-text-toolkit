(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.TextTools=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){"use strict";
const split=t=>t.split(/\r\n|\n|\r/u);
const tools={
upper:t=>t.toLocaleUpperCase(),lower:t=>t.toLocaleLowerCase(),
title:t=>t.toLocaleLowerCase().replace(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu,w=>w[0].toLocaleUpperCase()+w.slice(1)),
trim:t=>split(t).map(s=>s.trim()).join("\n"),
dedupe:t=>[...new Set(split(t))].join("\n"),
sort:t=>split(t).sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:"base"})).join("\n"),
json:t=>JSON.stringify(JSON.parse(t),null,2),
minify:t=>JSON.stringify(JSON.parse(t)),
spaces:t=>split(t).map(s=>s.replace(/[^\S\r\n]+/gu," ").trim()).join("\n")
};
function metrics(t){const words=t.trim()?t.trim().match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu)||[]:[];const count=words.length;const seconds=count?Math.max(1,Math.ceil(count/200*60)):0;return{words:count,chars:[...t].length,lines:t?split(t).length:0,reading:seconds<60?String(seconds)+" sec":String(Math.ceil(seconds/60))+" min"};}
return{tools,metrics};});