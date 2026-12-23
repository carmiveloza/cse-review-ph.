"use strict";document.addEventListener("DOMContentLoaded",()=>{
  
  const params = new URLSearchParams(window.location.search);

if (
  params.get("subject") === "numerical" &&
  params.get("topic") === "basic-arithmetic"
) {
  window.location.replace("basic-arithmetic.html");
  return;
}
  const p=new URLSearchParams(location.search),s=window.REVIEW_SUBJECTS.find(x=>x.id===p.get("subject")),t=s?.topics.find(x=>x[0]===p.get("topic")),root=document.querySelector("#lesson");if(!s||!t){root.innerHTML='<h1>Lesson not found</h1><p>Please choose a topic from the review library.</p><a class="btn" href="library.html">Return to library</a>';return}document.title=t[1]+" | SerbisyoReview PH";root.innerHTML=`<div class="crumb"><a href="library.html">Review library</a> / ${escapeHTML(s.name)}</div><span class="pill">${escapeHTML(s.name)}</span><h1>${escapeHTML(t[1])}</h1><p class="muted">Starter lesson · Read, work through the example, then review the common mistake.</p><h2>What to learn</h2><p>${escapeHTML(t[2])}</p><h2>Worked example</h2><div class="callout">${escapeHTML(t[3])}</div><h2>Common mistake to avoid</h2><p>${escapeHTML(t[4])}</p><p><a class="btn" href="library.html">← Back to all topics</a></p>`});
