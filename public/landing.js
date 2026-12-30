(function(){
"use strict";
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var GOLD="#f5b921", GOLD2="#ffd34d", TEAL="#2dd4bf", INK="#f2efe6", MUT="#a8a89c", DIM="#565a50", BAR="#3d423c";

/* marquee */
var words=["Bubble sort","Dijkstra","Binary search","Merge sort","BFS","Hash tables","Quicksort","Heaps","Dynamic programming","Trees","Graphs","Stacks & queues"];
var half=words.map(function(w,i){return '<span class="'+(i%3===0?"g":i%3===1?"t":"")+'">'+w+'</span><span>✦</span>';}).join("");
document.getElementById("marquee").innerHTML=half+half;

/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px 80px 0px'});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});

/* feature rows */
var FEATURES=[
 ["Lessons","70 topics · 7 modules","<strong>70 topics in 7 modules (DSA001–DSA070).</strong> Each has the intuition, why it exists, how it works, a worked example, the cost, where real projects use it, common mistakes, practice and a quiz. A topic is mastered when you tick its four steps: explain, implement, apply, retain."],
 ["Visualizer","Editable Python","A real Python script runs step by step. <strong>The gold line is the line that just ran</strong>, the variables show what changed, and the picture follows. Change the values, or change the code itself — even <strong>input()</strong> works: your program stops, asks you, and goes on with your answer."],
 ["Fill the gaps","Write the missing lines","Lines of the script are missing. <strong>You write them, and the program is run to check them</strong> — so every solution that works counts. Hints say the line in words first. The player also asks you to guess the next value before it shows the next step."],
 ["Algorithm race","2–4 at once","Two to four algorithms work on <strong>the same list at the same time</strong>. See insertion sort win on a nearly sorted list and quicksort meet its bad case — exactly what the hero above is doing right now."],
 ["Measure steps","30 topics vs theory","<strong>30 topics</strong> count their steps for growing inputs and draw them next to the curve that theory predicts. Steps are not seconds: one step is one executed statement, the same number on every computer."],
 ["Algorithm Match","Tell it your data","Say what data you have and what you want to do. <strong>Fixed rules rank the ideas that fit and say why</strong> — and it never suggests Dijkstra first when a cost is negative."],
 ["Learning Plan","Week by week","Set a goal and your minutes per day and get the topics <strong>week by week</strong>. After a quiz, a topic comes back for review after 1, 3, 7, 21 and 60 days."],
 ["Mock Interviews","25 · against the clock","<strong>25 coding tasks against the clock</strong>, with hints, real tests, a cost question and a score. Every interview solution passes its tests — and the starting code does not."],
 ["Playground","Your own Python","An empty page that visualizes <strong>your own Python</strong> — functions, classes, generators, match, exceptions, heapq, collections and more, running in a built-in engine that prints exactly what real Python 3.13 prints."]
];
var rowsEl=document.getElementById("rows");
FEATURES.forEach(function(f,i){
  var item=document.createElement("div");item.className="row-item";
  item.innerHTML='<button class="row-head" aria-expanded="false">'+
    '<span class="row-num">'+String(i+1).padStart(2,"0")+'</span>'+
    '<span class="row-title">'+f[0]+'</span>'+
    '<span class="row-tag">'+f[1]+'</span>'+
    '<span class="row-plus" aria-hidden="true">+</span></button>'+
    '<div class="row-body"><div class="row-body-inner">'+f[2]+'</div></div>';
  var head=item.querySelector(".row-head"), body=item.querySelector(".row-body");
  head.addEventListener("click",function(){
    var open=item.classList.contains("open");
    rowsEl.querySelectorAll(".row-item.open").forEach(function(o){
      o.classList.remove("open");o.querySelector(".row-body").style.maxHeight="0";
      o.querySelector(".row-head").setAttribute("aria-expanded","false");});
    if(!open){item.classList.add("open");body.style.maxHeight=body.scrollHeight+"px";head.setAttribute("aria-expanded","true");}
  });
  rowsEl.appendChild(item);
});

/* stats count-up */
var statsDone=false;
var sio=new IntersectionObserver(function(es){
  if(!es[0].isIntersecting||statsDone)return; statsDone=true;
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target=+el.getAttribute("data-count");el.textContent="0";
    if(reduced){el.textContent=target;return;}
    var t0=performance.now();
    (function tick(t){var p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
      if(p<1)requestAnimationFrame(tick);})(t0);
  });
},{threshold:.35});
sio.observe(document.getElementById("stats"));

/* ---------- gold-line stepper ---------- */
var LINES=[
 'lo, hi = <span class="num">0</span>, len(a) - <span class="num">1</span>',
 '<span class="kw">while</span> lo &lt;= hi:',
 '    mid = (lo + hi) // <span class="num">2</span>',
 '    <span class="kw">if</span> a[mid] == target:',
 '        <span class="kw">return</span> mid',
 '    <span class="kw">elif</span> a[mid] &lt; target:',
 '        lo = mid + <span class="num">1</span>',
 '    <span class="kw">else</span>:',
 '        hi = mid - <span class="num">1</span>'];
var STEPS=[
 {line:0,v:{lo:0,hi:30,mid:"—",target:47},t:"<b>lo</b> starts at the first index, <b>hi</b> at the last. The whole list of 31 values is still possible."},
 {line:1,v:{lo:0,hi:30,mid:"—",target:47},t:"While the window is not empty, keep searching. <b>lo ≤ hi</b> is true, so we enter the loop."},
 {line:2,v:{lo:0,hi:30,mid:15,target:47},t:"<b>mid = 15</b> — the middle of the window. One look here can discard half the list."},
 {line:3,v:{lo:0,hi:30,mid:15,target:47},t:"a[15] is 32, not 47. Not found yet."},
 {line:5,v:{lo:0,hi:30,mid:15,target:47},t:"32 is <b>less than</b> 47, so the target can only be in the right half."},
 {line:6,v:{lo:16,hi:30,mid:15,target:47},t:"<b>lo jumps to 16.</b> Sixteen values eliminated with a single comparison."},
 {line:1,v:{lo:16,hi:30,mid:15,target:47},t:"Window is now 16–30. Still not empty — loop again."},
 {line:2,v:{lo:16,hi:30,mid:23,target:47},t:"<b>mid = 23</b>, and a[23] is 52 — too big this time."},
 {line:7,v:{lo:16,hi:30,mid:23,target:47},t:"52 is greater than 47, so we take the <b>else</b> branch."},
 {line:8,v:{lo:16,hi:22,mid:23,target:47},t:"<b>hi drops to 22.</b> The window halves again: 16–22."},
 {line:2,v:{lo:16,hi:22,mid:19,target:47},t:"<b>mid = 19</b> — and a[19] is exactly 47."},
 {line:4,v:{lo:16,hi:22,mid:19,target:47},t:"<b>Return 19.</b> Found in 3 comparisons, where a linear scan could need 20. That is O(log n), watched."}
];
var codeEl=document.getElementById("code"), varsEl=document.getElementById("vars"), plainEl=document.getElementById("plain");
codeEl.innerHTML=LINES.map(function(l){return '<span class="ln">'+l+'</span>';}).join("");
var stepIdx=-1, prevVars={};
function renderStep(){
  var s=STEPS[Math.max(0,stepIdx)];
  codeEl.querySelectorAll(".ln").forEach(function(el,i){el.classList.toggle("active",stepIdx>=0&&i===s.line);});
  varsEl.innerHTML=["lo","hi","mid","target"].map(function(k){
    var changed=stepIdx>0&&String(prevVars[k])!==String(s.v[k]);
    return '<div class="var'+(changed?" changed":"")+'"><small>'+k+'</small><b>'+(stepIdx<0?"—":s.v[k])+'</b></div>';
  }).join("");
  plainEl.innerHTML=stepIdx<0?"Press <b>Next step</b> and watch the gold line move through a search for <b>47</b> in a sorted list of 31 values.":s.t;
  document.getElementById("stepBtn").textContent=stepIdx>=STEPS.length-1?"↻ Run it again":"Next step →";
  if(stepIdx>=0)prevVars=s.v;
}
document.getElementById("stepBtn").addEventListener("click",function(){
  stepIdx=stepIdx>=STEPS.length-1?0:stepIdx+1;renderStep();});
document.getElementById("resetBtn").addEventListener("click",function(){stepIdx=-1;prevVars={};renderStep();});
renderStep();

/* ---------- hero canvas ---------- */
var canvas=document.getElementById("viz"), ctx=canvas.getContext("2d");
var readout=document.getElementById("readout"), goldline=document.getElementById("goldline");
var W=0,H=0,DPR=1;
function resize(){
  DPR=Math.min(2,window.devicePixelRatio||1);
  var r=canvas.getBoundingClientRect(); W=r.width; H=r.height;
  canvas.width=W*DPR; canvas.height=H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0);
  draw();
}
function randArr(n){var a=[],i;for(i=0;i<n;i++)a.push(10+Math.random()*90);return a;}

/* traces */
function traceBubble(src){var a=src.slice(),steps=[],comp=0,swaps=0,n=a.length,i,j,t;
  for(i=0;i<n;i++)for(j=0;j<n-i-1;j++){comp++;
    if(a[j]>a[j+1]){t=a[j];a[j]=a[j+1];a[j+1]=t;swaps++;}
    steps.push({a:a.slice(),hi:[j,j+1],comp:comp,swaps:swaps});}
  return steps;}
function traceInsertion(src){var a=src.slice(),steps=[],comp=0,swaps=0,i,j,key;
  for(i=1;i<a.length;i++){key=a[i];j=i-1;
    while(j>=0){comp++;steps.push({a:a.slice(),hi:[j,j+1],comp:comp,swaps:swaps});
      if(a[j]<=key)break;a[j+1]=a[j];swaps++;j--;
      steps.push({a:a.slice(),hi:[j+1,j+2],comp:comp,swaps:swaps});}
    a[j+1]=key;steps.push({a:a.slice(),hi:[j+1],comp:comp,swaps:swaps});}
  return steps;}
function traceQuick(src){var a=src.slice(),steps=[],comp=0,swaps=0;
  function qs(lo,hi){if(lo>=hi)return;var pivot=a[hi],i=lo,j,t;
    for(j=lo;j<hi;j++){comp++;
      if(a[j]<pivot){t=a[i];a[i]=a[j];a[j]=t;swaps++;i++;}
      steps.push({a:a.slice(),hi:[j,hi],comp:comp,swaps:swaps});}
    t=a[i];a[i]=a[hi];a[hi]=t;swaps++;
    steps.push({a:a.slice(),hi:[i],comp:comp,swaps:swaps});
    qs(lo,i-1);qs(i+1,hi);}
  qs(0,a.length-1);return steps;}

var mode="race", playing=!reduced, visible=true, raf=null, lastT=0, holdUntil=0;
var race=null, search=null, bfs=null;

function newRace(){
  var base=randArr(24);
  race={lanes:[
    {name:"QUICKSORT",steps:traceQuick(base),idx:0,color:TEAL},
    {name:"INSERTION SORT",steps:traceInsertion(base),idx:0,color:INK},
    {name:"BUBBLE SORT",steps:traceBubble(base),idx:0,color:GOLD}
  ],doneAt:[0,0,0]};
  goldline.innerHTML="if a[j] &gt; a[j + 1]: swap&nbsp;&nbsp;# same list, three ways";
  readout.textContent="same list · three algorithms · one winner";
}
function newSearch(){
  var a=[],i,v=4;for(i=0;i<31;i++){v+=2+Math.random()*4;a.push(Math.round(v));}
  var target=a[6+Math.floor(Math.random()*19)];
  var lo=0,hi=a.length-1,steps=[];
  while(lo<=hi){var mid=(lo+hi)>>1;steps.push({lo:lo,hi:hi,mid:mid,found:a[mid]===target});
    if(a[mid]===target)break; if(a[mid]<target)lo=mid+1;else hi=mid-1;}
  search={a:a,target:target,steps:steps,idx:0,comp:0};
  goldline.innerHTML="mid = (lo + hi) // 2&nbsp;&nbsp;# halve the window";
  readout.textContent="searching for "+target+" in 31 sorted values";
}
var BFS_NODES=[[.08,.22],[.30,.10],[.54,.16],[.80,.08],[.16,.52],[.42,.42],[.68,.48],[.92,.38],[.28,.82],[.55,.76],[.82,.84],[.95,.68]];
var BFS_EDGES=[[0,1],[0,4],[1,2],[1,5],[2,3],[2,6],[3,7],[4,5],[4,8],[5,6],[5,9],[6,7],[6,10],[7,11],[8,9],[9,10],[10,11]];
function newBfs(){
  var adj=BFS_NODES.map(function(){return[];});
  BFS_EDGES.forEach(function(e){adj[e[0]].push(e[1]);adj[e[1]].push(e[0]);});
  var seen={0:true},queue=[0],order=[],steps=[];
  while(queue.length){var cur=queue.shift();order.push(cur);
    adj[cur].forEach(function(nb){if(!seen[nb]){seen[nb]=true;queue.push(nb);}});
    steps.push({cur:cur,visited:order.slice(),queue:queue.slice()});}
  bfs={steps:steps,idx:0};
  goldline.innerHTML="queue.append(neighbour)&nbsp;&nbsp;# first in, first out";
  readout.textContent="breadth-first: nearest nodes first";
}
function newRun(){ if(mode==="race")newRace(); else if(mode==="search")newSearch(); else newBfs(); draw(); }

/* drawing helpers */
function label(txt,x,y,color,size,align,weight){
  ctx.fillStyle=color;ctx.font=(weight||700)+" "+(size||11)+"px 'JetBrains Mono',monospace";
  ctx.textAlign=align||"left";ctx.textBaseline="alphabetic";ctx.fillText(txt,x,y);
}
function drawBars(a,hi,x,y,w,h,opts){
  opts=opts||{};var n=a.length,gap=Math.max(2,w/n*.22),bw=(w-gap*(n-1))/n,max=110,i;
  for(i=0;i<n;i++){
    var bh=Math.max(4,a[i]/max*h),bx=x+i*(bw+gap),by=y+h-bh;
    var c=BAR;
    if(opts.done)c=TEAL;
    else if(opts.dim&&opts.dim(i))c="#262a25";
    else if(opts.range&&opts.range(i))c="#5c6658";
    if(hi&&hi.indexOf(i)>=0)c=GOLD;
    if(opts.found===i)c=TEAL;
    ctx.fillStyle=c;
    ctx.beginPath();
    if(ctx.roundRect)ctx.roundRect(bx,by,bw,bh,Math.min(3,bw/2));else ctx.rect(bx,by,bw,bh);
    ctx.fill();
  }
}
function drawRace(){
  var pad=22,laneH=(H-28)/3;
  race.lanes.forEach(function(lane,li){
    var y=14+li*laneH, done=lane.idx>=lane.steps.length;
    var s=lane.steps[Math.min(lane.idx,lane.steps.length-1)];
    label(lane.name,pad,y+14,lane.color,11);
    var stats=s?("comparisons "+s.comp+" · swaps "+s.swaps):"";
    label(stats,W-pad,y+14,done?TEAL:MUT,11,"right");
    if(done)label("✓ SORTED",pad+ctx.measureText(lane.name).width+58,y+14,TEAL,11);
    drawBars(s?s.a:[],done?null:(s?s.hi:null),pad,y+24,W-pad*2,laneH-38,{done:done});
    if(li<2){ctx.strokeStyle="#232723";ctx.beginPath();ctx.moveTo(pad,y+laneH-4);ctx.lineTo(W-pad,y+laneH-4);ctx.stroke();}
  });
}
function drawSearch(){
  var pad=26,s=search.steps[Math.min(search.idx,search.steps.length-1)];
  var top=64,bh=H-top-76;
  label("TARGET  "+search.target,pad,40,GOLD2,13);
  label(W<560?("comparisons "+Math.min(search.idx+1,search.steps.length)):("comparisons "+Math.min(search.idx+1,search.steps.length)+"  ·  window "+s.lo+"–"+s.hi),W-pad,40,MUT,11,"right");
  drawBars(search.a,[s.mid],pad,top,W-pad*2,bh,{
    dim:function(i){return i<s.lo||i>s.hi;},
    range:function(i){return i>=s.lo&&i<=s.hi;},
    found:s.found?s.mid:-1});
  var n=search.a.length,gap=Math.max(2,(W-pad*2)/n*.22),bw=((W-pad*2)-gap*(n-1))/n;
  function cx(i){return pad+i*(bw+gap)+bw/2;}
  label("lo",cx(s.lo),H-34,TEAL,11,"center");
  label("mid",cx(s.mid),H-34,GOLD,11,"center",700);
  label("hi",cx(s.hi),H-34,TEAL,11,"center");
  [s.lo,s.mid,s.hi].forEach(function(i,k){
    ctx.fillStyle=k===1?GOLD:TEAL;ctx.beginPath();
    ctx.moveTo(cx(i)-5,H-52);ctx.lineTo(cx(i)+5,H-52);ctx.lineTo(cx(i),H-44);ctx.closePath();ctx.fill();});
  if(s.found)label("✓ FOUND at index "+s.mid+" — a linear scan could need "+(s.mid+1),W/2,H-12,TEAL,12,"center");
}
function drawBfs(){
  var pad=34,s=bfs.steps[Math.min(bfs.idx,bfs.steps.length-1)];
  var gw=W-pad*2,gh=H-118;
  function px(i){return pad+BFS_NODES[i][0]*gw;}
  function py(i){return 34+BFS_NODES[i][1]*gh;}
  BFS_EDGES.forEach(function(e){
    var hot=s.visited.indexOf(e[0])>=0&&s.visited.indexOf(e[1])>=0;
    ctx.strokeStyle=hot?"rgba(45,212,191,.55)":"#2e332e";ctx.lineWidth=hot?2:1.4;
    ctx.beginPath();ctx.moveTo(px(e[0]),py(e[0]));ctx.lineTo(px(e[1]),py(e[1]));ctx.stroke();});
  BFS_NODES.forEach(function(_,i){
    var visited=s.visited.indexOf(i)>=0, inQ=s.queue.indexOf(i)>=0, cur=s.cur===i;
    var r=cur?21:17;
    ctx.beginPath();ctx.arc(px(i),py(i),r,0,Math.PI*2);
    ctx.fillStyle=cur?GOLD:visited?"rgba(45,212,191,.9)":inQ?"rgba(245,185,33,.25)":"#22261f";
    ctx.fill();
    ctx.strokeStyle=cur?GOLD2:inQ?GOLD:"#3d423c";ctx.lineWidth=cur?3:1.6;ctx.stroke();
    label(String.fromCharCode(65+i),px(i),py(i)+4.5,cur||visited?"#14160f":MUT,12,"center");
  });
  var q=s.queue.map(function(i){return String.fromCharCode(65+i);}).join("  ");
  label("QUEUE →  "+(q||"empty"),pad,H-44,GOLD2,12);
  label("visited "+s.visited.length+" / 12",W-pad,H-44,MUT,11,"right");
  label("order: "+s.visited.map(function(i){return String.fromCharCode(65+i);}).join(" → "),pad,H-18,TEAL,12);
}
function draw(){
  if(!W)return;
  ctx.clearRect(0,0,W,H);
  if(mode==="race"&&race)drawRace();
  else if(mode==="search"&&search)drawSearch();
  else if(mode==="bfs"&&bfs)drawBfs();
}

/* animation loop */
var acc=0;
function frame(t){
  raf=requestAnimationFrame(frame);
  if(!playing||!visible)return;
  var dt=Math.min(60,t-(lastT||t));lastT=t;
  if(t<holdUntil)return;
  acc+=dt;
  if(mode==="race"){
    var stepMs=26;
    while(acc>=stepMs){acc-=stepMs;
      var allDone=true;
      race.lanes.forEach(function(lane){if(lane.idx<lane.steps.length){lane.idx++;allDone=false;}});
      if(allDone){holdUntil=t+1900;newRaceSoon();break;}
    }
  }else{
    var slowMs=mode==="search"?780:680;
    var obj=mode==="search"?search:bfs;
    if(acc>=slowMs){acc=0;
      if(obj.idx<obj.steps.length-1)obj.idx++;
      else{holdUntil=t+1900;newRunSoon();}
    }
  }
  draw();
}
var pendingNew=false;
function newRaceSoon(){if(pendingNew)return;pendingNew=true;
  setTimeout(function(){pendingNew=false;if(mode==="race"){newRace();draw();}},1900);}
function newRunSoon(){if(pendingNew)return;pendingNew=true;
  setTimeout(function(){pendingNew=false;newRun();},1900);}

/* controls */
var playBtn=document.getElementById("playBtn");
function setPlaying(p){playing=p;playBtn.textContent=p?"❚❚ Pause":"▶ Play";
  playBtn.setAttribute("aria-label",p?"Pause animation":"Play animation");}
playBtn.addEventListener("click",function(){setPlaying(!playing);lastT=0;});
document.getElementById("newBtn").addEventListener("click",function(){holdUntil=0;newRun();});
document.querySelectorAll(".tab").forEach(function(tab){
  tab.addEventListener("click",function(){
    document.querySelectorAll(".tab").forEach(function(x){x.setAttribute("aria-selected","false");});
    tab.setAttribute("aria-selected","true");
    mode=tab.getAttribute("data-mode");holdUntil=0;acc=0;newRun();
    if(!playing)setPlaying(true);
  });
});
new IntersectionObserver(function(es){visible=es[0].isIntersecting;lastT=0;},{threshold:.08})
  .observe(document.getElementById("stage"));
window.addEventListener("resize",resize);
setPlaying(playing);
newRun();resize();
raf=requestAnimationFrame(frame);
})();
