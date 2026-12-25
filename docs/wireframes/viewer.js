/* Khung xem: menu, trạng thái, cỡ màn hình, chuyển trang theo #id/trạng-thái */
{
const $ = s => document.querySelector(s);
const groups = [...new Set(SCREENS.map(s=>s.g))];
$('#menu').innerHTML = `<button data-go="tong-quan">Tổng quan</button>` + groups.map(g=>`<h3>${g}</h3>`+SCREENS.filter(s=>s.g===g).map(s=>`<button data-go="${s.id}">${s.name}</button>`).join('')).join('');
let size = innerWidth<760 ? 'mobile' : 'desktop';
const draw = () => {
  const [id,n] = location.hash.slice(1).split('/'), s = SCREENS.find(x=>x.id===id), body = document.body;
  body.className = size+(s?'':' over');
  document.querySelectorAll('#menu button').forEach(b=>b.classList.toggle('on',b.dataset.go===(s?id:'tong-quan')));
  document.querySelectorAll('#size button').forEach(b=>b.classList.toggle('on',b.dataset.size===size));
  if(!s){
    $('#name').textContent='Tổng quan'; $('#ucs').textContent=`${SCREENS.length} màn hình cho ${Object.keys(UCS).length} use case. Bấm tên màn hình để xem; các nút trong wireframe cũng chuyển trang được.`;
    $('#states').innerHTML=''; $('#notes').innerHTML='';
    $('#frame').innerHTML=`<table class="map"><tr><th>Use case</th><th>Màn hình</th></tr>${Object.entries(UCS).map(([k,v])=>`<tr><td><b>${k}</b> ${v}</td><td>${SCREENS.filter(x=>x.uc.includes(k)).map(x=>`<button data-go="${x.id}">${x.name}</button>`).join('')}</td></tr>`).join('')}</table>`;
    return;
  }
  const keys = Object.keys(s.states), i = keys[+n||0]===undefined ? 0 : +n||0;
  $('#name').textContent=s.name; $('#ucs').textContent=s.uc.map(u=>`${u} ${UCS[u]}`).join(' · ');
  $('#states').innerHTML = keys.length>1 ? keys.map((k,j)=>`<button data-go="${id}/${j}" class="${j===i?'on':''}">${k}</button>`).join('') : '';
  $('#frame').innerHTML = s.states[keys[i]];
  $('#notes').innerHTML = s.notes.map(t=>t[0]==='?'?`<li class="ask"><b>Cần chốt:</b> ${t.slice(1)}</li>`:`<li>${t}</li>`).join('');
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.size){size=b.dataset.size;draw()}
  if(b.dataset.go){location.hash=b.dataset.go;scrollTo(0,0)}});
addEventListener('hashchange',draw);
draw();
}
