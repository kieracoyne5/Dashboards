/* Shared sidebar, theme toggle and popovers. Plain JavaScript, no libraries. */
(function(){
  var P={moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',spark:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',glass:'<path d="M8 22h8M12 15v7"/><path d="M7 2h10l1 7a6 6 0 0 1-12 0z"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',send:'<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',layers:'<path d="M12 2l10 5-10 5L2 7l10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',flame:'<path d="M12 2c1 3.5 5 5.6 5 10.5a5 5 0 0 1-10 0c0-2 .9-3.5 2-4.7.2 1.6 1 2.7 2 3.2C10.8 8.4 11.2 5 12 2z"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',chev:'<path d="M6 9l6 6 6-6"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'};
  var ic=function(n,c){return '<svg class="i'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'};
  var NAV=[['index.html','Home','home'],['portfolio.html','Portfolio','grid'],['style-guide.html','Style Guide','book'],['design-options.html','Design Options','pen']];
  var DASH=[['plane-crashes-dashboard.html','Flight Incidents','send'],['flight-log.html','Flight Log','moon'],['wildfires-dashboard.html','Wildfires','flame'],['wildfire-embers.html','Wildfire Embers','spark'],['holidays-2026.html','Holidays 2026','gift'],['wine-quality-dashboard.html','Wine · Tableau','droplet'],['aviation-history-dashboard.html','Aviation · Tableau','clock'],['wine-quality-powerbi.html','Wine · Power BI','glass'],['aviation-history-powerbi.html','Aviation · Power BI','compass']];
  var here=(location.pathname.split('/').pop()||'index.html');
  var onDash=DASH.some(function(d){return d[0]===here});
  function link(a){return '<a href="'+a[0]+'" title="'+a[1]+'"'+(a[0]===here?' class="on" aria-current="page"':'')+'>'+ic(a[2])+'<span>'+a[1]+'</span></a>'}
  var HOME=NAV[0],PF=NAV[1],REST=NAV.slice(2),open=false;
  var html='<a href="index.html" class="lg" title="Kiera Coyne"><img src="kc-logo.png" alt=""><span>Kiera Coyne</span></a>'+link(HOME)
   +'<button class="rl'+((onDash||here==='portfolio.html')?' cur':'')+'" id="ddb" aria-expanded="'+(open?'true':'false')+'" aria-controls="sub" title="Portfolio">'+ic('grid')+'<span>Portfolio</span>'+ic('chev','chev')+'</button>'
   +'<div class="sub" id="sub"'+(open?'':' hidden')+'>'+link(['portfolio.html','All Dashboards','layers'])+DASH.map(link).join('')+'</div>'
   +REST.map(link).join('');
  var host=document.getElementById('rail');
  var nav=document.createElement('nav');nav.className='rail';nav.setAttribute('aria-label','Site');nav.innerHTML=html;
  if(host){host.appendChild(nav)}
  else{ // dashboard pages with their own layout
    var me=document.currentScript,dark=me&&me.getAttribute('data-variant')==='dark';
    nav.className='rail rail-fixed'+(dark?' rail-dark':'');document.body.classList.add('has-rail');document.body.insertBefore(nav,document.body.firstChild);
    if(dark&&!document.querySelector('.hdr,header.top,.sitebar')){
      var pg=location.pathname.split('/').pop()||'index.html',nm='Dashboard';
      for(var k=0;k<DASH.length;k++){if(DASH[k][0]===pg)nm=DASH[k][1]}
      var bar=document.createElement('header');bar.className='sitebar';
      bar.innerHTML='<div class="cr">Kiera Coyne &nbsp;/&nbsp; <b>'+nm+'</b></div>'
       +'<a class="ib" href="https://www.linkedin.com/in/kiera-coyne/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg class="f" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>'
       +'<a class="ib" href="https://public.tableau.com/app/profile/kiera5778/vizzes" target="_blank" rel="noopener" aria-label="Tableau Public"><svg viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg></a>'
       +'<a class="ib" href="./Kiera-Coyne-Resume.pdf" target="_blank" rel="noopener" aria-label="Resume (PDF)"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/></svg></a>'
       +'<a class="av" href="./index.html"><img src="./kc-logo.png" alt=""><span>Kiera Coyne</span></a>';
      document.body.insertBefore(bar,nav.nextSibling);document.body.classList.add('has-sitebar');
    }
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

/* Mobile menu: one compact bar with a menu button */
(function(){
  var H='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function go(){var r=document.querySelector('nav.rail');if(!r||r.getAttribute('data-m'))return;r.setAttribute('data-m','1');
    var lg=r.querySelector('.lg');if(!lg)return;
    var t=document.createElement('span');t.className='mt';var on=r.querySelector('a.on[aria-current] span');t.textContent=on?on.textContent:(document.title||'').split('|')[0].trim();
    var b=document.createElement('button');b.type='button';b.className='mbtn';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');b.innerHTML=H;
    lg.after(t);t.after(b);var tg=document.querySelector('#th,#theme');if(tg){var m=document.createElement('button');m.type='button';m.className='mbtn mth';m.setAttribute('aria-label','Toggle light and dark mode');m.innerHTML='<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>';m.addEventListener('click',function(){tg.click()});t.after(m);}
    b.addEventListener('click',function(){var o=r.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.innerHTML=o?X:H});
    r.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a&&!a.classList.contains('lg')&&a.getAttribute('href')!=='#'){r.classList.remove('open');b.innerHTML=H}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
