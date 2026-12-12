/* video URLs: 'videos/x.mp4' comes from the CDN (config.js) or assets/videos/; full URLs and assets/... paths are left alone */
/* Home page loop + showreel: only works marked home:true in config.js (all videos if none is marked) */
function homeVids(){var a=WORKS.filter(function(w){return w.type==='vid'&&w.home});return a.length?a:WORKS.filter(function(w){return w.type==='vid'})}
function z2(n){return n<10?'0'+n:''+n}
function vurl(p){
  if(!p||/^(https?:)?\/\//.test(p)||/^assets\//.test(p))return p;
  var base=(typeof CDN==='string'&&CDN)?CDN.replace(/\/*$/,'/'):'assets/';
  return base+p.replace(/^\/+/,'');
}
(function(){if(typeof CDN==='string'&&/^https?:/.test(CDN)){var l=document.createElement('link');l.rel='preconnect';l.href=CDN.replace(/^(https?:\/\/[^\/]+).*/,'$1');l.crossOrigin='';document.head.appendChild(l)}})();
/* main.js - the site behaviour (intro, pages, video wall, chat). You normally do not need to edit this file. */
(function(){
  var intro=document.getElementById('intro'),v=document.getElementById('v'),site=document.getElementById('site'),
      stage=document.getElementById('stage'),start=document.getElementById('start'),
      T=[],triggered=false,opened=false,raf=0;

  [].forEach.call(document.querySelectorAll('[data-f]'),function(e){e.textContent=CFG[e.getAttribute('data-f')]});
  [].forEach.call(document.querySelectorAll('[data-tel]'),function(e){e.href='tel:'+CFG.phone.replace(/[^+\d]/g,'')});
  [].forEach.call(document.querySelectorAll('[data-mail]'),function(e){e.href='mailto:'+CFG.email});
  [].forEach.call(document.querySelectorAll('[data-tg]'),function(e){e.href='https://t.me/'+CFG.tg.slice(1);e.target='_blank';e.rel='noopener'});
  [].forEach.call(document.querySelectorAll('[data-soc]'),function(e){var u=SOC[e.getAttribute('data-soc')];if(u){e.href=u;e.target='_blank';e.rel='noopener';e.hidden=false}});
  document.documentElement.style.setProperty('--thumb','url("'+document.getElementById('still').src+'")');
  /* glass-lens section titles: wavy milky letters with magnifying glass spheres */
  function glassTitle(h,idx){
    var orig=h.textContent.trim(),txt=orig.toUpperCase(),n=txt.length,ns='gt'+idx;
    var W=800,H=240,fs=Math.min(120,Math.floor(660/(n*.62)));
    var lay=[
      [[168,118,74],[640,128,58],[352,38,22],[512,212,19],[742,62,16]],
      [[640,120,72],[170,128,56],[470,40,20],[322,212,21],[60,72,15]],
      [[400,124,66],[170,102,50],[652,150,46],[560,30,18],[250,216,17]]
    ][idx%3];
    var seed=idx*7+3;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
    var d='<defs>'+
      '<linearGradient id="'+ns+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--g1)"/><stop offset="1" style="stop-color:var(--g2)"/></linearGradient>'+
      '<linearGradient id="'+ns+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffef6"/><stop offset="1" stop-color="#eee6c4"/></linearGradient>'+
      '<radialGradient id="'+ns+'g"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".7" stop-color="#fff" stop-opacity=".12"/><stop offset=".92" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#5e4616" stop-opacity=".55"/></radialGradient>'+
      '<filter id="'+ns+'w" x="-5%" y="-25%" width="110%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#4d350a" flood-opacity=".38"/></filter>'+
      '<filter id="'+ns+'l" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>'+
      '<filter id="'+ns+'n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 .3 0 0 0 0 .23 0 0 0 0 .08 .7 0 0 0 -.2"/><feComposite in2="SourceAlpha" operator="in"/></filter>';
    lay.forEach(function(o,k){d+='<clipPath id="'+ns+'c'+k+'"><circle cx="'+o[0]+'" cy="'+o[1]+'" r="'+o[2]+'"/></clipPath>'});
    d+='</defs>';
    var s='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+d+
      '<rect width="'+W+'" height="'+H+'" rx="40" fill="url(#'+ns+'b)"/>'+
      '<rect width="'+W+'" height="'+H+'" rx="40" filter="url(#'+ns+'n)"/>'+
      '<path id="'+ns+'p" d="M30 150C170 120 285 180 400 150S635 120 770 150" fill="none"/>'+
      '<text id="'+ns+'t" font-size="'+fs+'" text-anchor="middle" fill="url(#'+ns+'f)" filter="url(#'+ns+'w)" style="font-family:\'Bagel Fat One\',Chango,\'Arial Rounded MT Bold\',system-ui,sans-serif;font-weight:900"><textPath href="#'+ns+'p" startOffset="50%">'+txt+'</textPath></text>';
    lay.forEach(function(o,k){
      var x=o[0],y=o[1],r=o[2],big=r>=44,sc=big?1.6:1.45;
      /* spheres drift; the magnified copy is counter-moved so the lens always shows the real letters beneath */
      var mv=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),A=big?18:13,q=[];
      for(var m=0;m<3;m++)q.push([(rnd()*2-1)*A,(rnd()*2-1)*A]);
      var dur=(7+k*1.3).toFixed(1),bg=(-k*1.9).toFixed(1);
      var anim=function(f){
        if(!mv)return '';
        var v='0 0;'+q.map(function(w){return (w[0]*f).toFixed(1)+' '+(w[1]*f).toFixed(1)}).join(';')+';0 0';
        return '<animateTransform attributeName="transform" type="translate" values="'+v+'" keyTimes="0;.25;.5;.75;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1" dur="'+dur+'s" begin="'+bg+'s" repeatCount="indefinite"/>';
      };
      s+='<g>'+anim(1);
      s+='<circle cx="'+(x+r*.2)+'" cy="'+(y+r*.32)+'" r="'+(r*.92)+'" fill="#3d2a06" opacity=".38" filter="url(#'+ns+'l)"/>';
      s+='<g clip-path="url(#'+ns+'c'+k+')"><g>'+anim(-sc)+'<use href="#'+ns+'t" transform="translate('+x+' '+y+') scale('+sc+') translate('+(-x)+' '+(-y)+')"/></g></g>';
      s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+ns+'g)"/>';
      s+='<circle cx="'+x+'" cy="'+y+'" r="'+(r-1)+'" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/>';
      s+='<circle cx="'+x+'" cy="'+y+'" r="'+(r*.86)+'" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>';
      if(big){
        for(var j=0;j<7;j++){
          var a=rnd()*6.283,dd=rnd()*r*.62,bx=x+Math.cos(a)*dd,by=y+Math.sin(a)*dd,br=r*(.035+rnd()*.075);
          s+='<g class="bb" style="animation-delay:-'+(rnd()*4).toFixed(1)+'s"><circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="'+br.toFixed(1)+'" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".85" stroke-width="1.3"/><circle cx="'+(bx-br*.3).toFixed(1)+'" cy="'+(by-br*.3).toFixed(1)+'" r="'+(br*.28).toFixed(1)+'" fill="#fff" opacity=".85"/></g>';
        }
      }
      s+='<path d="M'+(x-r*.72)+' '+(y-r*.1)+' A'+(r*.74)+' '+(r*.74)+' 0 0 1 '+(x-r*.12)+' '+(y-r*.72)+'" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="'+(r*.06)+'" stroke-linecap="round"/>';
      s+='<rect x="'+(x+r*.34)+'" y="'+(y-r*.66)+'" width="'+(r*.2)+'" height="'+(r*.3)+'" rx="'+(r*.05)+'" fill="#fff" opacity=".9" transform="rotate(14 '+x+' '+y+')"/>';
      s+='<ellipse cx="'+x+'" cy="'+(y+r*.82)+'" rx="'+(r*.5)+'" ry="'+(r*.1)+'" fill="#fff" opacity=".3"/>';
      s+='</g>';
    });
    s+='</svg>';
    h.classList.add('gt');
    h.innerHTML='<span class="sr">'+orig+'</span>'+s;
  }
  [].forEach.call(document.querySelectorAll('#site h2'),function(h,i){glassTitle(h,i)});

  /* name conveyor: the name repeats and slides along like a belt */
  var cvt=document.querySelector('#site .cvt');
  for(var q=0;q<4;q++){var cs=document.createElement('span');cs.textContent=CFG.name;cvt.appendChild(cs)}
  /* rolling hover on buttons, filters, footer and contact links */
  [].forEach.call(document.querySelectorAll('#site .btn,#site .chip,#site .crow a'),function(a){
    if(a.children.length)return;
    var tx=a.textContent;if(!tx.trim())return;a.textContent='';
    var w=document.createElement('span');w.className='rl rl2';
    var s1=document.createElement('span');s1.className='r1';s1.textContent=tx;
    var s2=document.createElement('span');s2.className='r2';s2.textContent=tx;s2.setAttribute('aria-hidden','true');
    w.appendChild(s1);w.appendChild(s2);a.appendChild(w);
  });
  /* nav + footer links: letters laid out on a concave arc (ends up, middle down), zoom on hover */
  function curveLinks(sel,c){
    [].forEach.call(document.querySelectorAll(sel),function(a,i){
      var tx=a.textContent;if(!tx.trim())return;a.textContent='';
      var w=document.createElement('span');w.className='nt';w.style.setProperty('--i',i);
      var n=tx.length;
      for(var k=0;k<n;k++){
        var u=k-(n-1)/2,s=document.createElement('span');s.className='cl';
        s.textContent=tx.charAt(k)===' '?'\u00A0':tx.charAt(k);
        s.style.setProperty('--y',(-c*u*u).toFixed(2)+'px');
        s.style.setProperty('--r',(Math.atan(-2*c*u/9)*180/Math.PI).toFixed(1)+'deg');
        s.style.setProperty('--k',k);
        w.appendChild(s);
      }
      a.appendChild(w);
    });
  }
  /* text stays straight; the nav and footer panels are the curved shapes */

  /* 3D Adobe-style cubes: intro on the TV + floating in the hero */
  var BR=[['Pr','#9999ff'],['Ae','#9999ff'],['Ps','#31a8ff'],['Ai','#ff9a00'],['Dr','#3d5f93'],['CC','#ffffff']];
  function cube(n,c){
    var w=document.createElement('div');w.className='cw';
    var b=document.createElement('div');b.className='cube';
    ['fr','bk','rt','lf','tp','bt'].forEach(function(k){
      var f=document.createElement('div');f.className='f '+k;f.style.setProperty('--c',c);
      if(k==='fr'){if(n==='Dr')f.classList.add('drf');else if(n==='CC')f.classList.add('ccf');else f.textContent=n}b.appendChild(f);
    });
    w.appendChild(b);return w;
  }
    
  /* ---- Home top picture: one slide per video (built early so the TV copy shows it too) ---- */
  (function(){
    var hs=document.querySelector('#site .hs');if(!hs)return;
    var vids=homeVids();
    vids.forEach(function(w,i){
      var s=document.createElement('div');s.className='s'+(i===0?' on':'');s.setAttribute('data-t','vid');s._w=w;
      var im=document.createElement('div');im.className='sim';
      if(w.thumb)im.style.backgroundImage='linear-gradient(rgba(10,6,0,.05),rgba(10,6,0,.4)),url("'+w.thumb+'")';
      var cap=document.createElement('div');cap.className='cap';
      var h=document.createElement('h3');h.textContent=w.title;
      var sp=document.createElement('span');sp.textContent='\u25B6 WATCH';
      cap.appendChild(h);cap.appendChild(sp);s.appendChild(im);s.appendChild(cap);hs.appendChild(s);
    });
    var c=document.querySelector('#site .hcnt');if(c)c.textContent='01 / '+z2(vids.length);
  })();

  /* live copy of the site shown on the TV screen */
  var clone=site.cloneNode(true);
  clone.removeAttribute('id');clone.style.cssText='opacity:1;transform:none';
  [].forEach.call(clone.querySelectorAll('[id]'),function(e){e.removeAttribute('id')});
  [].forEach.call(clone.querySelectorAll('.dicewrap'),function(e){e.parentNode.removeChild(e)});   /* the TV copy has no dice: only the flying one */
  document.getElementById('tvs').appendChild(clone);

  function land(){return innerWidth>=innerHeight*0.9}
  function holdT(){
    var vw=innerWidth,vh=innerHeight,S=land()?Math.max(vw/854,vh/480):vw/620,F=land()?[427,240]:[420,229];
    return 'translate('+vw/2+'px,'+vh/2+'px) scale('+S+') translate('+(-F[0])+'px,'+(-F[1])+'px)';
  }
  function zoomT(){
    var vw=innerWidth,vh=innerHeight,S=land()?Math.max(vw/572,vh/326):vw/572;
    return 'translate('+vw/2+'px,'+vh/2+'px) scale('+S+') translate(-420px,-229px)';
  }
  function mob(){document.body.classList.toggle('m',innerWidth<=700);document.body.classList.toggle('tm',innerWidth<=900)}
  function place(){mob();if(!stage.classList.contains('zooming'))stage.style.transform=holdT()}
  addEventListener('resize',place);place();

  function later(f,ms){T.push(setTimeout(f,ms))}
  function reveal(){
    opened=true;
    document.body.classList.remove('locked');
    site.classList.add('show');intro.classList.add('done');window.scrollTo(0,0);
  }
  /* ---- intro: the dice leaves the remote, flies to the TV and pulls the zipper that opens the screen ---- */
  var fd=document.getElementById('flyd'),fdice=fd.querySelector('.dice'),
      zl=document.getElementById('zl'),zr=document.getElementById('zr'),
      spawned=false,drf=0,ZW=572,ZH=326,ZK=.42,TVL=134,TVT=66;
  function coverMap(px,py){var vw=innerWidth,vh=innerHeight,S=Math.max(vw/1936,vh/1088);return [vw/2+(px-968)*S,vh/2+(py-544)*S]}
  function stageMap(x,y){
    var vw=innerWidth,vh=innerHeight,land=vw>=vh*.9,S=land?Math.max(vw/854,vh/480):vw/620,F=land?[427,240]:[420,229];
    return [vw/2+S*(x-F[0]),vh/2+S*(y-F[1]),S];
  }
  function setZip(sx){
    /* zl = top half, zr = bottom half; the seam runs along the middle, the slider travels left to right */
    var h=ZH/2,xc=Math.max(0,sx-h/ZK),yy=Math.max(0,h-ZK*sx);
    zl.style.clipPath='polygon(0 0,'+ZW+'px 0,'+ZW+'px '+(h+1)+'px,'+sx+'px '+(h+1)+'px,'+xc+'px '+yy+'px,0 '+yy+'px)';
    zr.style.clipPath='polygon(0 '+ZH+'px,'+ZW+'px '+ZH+'px,'+ZW+'px '+(h-1)+'px,'+sx+'px '+(h-1)+'px,'+xc+'px '+(ZH-yy)+'px,0 '+(ZH-yy)+'px)';
  }
  setZip(0);
  function putDice(x,y,k,rx,ry,op){
    fd.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+k.toFixed(3)+')';
    fdice.style.transform='rotateX('+rx.toFixed(1)+'deg) rotateY('+ry.toFixed(1)+'deg)';
    fd.style.opacity=op;
  }
  function eio(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
  var hw=document.querySelector('#site .hero .dicewrap'),hd=hw&&hw.querySelector('.dice');
  function runDice(){
    if(spawned)return;spawned=true;
    var d0=performance.now(),P0=coverMap(1000,480),top=stageMap(TVL,TVT+ZH/2),K=(58*top[2])/100,
        FLY=1500,ZIP=750,LAND=1400,zipOn=false,panelsOut=false,fl=null,lastRx=-14,lastRy=-24;
    if(hw)hw.style.visibility='hidden';                    /* the real dice appears when the flying one lands on it */
    later(reveal,FLY+ZIP+1100);
    function heroRot(){var m=/rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\)/.exec(hd?hd.style.transform:'');return m?[parseFloat(m[1]),parseFloat(m[2])]:[-18,-28]}
    function heroSpot(){                                   /* where the hero dice really sits on the page */
      if(!hw)return [innerWidth/2,innerHeight/2,1.9];
      var tr=site.style.transition,tf=site.style.transform;site.style.transition='none';site.style.transform='none';
      var r=hw.getBoundingClientRect(),out=[r.left+r.width/2,r.top+r.height/2,(hd.offsetWidth||190)/100];
      site.style.transform=tf;site.style.transition=tr;
      return out;
    }
    function fr(now){
      var t=now-d0;
      if(t>=450&&!triggered)trigger();
      if(t<FLY){                                   /* out of the remote, spinning, to the left end of the TV screen */
        var k=t/FLY,e=1-Math.pow(1-k,3);
        putDice(P0[0]+(top[0]-P0[0])*e,P0[1]+(top[1]-P0[1])*e-Math.sin(Math.PI*e)*innerHeight*.12,
                K*(.12+.88*e)*(1+.3*Math.sin(Math.PI*e)),720*e-14*e,720*e-24*e,1);
      }else if(t<FLY+ZIP){                         /* zipper pull: slides left to right, opening the screen */
        if(!zipOn){zipOn=true;intro.classList.add('on')}
        var p=eio((t-FLY)/ZIP),sx=p*ZW,pos=stageMap(TVL+sx,TVT+ZH/2);
        lastRx=-14+Math.sin(t/170)*7;lastRy=-24+Math.sin(t/230)*20;
        setZip(sx);
        putDice(pos[0],pos[1],K,lastRx,lastRy,1);
      }else{                                       /* screen open: the dice travels to its final place on the Home page */
        if(!panelsOut){
          panelsOut=true;setZip(ZW);zl.classList.add('out');zr.classList.add('out');intro.classList.add('zdone');
          stage.classList.add('zooming');stage.style.transform=zoomT();
          var p0=stageMap(TVL+ZW,TVT+ZH/2),tg=heroSpot();
          fl={x:p0[0],y:p0[1],k:K,rx:lastRx,ry:lastRy,tx:tg[0],ty:tg[1],tk:tg[2]};
        }
        var q=Math.min(1,(t-FLY-ZIP)/LAND),e2=1-Math.pow(1-q,3),hr=heroRot();
        putDice(fl.x+(fl.tx-fl.x)*e2,fl.y+(fl.ty-fl.y)*e2-Math.sin(Math.PI*e2)*innerHeight*.1,
                fl.k+(fl.tk-fl.k)*e2,fl.rx+(hr[0]-fl.rx)*e2,fl.ry+(hr[1]-fl.ry)*e2,hw?1:Math.max(0,1-q*1.6));   /* no dice on the Home page: the flying one just fades out */
        if(q>=1){if(hw)hw.style.visibility='';fd.style.opacity=0;return}
      }
      drf=requestAnimationFrame(fr);
    }
    drf=requestAnimationFrame(fr);
  }
  function trigger(){
    if(triggered)return;triggered=true;cancelAnimationFrame(raf);
    intro.classList.add('whip');
    runDice();
  }
  function watch(){
    if(v.currentTime>=2.5&&!spawned)runDice();
    if(v.currentTime>=2.95||v.ended)trigger();
    if(!triggered)raf=requestAnimationFrame(watch);
  }
  function play(){
    var p=v.play();
    if(p&&p.catch)p.catch(function(){start.style.display='grid'});
    raf=requestAnimationFrame(watch);
  }
  v.addEventListener('ended',trigger);
  start.addEventListener('click',function(){start.style.display='none';play()});
  document.getElementById('skip').addEventListener('click',function(){
    T.forEach(clearTimeout);cancelAnimationFrame(raf);cancelAnimationFrame(drf);fd.style.opacity=0;if(hw)hw.style.visibility='';v.pause();triggered=true;reveal();
  });
  document.getElementById('replay').addEventListener('click',function(){
    T.forEach(clearTimeout);T=[];cancelAnimationFrame(drf);spawned=false;fd.style.opacity=0;zl.classList.remove('out');zr.classList.remove('out');setZip(0);triggered=false;opened=false;
    window.scrollTo(0,0);document.body.classList.add('locked');site.classList.remove('show');
    intro.classList.remove('whip','on','zdone','done','zin');v.style.transform='';stage.classList.remove('zooming');stage.style.transform=holdT();
    v.currentTime=0;play();
  });
  /* ---- featured work: 3D video wall (loops, hover zooms the card, click plays it) ---- */
  (function(){
    var st=document.querySelector('#site .stage3d');if(!st)return;
    var ring=st.querySelector('.ring'),cnt=st.querySelector('.cnt'),mq=st.querySelector('.marq-t');
    var vids=homeVids(),N=10,cards=[];
    for(var g=0;g<2;g++){
      var grp=document.createElement('span');
      grp.textContent='\u00B7 Motion Stories \u00B7 Video Editor \u00B7 Since 2022 \u00B7 Motion Stories \u00B7 Video Editor \u00B7 Since 2022 ';
      mq.appendChild(grp);
    }
    for(var i=0;i<N;i++){
      var w=vids[i%vids.length],th=i*360/N,c=document.createElement('div');
      c.className='c3';c.setAttribute('data-t','vid');c.style.setProperty('--th',th+'deg');c._w=w;c._th=th;
      var im=document.createElement('div');im.className='im'+(w.thumb?'':' p'+(i%6));
      if(w.thumb)im.style.backgroundImage='linear-gradient(rgba(10,6,0,.05),rgba(10,6,0,.6)),url("'+w.thumb+'")';
      var pv=document.createElement('video');pv.className='pvv';pv.muted=true;pv.loop=true;pv.setAttribute('playsinline','');pv.preload='none';
      pv.addEventListener('playing',function(){this.classList.add('on')});c._v=pv;c.appendChild(pv);
      var cp=document.createElement('div');cp.className='cp';
      var h=document.createElement('h3');h.textContent=w.title;
      var sp=document.createElement('span');sp.textContent='\u25B6 Watch';
      cp.appendChild(h);cp.appendChild(sp);c.insertBefore(im,pv);c.appendChild(cp);
      (function(card){card.addEventListener('click',function(){openLB(card)})})(c);
      ring.appendChild(c);cards.push(c);
    }
    function wake(c,on){
      var vd=c._v;if(!vd||c._pl===on)return;c._pl=on;
      if(on){
        if(!vd.src)vd.src=vurl((c._w&&c._w.preview)||PREVIEW);
        var pr=vd.play();if(pr&&pr.catch)pr.catch(function(){});
      }else vd.pause();
    }
    var lastF=-1;
    function sync(f){
      var span=document.body.classList.contains('m')?0:1;
      cards.forEach(function(c,i){
        var d=Math.abs(i-f);d=Math.min(d,N-d);
        wake(c,d<=span||c.classList.contains('zm'));
      });
    }
    var ang=0,inside=false,last=performance.now(),reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function zoom(c){
      cards.forEach(function(k){if(k!==c&&k.classList.contains('zm')){k.classList.remove('zm');k.style.setProperty('--ex','0deg')}});
      if(!c)return;
      var a=((c._th+ang)%360+540)%360-180;
      c.style.setProperty('--ex',(-a).toFixed(1)+'deg');c.classList.add('zm');   /* turn the card to face the viewer */
      wake(c,true);
    }
    st.addEventListener('pointerover',function(e){
      if(e.pointerType==='touch')return;
      inside=true;zoom(e.target.closest?e.target.closest('.c3'):null);
    });
    st.addEventListener('pointerleave',function(){inside=false;zoom(null)});
    function frame(now){
      var dt=Math.min(.05,(now-last)/1000);last=now;
      if(st.offsetParent){
        if(!inside&&!reduce)ang-=7*dt;
        ring.style.transform='rotateY('+ang.toFixed(2)+'deg)';
        var f=Math.round(-ang/(360/N))%N;f=((f%N)+N)%N;
        cnt.textContent=z2(f%vids.length+1)+' / '+z2(vids.length);
        if(f!==lastF){lastF=f;sync(f)}
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ---- portfolio cards play a silent preview on hover (works for cards built at any time) ---- */
  (function(){
    var hov=null;
    function enter(c){
      var th=c.querySelector('.th');if(!th)return;
      if(!c._pv){
        var vd=document.createElement('video');vd.className='pvv';vd.muted=true;vd.loop=true;vd.setAttribute('playsinline','');
        vd.preload='metadata';vd.src=vurl((c._w&&c._w.preview)||PREVIEW);
        vd.addEventListener('playing',function(){vd.classList.add('on')});th.appendChild(vd);c._pv=vd;
      }
      var pr=c._pv.play();if(pr&&pr.catch)pr.catch(function(){});
    }
    function leave(c){if(c&&c._pv){c._pv.pause();c._pv.currentTime=0;c._pv.classList.remove('on')}}
    document.getElementById('site').addEventListener('pointerover',function(e){
      if(e.pointerType==='touch')return;
      var c=e.target.closest?e.target.closest('.card[data-t="vid"]'):null;
      if(c===hov)return;
      leave(hov);hov=c;if(c)enter(c);
    });
    document.getElementById('site').addEventListener('pointerleave',function(){leave(hov);hov=null});
  })();

  [].forEach.call(document.querySelectorAll('#site [data-goto="showreel"]'),function(b){
    b.addEventListener('click',function(){var s=document.querySelector('#site .showsec');if(s)s.scrollIntoView({behavior:'smooth',block:'center'})});
  });

  /* ---- Home top picture: videos slide in a loop ---- */
  (function(){
    var hs=document.querySelector('#site .hs');if(!hs)return;
    var slides=[].slice.call(hs.querySelectorAll('.s')),n=slides.length,cur=0,busy=false,hover=false,cnt=document.querySelector('#site .hcnt');
    if(n<2&&n===0)return;
    function vid(s){
      if(!s._v){
        var v=document.createElement('video');v.className='sv';v.muted=true;v.loop=true;v.setAttribute('playsinline','');v.preload='metadata';
        v.src=vurl((s._w&&s._w.preview)||PREVIEW);
        v.addEventListener('playing',function(){v.classList.add('on')});
        s.insertBefore(v,s.querySelector('.cap'));s._v=v;
      }
      return s._v;
    }
    function play(s){var p=vid(s).play();if(p&&p.catch)p.catch(function(){})}
    function show(){
      if(cnt)cnt.textContent=z2(cur+1)+' / '+z2(n);
      slides.forEach(function(s,i){                   /* phone carousel: who is centre / next / previous / parked */
        var r=(i-cur+n)%n;
        s.classList.toggle('c0',r===0);s.classList.toggle('nx',r===1);s.classList.toggle('pv',n>2&&r===n-1);
        s.classList.toggle('fr',r>1&&r<=n/2);s.classList.toggle('fl',n>2&&r>n/2&&r<n-1);
      });
    }
    function go(to,dir){
      if(busy||n<2)return;busy=true;dir=dir||1;
      var from=slides[cur],nx=slides[to];
      nx.classList.add('snap');nx.classList.remove('on','out','outr');
      if(dir<0)nx.classList.add('prv');else nx.classList.remove('prv');
      void nx.offsetWidth;nx.classList.remove('snap');
      play(nx);
      from.classList.remove('on');from.classList.add(dir>0?'out':'outr');
      nx.classList.remove('prv');nx.classList.add('on');cur=to;show();
      setTimeout(function(){
        from.classList.add('snap');from.classList.remove('out','outr');void from.offsetWidth;from.classList.remove('snap');
        if(from._v)from._v.pause();busy=false;
        vid(slides[(cur+1)%n]);                       /* warm up the next one */
      },900);
    }
    play(slides[0]);vid(slides[1%n]);show();
    setInterval(function(){if(!hover&&!document.hidden&&hs.offsetParent)go((cur+1)%n,1)},4200);
    hs.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});
    hs.addEventListener('pointerleave',function(){hover=false});
    var sx=0,down=false;
    hs.addEventListener('pointerdown',function(e){down=true;sx=e.clientX});
    hs.addEventListener('pointerup',function(e){
      if(!down)return;down=false;var dx=e.clientX-sx;
      if(dx<-45)go((cur+1)%n,1);else if(dx>45)go((cur-1+n)%n,-1);
      else if(Math.abs(dx)<10){
        var t=e.target.closest&&e.target.closest('.s');
        if(t&&t.classList.contains('nx'))go((cur+1)%n,1);else if(t&&t.classList.contains('pv'))go((cur-1+n)%n,-1);else openLB(slides[cur]);
      }
    });
    hs.addEventListener('pointercancel',function(){down=false});
  })();

  /* ---- 3D software dice: auto-rotates, click flips to the next program, drag rotates ---- */
  [].forEach.call(document.querySelectorAll('#site .dicewrap'),function(wrap){
    var dice=wrap.querySelector('.dice'),nm=wrap.querySelector('.dname');
    if(!dice)return;
    var NAMES=['Premiere Pro','After Effects','DaVinci Resolve','CapCut','Premiere Pro','After Effects'];
    var TARGET=[[0,0],[0,180],[0,-90],[0,90],[-90,0],[90,0]];   /* rotateX, rotateY that bring each face to the front */
    var NORM=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,-1,0],[0,1,0]];
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var rx=-18,ry=-28,vx=0,vy=0,tw=null,idleAt=0,drag=null,moved=false,shown=-1,last=performance.now();
    function facing(){
      var a=rx*Math.PI/180,b=ry*Math.PI/180,best=0,bz=-9;
      NORM.forEach(function(n,i){
        var z=-n[0]*Math.sin(b)+n[2]*Math.cos(b),z2=n[1]*Math.sin(a)+z*Math.cos(a);
        if(z2>bz){bz=z2;best=i}
      });
      return best;
    }
    function short(d){return ((d+540)%360)-180}
    function flip(){
      var n=(facing()+1)%6;
      tw={t0:performance.now(),d:950,rx0:rx,ry0:ry,rx1:rx+short(TARGET[n][0]-rx),ry1:ry+short(TARGET[n][1]-ry)};
      vx=vy=0;
    }
    function frame(now){
      var dt=Math.min(40,now-last);last=now;
      if(wrap.offsetParent){
        if(tw){
          var k=Math.min(1,(now-tw.t0)/tw.d),e=1-Math.pow(1-k,3);
          rx=tw.rx0+(tw.rx1-tw.rx0)*e;ry=tw.ry0+(tw.ry1-tw.ry0)*e;
          if(k>=1){tw=null;idleAt=now+2600}
        }else if(!drag){
          vx*=.94;vy*=.94;rx+=vx;ry+=vy;
          if(now>idleAt&&!reduce){ry+=.022*dt;rx+=.008*dt}
        }
        dice.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';
        var f=facing();if(f!==shown){shown=f;nm.textContent=NAMES[f]}
      }
      requestAnimationFrame(frame);
    }
    wrap.addEventListener('pointerdown',function(e){
      drag={x:e.clientX,y:e.clientY,mouse:e.pointerType==='mouse'};moved=false;tw=null;vx=vy=0;
      try{wrap.setPointerCapture(e.pointerId)}catch(err){}
    });
    wrap.addEventListener('pointermove',function(e){
      if(!drag)return;
      var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;
      if(Math.abs(dx)+Math.abs(dy)>2)moved=true;
      ry+=dx*.55;vy=dx*.18;
      if(drag.mouse){rx-=dy*.55;vx=-dy*.18}
    });
    function up(){
      if(!drag)return;drag=null;
      if(!moved)flip();else idleAt=performance.now()+2600;
    }
    wrap.addEventListener('pointerup',up);
    wrap.addEventListener('pointercancel',function(){drag=null});
    wrap.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});
    requestAnimationFrame(frame);
  });

  /* ---- liquid water background: animated caustics that ripple around the pointer ---- */
  (function(){
    var cv=document.getElementById('water');if(!cv||!cv.getContext)return;
    var small=innerWidth<700,W=small?150:210,H=small?96:118;cv.width=W;cv.height=H;
    var ctx=cv.getContext('2d'),img=ctx.createImageData(W,H),u32=new Uint32Array(img.data.buffer);
    var mx=.5,my=.5,rp=0,t0=performance.now(),last=0,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,drawnOnce=false;
    addEventListener('pointermove',function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;rp=1},{passive:true});
    function draw(now){
      var t=(now-t0)/1000*.5+23,dark=document.documentElement.getAttribute('data-theme')==='dark',
          R=255,G=dark?206:250,B=dark?136:222,A=dark?.26:.75,
          asp=Math.max(.6,Math.min(2,innerWidth/innerHeight)),TAU=6.28318,GAIN=dark?1.1:1.8,inten=.005;
      rp*=.985;
      for(var y=0;y<H;y++){
        for(var x=0;x<W;x++){
          var fx=x/W,fy=y/H,px=((fx*asp*2*TAU)%TAU)-250,py=((fy*2*TAU)%TAU)-250;
          if(rp>.02){
            var dx=fx-mx,dy=fy-my,d=Math.sqrt(dx*dx+dy*dy)+.001,w=Math.sin(d*40-t*14)*Math.exp(-d*6)*rp*.9;
            px+=dx/d*w;py+=dy/d*w;
          }
          var ix=px,iy=py,c=1;
          for(var n=0;n<5;n++){
            var t2=t*(1-3.5/(n+1)),nx=px+Math.cos(t2-ix)+Math.sin(t2+iy),ny=py+Math.sin(t2-iy)+Math.cos(t2+ix);
            ix=nx;iy=ny;
            var aa=px*inten/Math.sin(ix+t2),bb=py*inten/Math.cos(iy+t2);
            c+=1/Math.sqrt(aa*aa+bb*bb);
          }
          c/=5;c=1.17-Math.pow(c,1.4);
          var v=Math.pow(Math.abs(c),8)*GAIN;if(v>1)v=1;
          u32[y*W+x]=(((v*A*255)|0)<<24)|(B<<16)|(G<<8)|R;
        }
      }
      ctx.putImageData(img,0,0);
    }
    function loop(now){
      requestAnimationFrame(loop);
      if(document.hidden||!intro.classList.contains('done'))return;   /* start after the intro, pause when hidden */
      if(still){if(!drawnOnce){drawnOnce=true;draw(now)}return}
      if(now-last<34)return;last=now;draw(now);
    }
    requestAnimationFrame(loop);
  })();

  /* ---- light / dark mode ---- */
  var root=document.documentElement,tgb=document.getElementById('tg');
  function setTheme(m,save){
    root.setAttribute('data-theme',m);
    tgb.setAttribute('aria-checked',m==='dark'?'true':'false');
    tgb.title=m==='dark'?'Switch to light mode':'Switch to dark mode';
    if(save){try{localStorage.setItem('theme',m)}catch(e){}}
  }
  var savedT=null;try{savedT=localStorage.getItem('theme')}catch(e){}
  setTheme(savedT||((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'),false);
  tgb.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark',true)});

  /* ---- slide-out menu (tablet and phone) ---- */
  document.getElementById('mav').src=document.querySelector('#site .av2').src;
  var burger=document.getElementById('burger'),mnav=document.getElementById('mnav');
  function openM(){document.body.classList.add('mopen');mnav.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true')}
  function closeM(){document.body.classList.remove('mopen');mnav.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',openM);
  document.getElementById('mx').addEventListener('click',closeM);
  document.getElementById('mscrim').addEventListener('click',closeM);
  [].forEach.call(mnav.querySelectorAll('a'),function(a){a.addEventListener('click',closeM)});
  document.getElementById('mtheme').addEventListener('click',function(){document.getElementById('tg').click();
    document.getElementById('mthemet').textContent=document.documentElement.getAttribute('data-theme')==='dark'?'Light mode':'Dark mode'});
  
  addEventListener('resize',function(){if(innerWidth>900)closeM()});

  /* ---- pages (one per nav tab) ---- */
  var PG=['home','work','experience','contact'];
  var pages=[].slice.call(document.querySelectorAll('#site .page'));
  var navA=[].slice.call(document.querySelectorAll('#site nav a'));
  function route(){
    var h=(location.hash||'#home').slice(1);if(PG.indexOf(h)<0)h='home';
    pages.forEach(function(p){p.classList.toggle('on',p.getAttribute('data-page')===h)});
    navA.forEach(function(a){a.classList.toggle('cur',a.getAttribute('href')==='#'+h)});
    [].forEach.call(document.querySelectorAll('#mnav a.mi[href]'),function(a){a.classList.toggle('cur',a.getAttribute('href')==='#'+h)});
    window.scrollTo(0,0);
  }
  addEventListener('hashchange',route);route();

  /* ---- render portfolio cards from WORKS ---- */
  var wg=document.getElementById('wg');
  WORKS.forEach(function(w,i){
    var c=document.createElement('div');c.className='card';c.setAttribute('data-t',w.type);c._w=w;
    var th=document.createElement('div');
    if(w.type==='vid'){
      th.className='th vid'+(w.thumb?'':' v'+(i%6));
      if(w.thumb){th.style.backgroundImage='linear-gradient(rgba(20,12,0,.15),rgba(20,12,0,.4)),url("'+w.thumb+'")';th.style.backgroundSize='cover';th.style.backgroundPosition='center'}
    }else{
      var pic=w.thumb||w.img;
      th.className='th gfx'+(pic?'':' g'+(i%4));
      if(pic){th.style.backgroundImage='url("'+pic+'")';th.style.backgroundSize='cover';th.style.backgroundPosition='center'}
      else th.innerHTML='<span>'+(w.label||'')+'</span>';
    }
    var tx=document.createElement('div');tx.className='t'+(w.time?'':' nt');
    if(w.time){                                   /* left: how long it took */
      var ct=document.createElement('div');ct.className='ctime';
      var k=document.createElement('span');k.textContent='Time taken';var tb=document.createElement('b');tb.textContent=w.time;
      ct.appendChild(k);ct.appendChild(tb);tx.appendChild(ct);
    }
    var ab=document.createElement('div');ab.className='cabout';   /* right: about the project */
    var h=document.createElement('h3');h.textContent=w.title;
    var pp=document.createElement('p');pp.textContent=w.desc;
    ab.appendChild(h);ab.appendChild(pp);tx.appendChild(ab);c.appendChild(th);c.appendChild(tx);wg.appendChild(c);
  });

  /* ---- portfolio: filter + videos open inside the site ---- */
  [].forEach.call(document.querySelectorAll('#site .chip'),function(c){
    c.addEventListener('click',function(){
      [].forEach.call(document.querySelectorAll('#site .chip'),function(x){x.classList.toggle('on',x===c)});
      var f=c.getAttribute('data-flt');
      [].forEach.call(document.querySelectorAll('#site .card[data-t]'),function(k){
        k.style.display=(f==='all'||k.getAttribute('data-t')===f)?'':'none';
      });
    });
  });
  var lb=document.getElementById('lb'),lbb=document.getElementById('lbb');
  /* project notes beside the video: dropdown (accordion) rows that slide open */
  function notesPanel(w){
    var N=(w&&w.notes)||{},rows=[
      ['Overview',N.overview||w.desc||''],
      ['Time taken',N.time||w.time||''],
      ['My role',N.role||'Add your role on this project in js/config.js'],
      ['Tools',N.tools||'Add the tools you used in js/config.js'],
      ['Result',N.result||'Add the result or client feedback in js/config.js']
    ].filter(function(r){return r[1]});
    var box=document.createElement('aside');box.className='lbn';box.setAttribute('aria-label','Project notes');
    var hd=document.createElement('div');hd.className='nhd';
    var t=document.createElement('h4');t.textContent='Project notes';hd.appendChild(t);
    var vi=WORKS.filter(function(x){return x.type==='vid'}).indexOf(w);if(vi>=0){var rn=document.createElement('span');rn.className='rno';rn.textContent='No. '+(vi<9?'0':'')+(vi+1);hd.appendChild(rn)}
    var meta=[N.client,N.year].filter(Boolean);
    if(meta.length){var mt=document.createElement('small');mt.textContent=meta.join(' \u00B7 ');hd.appendChild(mt)}
    box.appendChild(hd);
    rows.forEach(function(r,i){
      var d=document.createElement('div');d.className='nd'+(i===0?' open':'');d.style.setProperty('--i',i);
      var b=document.createElement('button');b.type='button';b.className='nh';b.setAttribute('aria-expanded',i===0?'true':'false');
      var sp=document.createElement('span');sp.textContent=r[0];var ch=document.createElement('i');ch.className='chev';ch.setAttribute('aria-hidden','true');
      b.appendChild(sp);b.appendChild(ch);
      var nb=document.createElement('div');nb.className='nb';var ni=document.createElement('div');ni.className='nbi';
      var p=document.createElement('p');p.textContent=r[1];ni.appendChild(p);nb.appendChild(ni);
      b.addEventListener('click',function(){
        var open=!d.classList.contains('open');
        [].forEach.call(box.querySelectorAll('.nd'),function(x){x.classList.remove('open');x.querySelector('.nh').setAttribute('aria-expanded','false')});
        if(open){d.classList.add('open');b.setAttribute('aria-expanded','true')}
      });
      d.appendChild(b);d.appendChild(nb);box.appendChild(d);
    });
    var bar=document.createElement('div');bar.className='nbar';bar.setAttribute('aria-hidden','true');box.appendChild(bar);
    return box;
  }
  function openLB(card){
    lbb.innerHTML='';lbb.className='lbb';
    var th=card.querySelector('.th');
    if(card.getAttribute('data-t')==='vid'){
      var pv=document.createElement('video');
      pv.controls=true;pv.autoplay=true;pv.loop=true;pv.setAttribute('playsinline','');pv.src=vurl(card._w&&card._w.video)||v.src;if(card._w&&card._w.thumb)pv.poster=card._w.thumb;
      pv.preload='auto';
      pv.addEventListener('error',function(){var em=document.createElement('p');em.textContent='This video could not be played in your browser. Please try another browser.';lbv.appendChild(em)});
      var lbv=document.createElement('div');lbv.className='lbv';lbv.appendChild(pv);
      var cap=document.createElement('p');cap.textContent=card.querySelector('h3').textContent;lbv.appendChild(cap);
      lbb.classList.add('wide');lbb.appendChild(lbv);lbb.appendChild(notesPanel(card._w||{}));
      lb.classList.add('on');var pr=pv.play();if(pr&&pr.catch)pr.catch(function(){});
      return;
    }
    if(card._w&&card._w.img){var im=document.createElement('img');im.src=card._w.img;im.className='gimg';lbb.appendChild(im)}
    else{var g=document.createElement('div');g.className='gbig '+th.className.replace('th gfx','');
    g.innerHTML=th.innerHTML;lbb.appendChild(g)}
    var cap2=document.createElement('p');cap2.textContent=card.querySelector('h3').textContent;lbb.appendChild(cap2);
    lb.classList.add('on');
  }
  function closeLB(){var pv=lbb.querySelector('video');if(pv)pv.pause();lb.classList.remove('on');lbb.innerHTML='';lbb.className='lbb'}
  document.getElementById('site').addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('.card[data-t]');if(c)openLB(c);
  });
  document.getElementById('lbx').addEventListener('click',closeLB);
  lb.addEventListener('click',function(e){if(e.target===lb)closeLB()});
  addEventListener('keydown',function(e){if(e.key==='Escape'){closeLB();closeM();chat.classList.remove('open')}});

  document.getElementById('legal').addEventListener('click',function(){
    lbb.innerHTML='';lbb.className='lbb';
    var d=document.createElement('div');d.className='legal';
    d.innerHTML='<h3>Privacy &amp; Legal</h3><p>This website does not collect or store your personal information. It only remembers your light or dark mode choice in your own browser.</p><p>If you use the chat assistant, your messages are processed by an AI to answer your questions, so please do not share sensitive information there. To request a quote, contact '+CFG.name+' directly by phone, Telegram or email.</p><p>All work shown belongs to its respective owners and clients. &copy; 2026 '+CFG.name+'.</p>';
    lbb.appendChild(d);lb.classList.add('on');
  });

  /* ---- client chatbot ---- */
  var chat=document.getElementById('chat'),cm=document.getElementById('cm'),ci=document.getElementById('ci'),
      cmail=document.getElementById('cmail'),hist=[],busy=false,sampleP=null,lead={step:0,done:false};
  function add(who,text){var b=document.createElement('div');b.className='msg '+who;b.textContent=text;cm.appendChild(b);cm.scrollTop=cm.scrollHeight;return b}
  function mailLink(){
    var body=hist.map(function(h){return h.r+': '+h.t}).join('\n\n');
    cmail.href='mailto:'+CFG.email+'?subject='+encodeURIComponent('Project enquiry from your website')+'&body='+encodeURIComponent(body);
  }
  function openChat(){
    chat.classList.add('open');
    if(!cm.children.length)add('bot','Hi! I\u2019m '+CFG.name+'\u2019s assistant. Ask me about video editing, or tell me about your project and I\u2019ll help you get a quote.');
    mailLink();ci.focus();
  }
  document.getElementById('cfab').addEventListener('click',openChat);
  document.getElementById('cx').addEventListener('click',function(){chat.classList.remove('open')});
  [].forEach.call(document.querySelectorAll('#site [data-chat]'),function(b){b.addEventListener('click',openChat)});

  var FN=CFG.name.split(' ')[0];
  function fmt(n){return n.toLocaleString('en-US')}
  function priceFor(s){for(var i=0;i<PRICES.length;i++)if(PRICES[i].re.test(s))return PRICES[i];return null}
  function est(pr){
    return 'For '+pr.label.toLowerCase()+', starting estimates are about '+fmt(pr.min)+' to '+fmt(pr.max)+' ETB, usually ready in '+pr.days+'. Longer or more complex projects cost more, and rush deadlines under 48 hours add about 30 to 50%. '+FN+' confirms the final price after seeing your project.';
  }
  function priceList(){
    return 'Starting estimates in Ethiopian Birr (ETB):\n'+PRICES.map(function(x){return '\u2022 '+x.label+': '+fmt(x.min)+' to '+fmt(x.max)}).join('\n')+'\nFinal price depends on length, style and deadline, and '+FN+' confirms it after seeing your project. Want a quote?';
  }
  function faq(s){
    if(/pay|deposit|telebirr|cbe|bank|birr/.test(s))return 'Payment is by Telebirr or bank transfer (for example CBE) in Ethiopian Birr: a 50% deposit to start and the rest on delivery.';
    if(/revis|change|fix/.test(s))return '2 rounds of revisions are included in every project.';
    if(/telegram|whatsapp/.test(s))return 'Telegram is the fastest way to reach '+FN+': '+CFG.tg+' (t.me/'+CFG.tg.slice(1)+').';
    if(/send|deliver|drive|files|footage|format/.test(s))return 'Send raw footage, logos and references through Telegram or Google Drive. Finished work is delivered the same way: videos in MP4 up to 1080p, designs as PNG, JPG or PDF.';
    if(/phone|call|contact|email|reach|number|hours|available/.test(s))return 'You can call '+CFG.phone+', message '+CFG.tg+' on Telegram or email '+CFG.email+'. '+FN+' usually works Monday to Saturday (Ethiopian time) and replies fastest on Telegram.';
    if(/how long|time|deadline|turnaround|fast|when|rush|urgent/.test(s))return 'Typical turnaround: reels 1 to 3 days, interviews 3 to 5 days, YouTube videos and ads 3 to 7 days. Rush jobs are possible for about 30 to 50% extra. '+FN+' confirms the timing for your project.';
    if(/amharic|language|english/.test(s))return FN+' works in Amharic and English. For Amharic, message him on Telegram: '+CFG.tg+'.';
    return null;
  }
  var P1='Tell me about the project: the type of video, its length or quantity, and your deadline.',
      P2='What\u2019s your name?',
      P3='What\u2019s the best phone number, Telegram username or email to reach you?';
  function fallback(q){
    var l=lead,s=q.toLowerCase(),pr=priceFor(s),specific=pr&&pr.k!=='youtube'||/youtube/.test(s);
    /* asking for a quote (or a price list) at any moment */
    if(/\bprices?\b|pricing|price list|rates/.test(s)&&!pr)return priceList();
    if(/quot|price|cost|how much|budget|hire|estimate/.test(s)){
      l.info=q;
      if(pr&&specific){l.step=2;return est(pr)+' Want me to pass your request to '+FN+'? '+P2}
      l.step=1;return 'Happy to help with a quote! '+P1;
    }
    /* steps of the quote flow */
    if(l.step===1){
      var fa=faq(s);if(fa&&!pr)return fa+' '+P1;
      l.info=q;l.step=2;
      return (pr?est(pr)+' ':'')+'To pass your request to '+FN+', '+P2.charAt(0).toLowerCase()+P2.slice(1);
    }
    if(l.step===2){
      if(/\?/.test(q)||q.length>40){return (faq(s)||'No problem.')+' '+P2}
      l.name=q;l.step=3;return 'Nice to meet you, '+q+'! '+P3;
    }
    if(l.step===3){
      if(!(/\d{7,}/.test(q.replace(/[\s-]/g,''))||/@/.test(q)))return (/\?/.test(q)&&faq(s)?faq(s)+' ':'')+'Please send a phone number, Telegram username or email so '+FN+' can reply. '+P3;
      l.contact=q;l.step=0;l.done=true;
      return 'Thanks '+l.name+'! I\u2019ve noted your request: '+l.info+'. Tap the \u2709 button at the top to email it to '+FN+', or message him on Telegram '+CFG.tg+' or call '+CFG.phone+'. He\u2019ll confirm the final price and timing personally.';
    }
    var f=faq(s);if(f)return f;
    if(pr&&/video|edit|youtube|reel|short|ad\b|promo|motion|premiere|after effects|interview|podcast/.test(s))return 'I edit YouTube videos, reels and shorts, interviews and podcasts, ads and brand promos, plus motion graphics, using Premiere Pro, After Effects, DaVinci Resolve and CapCut. '+est(pr);
    if(/what do you|services|offer|do you do|who/.test(s))return FN+' is a video editor working since 2022: video editing and motion graphics for YouTube, reels, ads and brand promos. Ask me for prices, or say \u201cGet a quote\u201d.';
    if(/^(hi|hello|hey|salam|selam|good)/.test(s))return 'Hello! How can I help you today? I can tell you about my services and prices in Birr, or help you get a quote.';
    return 'I can help with services, prices in Birr, timing and quotes. For anything else, call '+CFG.phone+' or message '+CFG.tg+' on Telegram.';
  }
  async function ai(S,bubble){
    var sys='You are the website assistant for '+CFG.name+', a freelance video editor working since 2022. Services: video editing (YouTube videos, reels and shorts, ads, brand promos) and motion graphics. Tools: Premiere Pro, After Effects, DaVinci Resolve, CapCut. Contact: phone '+CFG.phone+', email '+CFG.email+', Telegram '+CFG.tg+' (fastest way to reach him). FACTS: based in Ethiopia, works in Amharic and English, Ethiopian time (EAT, UTC+3), usually Monday to Saturday. Starting price estimates in Ethiopian Birr (ETB) and typical turnaround: '+PRICES.map(function(x){return x.label+' '+x.min+' to '+x.max+' ETB, '+x.days}).join('; ')+'. Longer or more complex projects cost more than these ranges, and rush deadlines under 48 hours add about 30 to 50 percent. He confirms the final price and timing after reviewing the project. 2 rounds of revisions are included. Clients send raw footage, logos and references by Telegram or Google Drive, and finished work is delivered the same way: videos in MP4 up to 1080p, designs as PNG, JPG or PDF. Payment: 50 percent deposit to start and the rest on delivery, by Telebirr or bank transfer. You talk to potential clients. Be warm and concise (max 80 words), plain text, no markdown. Only quote prices from the list above, always as starting estimates in ETB, and never invent other prices or availability: say that '+CFG.name+' confirms the final price and timing personally. When a client asks about a quote, give the matching estimate first, then ask for their name and phone, Telegram or email. To prepare a quote, politely collect the client\u2019s name, phone or email, project type, length or quantity and deadline, then summarise and tell them to tap the envelope button at the top of the chat to email the request or to call. Only discuss topics related to these services and politely redirect anything else. Reply in the client\u2019s language.';
    var convo=hist.map(function(h){return h.r+': '+h.t}).join('\n');
    var res=await S(sys+'\n\nConversation so far:\n'+convo+'\nAssistant:',{cache:false,modelTier:'quick',onText:function(o){bubble.classList.remove('typing');bubble.textContent=o.text}});
    return ((res&&res.text)||'').trim()||null;
  }
  async function send(text){
    text=(text||'').trim();if(!text||busy)return;
    busy=true;ci.value='';add('me',text);hist.push({r:'Client',t:text});
    var b=add('bot','\u2026');b.classList.add('typing');
    var out=null;
    try{
      if(window.claude&&window.claude.use){
        if(sampleP===null)sampleP=window.claude.use('sample');
        var S=await sampleP;
        if(S)out=await ai(S,b);
      }
    }catch(err){
      if(err&&err.code==='rate_limited')out='I\u2019m getting a lot of messages right now. Please try again in a moment, or call '+CFG.phone+'.';
      else if(err&&err.code==='not_granted')sampleP=Promise.resolve(null);
    }
    if(out==null)out=fallback(text);
    b.classList.remove('typing');b.textContent=out;hist.push({r:'Assistant',t:out});
    cm.scrollTop=cm.scrollHeight;mailLink();busy=false;
  }
  document.getElementById('cs').addEventListener('click',function(){send(ci.value)});
  ci.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send(ci.value)}});
  [].forEach.call(document.querySelectorAll('.cq button'),function(b){b.addEventListener('click',function(){send(b.textContent)})});

  play();
})();

/* hover style: the red fill grows from where the pointer enters and wipes out where it leaves */
(function(){
  var SEL='nav div a,.burger,.ft .fl a,.ft .fg a,.ft .so,.btn,.rbtn,.hlink,.chip,#cfab,.cin button,.cq button,#lbx,.ibtn,#start span,.crow a,.mi,.mx,.nh';
  function pick(t){return t&&t.closest?t.closest(SEL):null}
  function origin(e,a){
    var b=a.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,
        dx=Math.max(x,b.width-x),dy=Math.max(y,b.height-y);
    a.style.setProperty('--fx',x+'px');
    a.style.setProperty('--fy',y+'px');
    a.style.setProperty('--fR',(Math.sqrt(dx*dx+dy*dy)+2)+'px');
  }
  ['pointerover','pointerout'].forEach(function(n){
    document.addEventListener(n,function(e){var a=pick(e.target);if(a&&!a.contains(e.relatedTarget))origin(e,a)},true);
  });
  document.addEventListener('pointerdown',function(e){var a=pick(e.target);if(a)origin(e,a)},true);
})();


/* experience page: "about me" notes + a timeline that extends itself every year */
(function(){
  var ab=document.getElementById('about');
  if(ab&&typeof ABOUT!=='undefined'){
    var av=document.querySelector('#site .av2');
    var pic=document.createElement('img');pic.className='abp';pic.alt='';if(av)pic.src=av.src;
    var tx=document.createElement('div');tx.className='abt';
    var h=document.createElement('h3');h.textContent=ABOUT.title||'About me';
    var p=document.createElement('p');p.className='abi';p.textContent=ABOUT.intro||'';
    tx.appendChild(h);tx.appendChild(p);
    var gr=document.createElement('div');gr.className='abg';
    (ABOUT.notes||[]).forEach(function(n,i){
      var c=document.createElement('div');c.className='abn';c.style.setProperty('--i',i);
      var t=document.createElement('b');t.textContent=n.t;var q=document.createElement('span');q.textContent=n.p;
      c.appendChild(t);c.appendChild(q);gr.appendChild(c);
    });
    ab.appendChild(pic);ab.appendChild(tx);ab.appendChild(gr);
  }
  var tl=document.getElementById('tl');
  if(tl&&typeof TIMELINE!=='undefined'){
    var y0=TIMELINE.start||2022,y1=Math.max(new Date().getFullYear(),y0),items=[];
    for(var y=y0;y<=y1;y++)items.push({label:String(y),ev:(TIMELINE.years||{})[y]});
    items.push({label:'Today',ev:TIMELINE.today});
    tl.style.setProperty('--n',items.length);
    items.forEach(function(it){
      var d=document.createElement('div');d.className='y';d.appendChild(document.createTextNode(it.label));
      if(it.ev){var e=document.createElement('div');e.className='ev';
        var s=document.createElement('strong');s.textContent=it.ev.t||'';var em=document.createElement('em');em.textContent=it.ev.e||'';
        e.appendChild(s);e.appendChild(em);d.appendChild(e)}
      tl.appendChild(d);
    });
  }
})();


/* contact page: map of Addis Ababa with a pin + live local time.
   Live OpenStreetMap is tried first; if the page or host blocks embedded maps, a drawn map of the city
   (landmarks placed by their real coordinates) is shown instead, so there is never a blocked box. */
(function(){
  var f=document.getElementById('cmf'),o=document.getElementById('cmo');
  if(!f||typeof MAP==='undefined')return;
  var la=MAP.lat,lo=MAP.lon,dx=0.045,dy=0.03,dead=false;
  if(o)o.href='https://www.google.com/maps/search/?api=1&query='+la+','+lo;
  /* ---- drawn map (always underneath) ---- */
  var W=600,H=360,HL=0.09,HA=0.054;
  var LM=[['Piazza',9.0366,38.7519],['Mercato',9.0333,38.7381],['Megenagna',9.0206,38.8003],['Bole',8.9955,38.7886],['Bole Airport',8.9779,38.7993]];
  function px(lon){return (lon-(lo-HL))/(2*HL)*W}
  function py(lat){return ((la+HA)-lat)/(2*HA)*H}
  function km(a1,o1,a2,o2){var r=Math.PI/180,x=(o2-o1)*r*Math.cos((a1+a2)/2*r),y=(a2-a1)*r;return Math.sqrt(x*x+y*y)*6371}
  var s='<svg class="cmsvg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of '+(MAP.label||'Addis Ababa')+'">';
  s+='<rect class="mp-land" width="'+W+'" height="'+H+'"/>';
  for(var g=1;g<6;g++)s+='<line class="mp-grid" x1="'+(W/6*g)+'" y1="0" x2="'+(W/6*g)+'" y2="'+H+'"/>';
  for(g=1;g<4;g++)s+='<line class="mp-grid" x1="0" y1="'+(H/4*g)+'" x2="'+W+'" y2="'+(H/4*g)+'"/>';
  s+='<path class="mp-hill" d="M0 34 C90 8 170 62 260 30 S440 -6 600 40 V0 H0Z"/><path class="mp-hill2" d="M0 70 C110 40 190 96 290 62 S470 22 600 74 V0 H0Z"/>';
  LM.forEach(function(p){
    var x=px(p[2]),y=py(p[1]);if(x<110||x>W-110||y<34||y>H-22)return;
    var d=km(la,lo,p[1],p[2]);if(d<0.8)return;
    var r=x>W*0.55;
    s+='<line class="mp-link" x1="'+W/2+'" y1="'+H/2+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'"/>';
    s+='<circle class="mp-dot" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="5"/>';
    s+='<text class="mp-t" x="'+x.toFixed(1)+'" y="'+(y-11).toFixed(1)+'" text-anchor="middle">'+p[0]+' \u00B7 '+d.toFixed(1)+' km</text>';
  });
  s+='<g transform="translate('+W/2+' '+H/2+')"><path class="mp-pin" d="M0 0 C-5 -12 -17 -22 -17 -35 A17 17 0 1 1 17 -35 C17 -22 5 -12 0 0Z"/><circle r="6.5" cy="-35" fill="#fff"/></g>';
  s+='</svg><span class="cmcap">'+(MAP.label||'Addis Ababa')+' \u00B7 illustrated map</span>';
  f.insertAdjacentHTML('afterbegin',s);
  /* ---- live map on top, removed if the page blocks it ---- */
  var ifr=document.createElement('iframe');
  ifr.title='Map: '+(MAP.label||'Addis Ababa');ifr.loading='lazy';ifr.referrerPolicy='no-referrer';
  ifr.src='https://www.openstreetmap.org/export/embed.html?bbox='+[lo-dx,la-dy,lo+dx,la+dy].map(function(n){return n.toFixed(5)}).join('%2C')+'&layer=mapnik&marker='+la+'%2C'+lo;
  ifr.addEventListener('load',function(){if(!dead){f.classList.add('ok')}});
  document.addEventListener('securitypolicyviolation',function(e){
    if(/openstreetmap/.test(e.blockedURI||'')||e.effectiveDirective==='frame-src'||e.violatedDirective==='frame-src'){dead=true;f.classList.remove('ok');if(ifr.parentNode)ifr.parentNode.removeChild(ifr)}
  });
  f.appendChild(ifr);
  var t=document.getElementById('cmt');
  function tick(){try{t.textContent='Local time \u00B7 '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Addis_Ababa'}).format(new Date());t.hidden=false}catch(e){}}
  if(t){tick();setInterval(tick,30000)}
})();


/* phone bottom tab bar: highlight the current page; round theme button in the header */
(function(){
  var tb=document.getElementById('tabbar');if(!tb)return;
  var L=[].slice.call(tb.querySelectorAll('a'));
  function sync(){
    var h=(location.hash||'#home').replace('#','');
    if(!L.some(function(a){return a.getAttribute('href')==='#'+h}))h='home';
    L.forEach(function(a){a.classList.toggle('cur',a.getAttribute('href')==='#'+h)});
  }
  addEventListener('hashchange',sync);sync();
  var m=document.getElementById('tgm');
  if(m)m.addEventListener('click',function(){var t=document.getElementById('tg');if(t)t.click()});
})();


/* home page extras: moving ribbon, counted numbers, process steps, call-to-action, scroll bar, light spot */
(function(){
  if(typeof HOME==='undefined')return;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  /* ribbon: ALL client logos in ONE line, a non-stop smooth ticker (or the text ribbon if no logos are listed) */
  var rb=document.getElementById('ribbon');
  if(rb&&HOME.clients&&HOME.clients.length){
    var CL=HOME.clients;
    rb.classList.add('clients');rb.removeAttribute('aria-hidden');rb.setAttribute('role','region');rb.setAttribute('aria-label',HOME.clientsLabel||'Clients');
    rb.appendChild(el('div','cl-label',HOME.clientsLabel||'Clients'));
    var bd=el('div','cl-band'),vw=el('div','cl-view'),rail=el('div','cl-rail');
    function mkGroup(hidden){
      var g=el('div','cl-grp');if(hidden)g.setAttribute('aria-hidden','true');
      CL.forEach(function(c){
        var it=el('div','cl-item '+(c.tone==='light'?'lt':'co'));
        var im=new Image();im.src=c.img;im.alt=hidden?'':(c.name||'Client');im.width=c.w;im.height=c.h;im.decoding='async';im.draggable=false;
        it.appendChild(im);if(!hidden&&c.name&&c.name!=='Client')it.title=c.name;g.appendChild(it);
      });
      return g;
    }
    function arrow(dir){
      var b=el('button','cl-arrow '+(dir<0?'prev':'next'));b.type='button';b.setAttribute('aria-label',dir<0?'Move logos back':'Move logos forward');
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="'+(dir<0?'15 5 8 12 15 19':'9 5 16 12 9 19')+'"/></svg>';
      b.addEventListener('click',function(){kick+= -dir*gw/CL.length*2});          /* nudge by two logos, smoothly */
      return b;
    }
    var x=0,gw=1,kick=0,speed=0,target=0,paused=false,dragging=false,seen=true,last=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    vw.appendChild(rail);bd.appendChild(arrow(-1));bd.appendChild(vw);bd.appendChild(arrow(1));rb.appendChild(bd);
    function build(){
      rail.innerHTML='';rail.appendChild(mkGroup(false));
      gw=rail.firstChild.getBoundingClientRect().width||1;
      var need=Math.ceil(vw.getBoundingClientRect().width/gw)+1;
      for(var k=0;k<need;k++)rail.appendChild(mkGroup(true));
      x=((x%gw)-gw)%gw;
    }
    function frame(t){
      var dt=Math.min(0.1,(t-last)/1000||0);last=t;
      if(seen&&!document.hidden&&!still){
        target=(paused||dragging)?0:(innerWidth<700?42:64);               /* px per second */
        speed+=(target-speed)*Math.min(1,dt*6);                          /* ease to a stop and back to speed */
        var step=speed*dt,ks=kick*Math.min(1,dt*7);kick-=ks;               /* arrow nudge eases out */
        x-=step+ -ks;
        if(x<=-gw)x+=gw;if(x>0)x-=gw;
        rail.style.transform='translate3d('+x.toFixed(2)+'px,0,0)';
      }
      requestAnimationFrame(frame);
    }
    /* hover / focus pause, drag to scrub */
    rb.addEventListener('mouseenter',function(){paused=true});rb.addEventListener('mouseleave',function(){paused=false});
    rb.addEventListener('focusin',function(){paused=true});rb.addEventListener('focusout',function(){paused=false});
    var dx0=0;
    vw.addEventListener('pointerdown',function(e){dragging=true;dx0=e.clientX;try{vw.setPointerCapture(e.pointerId)}catch(_){}});
    vw.addEventListener('pointermove',function(e){if(!dragging)return;x+=e.clientX-dx0;dx0=e.clientX;if(x<=-gw)x+=gw;if(x>0)x-=gw;rail.style.transform='translate3d('+x.toFixed(2)+'px,0,0)'});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){vw.addEventListener(n,function(){dragging=false})});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(rb);
    build();addEventListener('load',build);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(build,200)});
    if(still){bd.classList.add('still');vw.style.overflowX='auto'}
    requestAnimationFrame(function(t){last=t;frame(t)});
  }else if(rb&&HOME.ribbon&&HOME.ribbon.length){
    var band=el('div','rband'),tr=el('div','rtrack');
    for(var k=0;k<2;k++){var g=el('div','rgrp');HOME.ribbon.forEach(function(t){g.appendChild(el('span',null,t));g.appendChild(el('i'))});tr.appendChild(g)}
    band.appendChild(tr);rb.appendChild(band);
  }
  /* numbers */
  var st=document.getElementById('stats');
  if(st){
    var titles={};(typeof WORKS!=='undefined'?WORKS:[]).forEach(function(w){if(w.type==='vid')titles[(w.title||'').trim()]=1});
    var yrs=Math.max(1,new Date().getFullYear()-(HOME.since||2022));
    [[yrs,'+','Years editing',''],[(HOME.projects&&HOME.projects.n)||Object.keys(titles).length,(HOME.projects&&HOME.projects.suffix)||'',(HOME.projects&&HOME.projects.label)||'Projects done',''],[(HOME.tools||[]).length,'','Editing tools',(HOME.tools||[]).join(' \u00B7 ')]].forEach(function(r,i){
      var c=el('div','stat rv');c.style.setProperty('--d',(i*0.1)+'s');
      var b=el('b',null,'0');b.setAttribute('data-n',r[0]);b.setAttribute('data-s',r[1]);
      c.appendChild(b);c.appendChild(el('span',null,r[2]));if(r[3])c.appendChild(el('small',null,r[3]));st.appendChild(c);
    });
  }
  /* process steps */
  var sp=document.getElementById('steps');
  if(sp)(HOME.steps||[]).forEach(function(x,i){
    var d=el('div','svc rv');d.style.setProperty('--d',(i*0.1)+'s');
    d.appendChild(el('b',null,'0'+(i+1)));d.appendChild(el('h3',null,x.t));d.appendChild(el('p',null,x.p));sp.appendChild(d);
  });
  /* call to action */
  var ct=document.getElementById('cta');
  if(ct&&HOME.cta){
    ct.classList.add('rv');
    var tx=el('div');tx.appendChild(el('h3',null,HOME.cta.t));tx.appendChild(el('p',null,HOME.cta.p));
    var bt=el('div','cbtn');var a=el('a','btn','Contact me');a.href='#contact';
    var c2=el('button','btn o','Chat with me');c2.type='button';
    c2.addEventListener('click',function(){var f=document.getElementById('cfab');if(f)f.click()});
    bt.appendChild(a);bt.appendChild(c2);ct.appendChild(tx);ct.appendChild(bt);
  }
  /* reveal on scroll + counters (elements already on screen just show) */
  var items=[].slice.call(document.querySelectorAll('.rv'));
  function count(b){
    var n=+b.getAttribute('data-n'),s=b.getAttribute('data-s')||'';
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){b.textContent=n+s;return}
    var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-p,3);b.textContent=Math.round(n*e)+(p>=1?s:'');if(p<1)requestAnimationFrame(f)})(t0);
  }
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){
    es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.remove('pre');io.unobserve(e.target);
      var b=e.target.querySelector&&e.target.querySelector('b[data-n]');if(b)count(b)})
  },{threshold:.15}):null;
  items.forEach(function(e){
    if(!io){var b=e.querySelector('b[data-n]');if(b)b.textContent=b.getAttribute('data-n')+(b.getAttribute('data-s')||'');return}
    e.classList.add('pre');io.observe(e);
  });
  /* scroll progress bar */
  var pg=document.createElement('div');pg.id='prog';document.body.appendChild(pg);
  var tk=false;function up(){tk=false;var d=document.documentElement,m=d.scrollHeight-innerHeight;pg.style.setProperty('--p',m>0?Math.min(1,scrollY/m):0)}
  addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});addEventListener('resize',up);up();
  /* soft light that follows the mouse (desktop, home page only) */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    var sl=document.createElement('div');sl.id='spot';document.body.appendChild(sl);
    function home(){var h=(location.hash||'#home').replace('#','');return h===''||h==='home'}
    addEventListener('pointermove',function(e){sl.style.setProperty('--mx',e.clientX+'px');sl.style.setProperty('--my',e.clientY+'px');sl.style.opacity=home()?1:0},{passive:true});
    document.addEventListener('mouseleave',function(){sl.style.opacity=0});
  }
})();


/* work page: cards glide in one after another as they scroll into view */
(function(){
  var cards=[].slice.call(document.querySelectorAll('#wg .card'));
  if(!cards.length||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;e.target.classList.remove('cwait');e.target.classList.add('cin');io.unobserve(e.target)})},{threshold:.12});
  cards.forEach(function(c,i){c.style.setProperty('--d',((i%3)*0.09)+'s');c.classList.add('cwait');io.observe(c)});
})();


/* ===== WORK PAGE SHOWCASE (layout from the reference video): big featured project, project list on the right, numbered line ===== */
(function(){
  var page=document.querySelector('.page[data-page="work"]'),wg=document.getElementById('wg');
  if(!page||!wg||typeof WORKS==='undefined')return;
  var W=WORKS.filter(function(w){return w.type==='vid'}),N=W.length;if(!N)return;
  var cards=[].slice.call(wg.querySelectorAll('.card'));
  function cardOf(w){for(var i=0;i<cards.length;i++)if(cards[i]._w===w)return cards[i];return null}
  function pad(n){return n<10?'0'+n:''+n}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function openW(i){var c=cardOf(W[i]);if(c)c.click()}
  var root=el('div','wshow');wg.parentNode.insertBefore(root,wg);

  /* ---- left: the stage ---- */
  var stage=el('div','wstage');stage.tabIndex=0;stage.setAttribute('aria-label','Featured project. Use the left and right arrow keys to change project.');
  var media=el('div','wmedia'),vid=document.createElement('video');
  vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.setAttribute('muted','');vid.preload='auto';vid.className='wvid';
  vid.addEventListener('playing',function(){vid.classList.add('on')});
  media.appendChild(vid);stage.appendChild(media);stage.appendChild(el('div','wshade'));
  var tr=el('div','wmode');
  var bF=el('button',null,'Focus'),bL=el('button',null,'Line-up');bF.type=bL.type='button';tr.appendChild(bF);tr.appendChild(bL);stage.appendChild(tr);
  var bl=el('div','wbl');
  bl.appendChild(el('span','wtag','Now showing'));
  var big=el('div','wgiant');big.appendChild(el('small',null,'Time taken'));var bigb=el('b');big.appendChild(bigb);bl.appendChild(big);
  var cap=el('div','wcap');bl.appendChild(cap);
  var row=el('div','wact');var no=el('span','wno');
  var bp=el('button','wnav','\u2190'),bn=el('button','wnav','\u2192'),go=el('button','btn wgo','Watch project \u2192');
  bp.type=bn.type=go.type='button';bp.setAttribute('aria-label','Previous project');bn.setAttribute('aria-label','Next project');
  row.appendChild(bp);row.appendChild(no);row.appendChild(go);row.appendChild(bn);bl.appendChild(row);stage.appendChild(bl);
  var ticks=el('div','wticks');stage.appendChild(ticks);
  var strip=el('div','wstrip');var rail=el('div','wsrail');strip.appendChild(rail);stage.appendChild(strip);
  root.appendChild(stage);

  /* ---- right: the list ---- */
  var side=el('aside','wlist');side.setAttribute('aria-label','All projects');
  var hd=el('div','wlh');hd.appendChild(el('span',null,'All projects'));hd.appendChild(el('em',null,pad(N)));side.appendChild(hd);
  var rows=el('div','wrows');side.appendChild(rows);root.appendChild(side);

  var tickEls=[],rowEls=[],cur=-1,user=false,lineup=false,hover=false,seen=true,timer=null;
  W.forEach(function(w,i){
    var t=el('button','wtick');t.type=t.type;t.setAttribute('aria-label','Project '+(i+1)+': '+w.title);t.appendChild(el('i',null,pad(i+1)));
    t.addEventListener('click',function(){pick(i,true)});
    if(matchMedia('(hover:hover)').matches){var ht;t.addEventListener('pointerenter',function(){clearTimeout(ht);ht=setTimeout(function(){if(!lineup)pick(i,true)},80)});t.addEventListener('pointerleave',function(){clearTimeout(ht)})}
    ticks.appendChild(t);tickEls.push(t);
    var r=el('div','wrow');r.setAttribute('role','button');r.tabIndex=0;r.setAttribute('aria-label',w.title);
    var th=el('i','wth');if(w.thumb)th.style.backgroundImage='url("'+w.thumb+'")';
    var tx=el('div','wrt');var n=el('span','wn',pad(i+1));tx.appendChild(n);tx.appendChild(el('h4',null,w.title));tx.appendChild(el('p',null,w.desc||''));
    if(w.time){var tm=el('em',null,w.time);tx.appendChild(tm)}
    var wb=el('button','wtk','Watch');wb.type='button';wb.addEventListener('click',function(e){e.stopPropagation();openW(i)});
    r.appendChild(th);r.appendChild(tx);r.appendChild(wb);
    r.addEventListener('click',function(){pick(i,true);if(innerWidth<=900)stage.scrollIntoView({behavior:'smooth',block:'start'})});
    r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i,true)}});
    rows.appendChild(r);rowEls.push(r);
    var tile=el('button','wtile');tile.type='button';tile.setAttribute('aria-label',w.title);
    var tp=el('i','wtp');if(w.thumb)tp.style.backgroundImage='url("'+w.thumb+'")';tile.appendChild(tp);
    tile.appendChild(el('b',null,pad(i+1)));tile.appendChild(el('span',null,w.title));
    tile.addEventListener('click',function(){pick(i,true);setMode(false)});
    rail.appendChild(tile);
  });

  function roll(host,text){                              /* old text slides up and out, new text slides up in */
    var now=Date.now(),fast=now-(host._t||0)<450;host._t=now;
    var olds=[].slice.call(host.children),n=el('span','wr in',text);
    olds.forEach(function(o,k){                          /* only the newest old text may animate out; all others go at once */
      var last=k===olds.length-1;
      if(!last||fast||o.classList.contains('out')){if(o.parentNode)o.parentNode.removeChild(o);return}
      o.classList.remove('in');o.classList.add('out');setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o)},600);
    });
    host.appendChild(n);
  }
  function layer(w){
    var d=el('div','wimg');if(w.thumb)d.style.backgroundImage='url("'+w.thumb+'")';media.insertBefore(d,vid);
    var olds=media.querySelectorAll('.wimg');for(var k=0;k<olds.length-2;k++)media.removeChild(olds[k]);
  }
  function pick(i,byUser){
    if(i===cur)return;if(byUser){user=true;clearInterval(timer)}
    var w=W[i],first=cur<0;cur=i;
    layer(w);
    vid.classList.remove('on');
    if(w.preview){vid.src=vurl(w.preview);var p=vid.play();if(p&&p.catch)p.catch(function(){})}else{vid.removeAttribute('src');vid.load()}
    roll(bigb,w.time||'\u2014');roll(cap,w.title);
    no.textContent='No. '+pad(i+1);
    tickEls.forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-current',k===i?'true':'false')});
    rowEls.forEach(function(r,k){r.classList.toggle('on',k===i)});
    var rt=rowEls[i];if(rt&&side.scrollHeight>side.clientHeight+4&&getComputedStyle(side).overflowY!=='visible'){
      rows.parentNode.scrollTo&&side.scrollTo({top:Math.max(0,rt.offsetTop-side.clientHeight/2+rt.clientHeight/2),behavior:first?'auto':'smooth'})}
    var tk=tickEls[i];if(tk&&ticks.scrollWidth>ticks.clientWidth+4)ticks.scrollTo({left:tk.offsetLeft-ticks.clientWidth/2+tk.clientWidth/2,behavior:first?'auto':'smooth'});
  }
  function setMode(on){lineup=on;stage.classList.toggle('lineup',on);bF.classList.toggle('on',!on);bL.classList.toggle('on',on);
    if(on){var t=rail.children[cur];if(t)rail.scrollTo({left:t.offsetLeft-rail.clientWidth/2+t.clientWidth/2,behavior:'smooth'})}}
  bF.addEventListener('click',function(){setMode(false)});bL.addEventListener('click',function(){setMode(true);user=true;clearInterval(timer)});
  bp.addEventListener('click',function(){pick((cur-1+N)%N,true)});bn.addEventListener('click',function(){pick((cur+1)%N,true)});
  go.addEventListener('click',function(){openW(cur)});
  stage.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){pick((cur+1)%N,true)}else if(e.key==='ArrowLeft'){pick((cur-1+N)%N,true)}});
  /* gentle parallax on the picture (mouse only) */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    stage.addEventListener('pointermove',function(e){var b=stage.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
      media.style.transform='translate3d('+(x*-16).toFixed(1)+'px,'+(y*-12).toFixed(1)+'px,0) scale(1.06)'});
    stage.addEventListener('pointerleave',function(){media.style.transform=''});
  }
  /* slow auto-play until the visitor takes over */
  stage.addEventListener('mouseenter',function(){hover=true});stage.addEventListener('mouseleave',function(){hover=false});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(root);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(function(){if(!user&&!hover&&seen&&!document.hidden&&!lineup&&page.classList.contains('on'))pick((cur+1)%N,false)},6500);
  bF.classList.add('on');pick(0,false);
})();
