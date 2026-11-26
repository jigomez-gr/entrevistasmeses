/* Tarjeta «Artista del mes» para insertar en la landing general de soniqueteflamenco.com.
   Uso: <div id="soniquete-artista-del-mes"></div>
        <script src="https://<donde-este-este-repositorio>/widget.js" defer></script>
   Muestra el último mes publicado (o el de data-mes="2026-11") con enlaces al recorrido y a la ficha. */
(function(){
  var s=document.currentScript,base=new URL('./',s.src).href,el=document.getElementById('soniquete-artista-del-mes');
  if(!el)return;
  function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  fetch(base+'meses.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){
    var M=d.meses.filter(function(m){return m.estado==='publicado'}),want=el.getAttribute('data-mes');
    var m=(want&&M.filter(function(x){return x.id===want})[0])||M[M.length-1];if(!m)return;
    var root=el.attachShadow?el.attachShadow({mode:'open'}):el;
    root.innerHTML='<style>'+
      ':host{display:block}.c{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);background:#070203;color:#f1e7d6;border:1px solid rgba(227,176,75,.5);font:16px/1.5 Georgia,serif;overflow:hidden}'+
      '.f{background:#111 center/cover;min-height:260px}.t{padding:26px 28px}.k{font:600 12px/1.4 system-ui,sans-serif;color:#e3b04b;letter-spacing:.06em}'+
      'h3{font:400 clamp(34px,4vw,52px)/1 Georgia,serif;margin:10px 0 8px}h3 i{color:#e3b04b}p{margin:0 0 18px;color:rgba(241,231,214,.75);font:15px/1.5 system-ui,sans-serif}'+
      'a{display:inline-block;margin:0 10px 10px 0;padding:12px 18px;border:1px solid #e3b04b;color:#f1e7d6;text-decoration:none;font:600 14px/1 system-ui,sans-serif}a.m{background:#e3b04b;color:#070203}a:hover{background:#f1e7d6;color:#070203}'+
      '@media(max-width:640px){.c{grid-template-columns:1fr}.f{min-height:200px}}</style>'+
      '<div class="c"><div class="f" style="background-image:url(&quot;'+esc(base+m.foto)+'&quot;)" role="img" aria-label="'+esc(m.artista)+'"></div>'+
      '<div class="t"><div class="k">Artista del mes · '+esc(m.mes)+'</div><h3>'+esc((m.nombreLineas||[m.artista])[0])+(m.nombreLineas&&m.nombreLineas[1]?' <i>'+esc(m.nombreLineas[1])+'</i>':'')+'</h3>'+
      '<p>'+esc(m.resumen||'')+'</p><a class="m" href="'+esc(base+m.recorrido)+'">Ver el recorrido</a><a href="'+esc(base+m.ficha)+'">Su ficha</a><a href="'+esc(base)+'">Todos los meses</a></div></div>';
  }).catch(function(){});
})();
