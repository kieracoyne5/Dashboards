/* Shared sidebar, theme toggle and popovers. Plain JavaScript, no libraries. */
(function(){
  var P={moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',spark:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',glass:'<path d="M8 22h8M12 15v7"/><path d="M7 2h10l1 7a6 6 0 0 1-12 0z"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',send:'<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',layers:'<path d="M12 2l10 5-10 5L2 7l10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',flame:'<path d="M12 2c1 3.5 5 5.6 5 10.5a5 5 0 0 1-10 0c0-2 .9-3.5 2-4.7.2 1.6 1 2.7 2 3.2C10.8 8.4 11.2 5 12 2z"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',chev:'<path d="M6 9l6 6 6-6"/>'};
  var ic=function(n,c){return '<svg class="i'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'};
  var NAV=[['index.html','Home','home'],['portfolio.html','Portfolio','grid'],['style-guide.html','Style Guide','book'],['design-options.html','Design Options','pen']];
  var DASH=[['plane-crashes-dashboard.html','Flight Incidents','send'],['flight-log.html','Flight Log','moon'],['wildfires-dashboard.html','Wildfires','flame'],['wildfire-embers.html','Wildfire Embers','spark'],['wine-quality-dashboard.html','Wine · Tableau','droplet'],['aviation-history-dashboard.html','Aviation · Tableau','clock'],['wine-quality-powerbi.html','Wine · Power BI','glass'],['aviation-history-powerbi.html','Aviation · Power BI','compass']];
  var here=(location.pathname.split('/').pop()||'index.html');
  var onDash=DASH.some(function(d){return d[0]===here});
  function link(a){return '<a href="'+a[0]+'" title="'+a[1]+'"'+(a[0]===here?' class="on" aria-current="page"':'')+'>'+ic(a[2])+'<span>'+a[1]+'</span></a>'}
  var html='<a href="index.html" class="lg" title="Kiera Coyne"><img src="kc-logo.png" alt=""><span>Kiera Coyne</span></a>'+NAV.map(link).join('')+'<hr>'
   +'<button class="rl'+(onDash?' cur':'')+'" id="ddb" aria-expanded="'+(onDash?'true':'false')+'" aria-controls="sub" title="Dashboards">'+ic('layers')+'<span>Dashboards</span>'+ic('chev','chev')+'</button>'
   +'<div class="sub" id="sub"'+(onDash?'':' hidden')+'>'+DASH.map(link).join('')+'</div>';
  var host=document.getElementById('rail');
  var nav=document.createElement('nav');nav.className='rail';nav.setAttribute('aria-label','Site');nav.innerHTML=html;
  if(host){host.appendChild(nav)}
  else{ // dashboard pages with their own layout
    var me=document.currentScript,dark=me&&me.getAttribute('data-variant')==='dark';
    nav.className='rail rail-fixed'+(dark?' rail-dark':'');document.body.classList.add('has-rail');document.body.insertBefore(nav,document.body.firstChild);
  }
  var b=nav.querySelector('#ddb');
  b.addEventListener('click',function(){var s=nav.querySelector('#sub'),h=s.hidden=!s.hidden;b.setAttribute('aria-expanded',String(!h))});
  /* Theme: shared with the flight incidents dashboard through the same storage key */
  function theme(t){document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('fd-theme',t)}catch(e){}}
  var saved=null;try{saved=localStorage.getItem('fd-theme')}catch(e){}
  if(!document.documentElement.getAttribute('data-theme')||saved)theme(saved||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  var tb=document.getElementById('th');if(tb)tb.addEventListener('click',function(){theme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark')});
  /* Popovers on the career flow chart: hover and focus work in CSS, tap toggles here */
  var nodes=document.querySelectorAll('.node');
  function closeAll(except){nodes.forEach(function(n){if(n!==except){n.classList.remove('open');n.setAttribute('aria-expanded','false')}})}
  nodes.forEach(function(n){n.addEventListener('click',function(e){e.stopPropagation();var o=!n.classList.contains('open');closeAll(n);n.classList.toggle('open',o);n.setAttribute('aria-expanded',String(o))})});
  document.addEventListener('click',function(){closeAll()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
})();
