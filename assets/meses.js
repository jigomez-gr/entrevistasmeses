/* Barra de meses para las páginas de cada mes: «‹ mes anterior · Todos los meses · mes siguiente ›».
   Se incluye con <script src="../assets/meses.js" data-mes="2026-12" defer></script> */
(function(){
  var s=document.currentScript,id=s.getAttribute('data-mes'),base=new URL('../',s.src).href;
  function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  fetch(base+'meses.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){
    var M=d.meses,i=M.findIndex(function(m){return m.id===id});if(i<0)return;
    var a=M[i-1],b=M[i+1];
    function link(m,dir){if(!m)return '<span></span>';var href=m.estado==='publicado'?base+m.ficha:base+'#'+m.id;
      return '<a href="'+esc(href)+'">'+(dir<0?'‹ ':'')+esc(m.mes)+(m.estado==='publicado'?' · '+esc(m.artista):' · próximamente')+(dir>0?' ›':'')+'</a>'}
    var bar=document.createElement('nav');bar.className='meses-bar';bar.setAttribute('aria-label','Otros meses');
    bar.innerHTML=link(a,-1)+'<a class="todos" href="'+esc(base)+'#'+esc(id)+'">Artista del mes · todos los meses</a>'+link(b,1);
    var st=document.createElement('style');
    st.textContent='.meses-bar{position:relative;z-index:40;display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;padding:9px max(4vw,16px);background:#000;border-bottom:1px solid rgba(241,231,214,.16);font:500 12px/1.3 "Instrument Sans",system-ui,sans-serif;letter-spacing:.02em}'+
      '.meses-bar a{color:rgba(241,231,214,.72);text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.meses-bar a:hover{color:#e3b04b}'+
      '.meses-bar a:last-child{text-align:right}.meses-bar .todos{color:#e3b04b;text-align:center}'+
      '.top{top:37px}@media(max-width:600px){.meses-bar{grid-template-columns:1fr 1fr}.meses-bar .todos{grid-column:1/-1;grid-row:1}.meses-bar{font-size:11.5px}.top{top:62px}}';
    document.head.appendChild(st);document.body.insertBefore(bar,document.body.firstChild);
  }).catch(function(){});
})();
