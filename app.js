let combos=[];

fetch("combos.json")
.then(r=>r.json())
.then(data=>{
  combos=data;
  fill("blade","上蓋");
  fill("ratchet","固鎖");
  fill("bit","軸");
  ["blade","ratchet","bit"].forEach(id=>{
    document.getElementById(id).addEventListener("change",update);
  });
  update();
});

function fill(id,key){
  const s=document.getElementById(id);
  [...new Set(combos.map(x=>x[key]))].sort().forEach(v=>{
    const o=document.createElement("option");
    o.value=v;o.textContent=v;
    s.appendChild(o);
  });
}

function update(){
 const b=blade.value;
 const r=ratchet.value;
 const bt=bit.value;

 const data=combos.filter(c=>
 (!b||c["上蓋"]===b)&&
 (!r||c["固鎖"]===r)&&
 (!bt||c["軸"]===bt)
 );

 drawSummary(data);
 drawCards(data);
}

function top(data,key){
 const m={};
 data.forEach(x=>m[x[key]]=(m[x[key]]||0)+1);
 return Object.entries(m).sort((a,b)=>b[1]-a[1]);
}

function list(arr){
 if(arr.length===0) return "<p>無資料</p>";
 return "<ol>"+arr.slice(0,10).map(x=>`<li>${x[0]} (${x[1]})</li>`).join("")+"</ol>";
}

function drawSummary(data){
 summary.innerHTML=`
 <div class='count'>符合資料：${data.length}</div>
 <h3>熱門 Blade</h3>${list(top(data,"上蓋"))}
 <h3>熱門 Ratchet</h3>${list(top(data,"固鎖"))}
 <h3>熱門 Bit</h3>${list(top(data,"軸"))}
 `;
}

function drawCards(data){
 cards.innerHTML="";
 data.forEach(c=>{
   cards.innerHTML+=`
   <div class="card">
      <h3>${c["上蓋"]}</h3>
      <div>${c["英文"]}</div>
      <p><b>${c["固鎖"]}</b> / <b>${c["軸"]}</b></p>
      <div class="rank">🏆 ${c["名次"]}</div>
      <div>📅 ${c["日期"]}</div>
   </div>`;
 });
}
