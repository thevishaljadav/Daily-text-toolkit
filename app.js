"use strict";
const editor=document.querySelector("#editor"),status=document.querySelector("#status"),undo=document.querySelector("#undo"),saveState=document.querySelector("#saveState");
let previous=null;
const KEY="daily-text-toolkit-draft-v2";
function message(t){status.textContent=t;}
function update(){const m=TextTools.metrics(editor.value);for(const k of ["words","chars","lines","reading"])document.getElementById(k).textContent=m[k];undo.disabled=previous===null;}
function save(){try{localStorage.setItem(KEY,editor.value);saveState.textContent="Draft saved locally";}catch{saveState.textContent="Local save unavailable";}}
function change(next,notice){if(next===editor.value){message("No changes needed.");return;}previous=editor.value;editor.value=next;update();save();message(notice||"Text updated.");}
try{const draft=localStorage.getItem(KEY);if(draft!==null){editor.value=draft;saveState.textContent="Draft restored";}}catch{saveState.textContent="Local save unavailable";}
editor.addEventListener("input",()=>{update();save();message("");});
document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{try{change(TextTools.tools[b.dataset.action](editor.value),"Done — text updated.");}catch(e){message("Invalid JSON. Check quotation marks, commas and brackets.");}}));
undo.addEventListener("click",()=>{if(previous!==null){const old=previous;previous=null;editor.value=old;update();save();message("Last change undone.");}});
document.querySelector("#clear").addEventListener("click",()=>{if(editor.value&&confirm("Clear all text? You can undo this action."))change("","Text cleared.");});
document.querySelector("#copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(editor.value);message("Copied to clipboard.");}catch{editor.focus();editor.select();message("Clipboard unavailable. Text selected — copy manually.");}});
document.querySelector("#download").addEventListener("click",()=>{const url=URL.createObjectURL(new Blob([editor.value],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="daily-text.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);message("Download requested.");});
if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
update();