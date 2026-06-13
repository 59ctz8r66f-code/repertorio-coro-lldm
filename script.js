
fetch('data/cantos.json')
.then(r=>r.json())
.then(data=>{
const s=document.getElementById('search');
const r=document.getElementById('results');
function render(q=''){
r.innerHTML='';
data.filter(x=>x.titulo.toLowerCase().includes(q.toLowerCase()))
.forEach(x=>{
r.innerHTML+=`<div class="card"><b>${x.titulo}</b><br>Página ${x.pagina}</div>`;
});
}
render();
s.oninput=()=>render(s.value);
});
