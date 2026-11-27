/* Barra de meses para las páginas de cada mes: «‹ mes anterior · Todos los meses · mes siguiente ›».
   Se incluye con <script src="../assets/meses.js" data-mes="2026-11" defer></script>
   Publica su alto en la variable CSS --mb para que la cabecera de la página se coloque debajo. */
(function(){
  var s=document.currentScript,id=s.getAttribute('data-mes'),base=new URL('../',s.src).href;
  function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function aplana(ms){var o=[];(ms||[]).forEach(function(m){if(m.entrevistas&&m.entrevistas.length){m.entrevistas.forEach(function(e){var x={};for(var k in m)if(k!=='entrevistas')x[k]=m[k];for(var k2 in e)x[k2]=e[k2];x.mesId=m.id;x.estado=e.estado||m.estado||'publicado';o.push(x)})}else{var x={};for(var k in m)x[k]=m[k];x.mesId=m.id;o.push(x)}});return o}
function busca(M,id){for(var i=0;i<M.length;i++)if(M[i].id===id)return i;for(var j=0;j<M.length;j++)if(M[j].mesId===id)return j;return -1}
  fetch(base+'meses.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){
    var M=aplana(d.meses),i=busca(M,id);if(i<0)return;
    var a=M[i-1],b=M[i+1];
    function link(m,dir,cls){if(!m)return '<span class="'+cls+'"></span>';var pub=m.estado==='publicado',href=pub?base+m.ficha:base+'#'+m.id;
      var mes=esc(m.mes),corto=esc(m.mes.split(' ')[0]);
      return '<a class="'+cls+'" href="'+esc(href)+'" aria-label="'+mes+(pub?', '+esc(m.artista):', próximamente')+'">'+(dir<0?'‹ ':'')+
        '<span class="mb-lg">'+mes+(pub?' · '+esc(m.artista):' · próximamente')+'</span><span class="mb-sm">'+corto+'</span>'+(dir>0?' ›':'')+'</a>'}
    var bar=document.createElement('nav');bar.className='meses-bar';bar.setAttribute('aria-label','Otros meses');
    bar.innerHTML=link(a,-1,'p')+'<a class="todos" href="'+esc(base)+'#'+esc(M[i].id)+'"><span class="mb-lg">Artistas del mes · todos los meses</span><span class="mb-sm">Todos los meses</span></a>'+link(b,1,'n');
    var st=document.createElement('style');
    st.textContent='.meses-bar{position:relative;z-index:40;display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;min-height:38px;padding:8px max(4vw,16px);background:#000;border-bottom:1px solid rgba(241,231,214,.16);font:500 12.5px/1.3 "Instrument Sans",system-ui,sans-serif;letter-spacing:.02em}'+
      '.meses-bar a{color:rgba(241,231,214,.72);text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:4px 0}.meses-bar a:hover{color:#e3b04b}'+
      '.meses-bar .n{text-align:right}.meses-bar .todos{color:#e3b04b;text-align:center}.meses-bar .mb-sm{display:none}'+
      '@media(max-width:640px){.meses-bar .mb-lg{display:none}.meses-bar .mb-sm{display:inline}.meses-bar{font-size:12px;gap:8px}}'+
      '@media(min-width:1800px){.meses-bar{font-size:14px;min-height:44px}}';
    document.head.appendChild(st);document.body.insertBefore(bar,document.body.firstChild);
    var set=function(){document.documentElement.style.setProperty('--mb',bar.offsetHeight+'px')};set();
    if('ResizeObserver' in window)new ResizeObserver(set).observe(bar);
  }).catch(function(){});
})();
