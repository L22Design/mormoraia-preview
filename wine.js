(() => {
  const section=document.querySelector('#n1761'), pin=section.querySelector('.wine-pin');
  const stage=pin.querySelector('.wine-stage'), desktop=matchMedia('(min-width:721px)');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const transcript='<p class="transcript" lang="it">“Giomo Giomi ha nella villa di Mucchio un podere detto La Mormoraia, con casa per suo uso. Terre lavorative di 46 staiora, 5 staiora di vigna, terreni incolti e boschi. 50 barili di vino.”</p>';
  const scene=document.createElement('div');
  scene.className='vintage';
  scene.innerHTML=`
    <h2><span>Written</span><span>in Wine</span></h2>
    <div class="vineyard-window"><img src="assets/wine-vineyard.jpg" alt="" decoding="async"></div>
    <div class="record"><canvas class="ink" role="img" aria-label="Original handwritten record of La Mormoraia"></canvas>${transcript}</div>
    <div class="archive"><strong>An ancient manuscript. A familiar name. And a vineyard already part of our story.</strong>
    <div>In 1536, a handwritten record named Giomo Giomi’s farm:<br>La Mormoraia. It recorded vineyards and fifty barrels of wine.<br><br>The handwriting has faded. The vineyards remain.</div></div>
    <img class="harvest" alt="" src="assets/wine-16-desktop.webp">
    <div class="art-title">The Art <em>of Wine</em></div>
    <p class="estate-words"><span>Our organically cultivated </span><span>vineyards and olive groves </span><span>produce Mormoraia’s wines and </span><span>olive oil, shaped by the land and </span><span>the people who care for it.</span></p>
    <canvas class="yulus" width="238" height="900" role="img" aria-label="Yulus"></canvas>
    <div class="wine-film"><video muted playsinline loop preload="none" src="assets/WineVid.mp4"></video>
    <h3><span>The Land We Tend.</span><span>The Harvest We Share.</span></h3></div>`;
  pin.prepend(scene);
  const get=s=>scene.querySelector(s), film=get('.wine-film'), video=get('video');
  const ink=get('.ink'), bottle=get('.yulus'), ctx=bottle.getContext('2d');
  video.muted=true;
  const original=new Image(), atlas=new Image(), front=new Image();
  const clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>x*x*(3-2*x);
  const move=(el,x,y,opacity=1)=>{
    el.style.transform='translate3d('+x+'px,'+y+'px,0)';
    el.style.opacity=opacity;
  };
  let lastInk=-1,lastFrame=-1;
  function write(t,ink=get(".ink")){
    if(!original.naturalWidth || t===lastInk)return;
    lastInk=t;
    const c=ink.getContext('2d'), w=ink.width,h=ink.height;
    c.clearRect(0,0,w,h);
    if(t===1){c.drawImage(original,0,0);return}
    // Follow the slant of the nib, with a different speed for each line.
    const rows=[0,.265,.494,.74,1], times=[0,.235,.46,.775,1];
    for(let i=0;i<4;i++){
      const left=[.17,.23,0,.24][i], progress=clamp((t-times[i])/(times[i+1]-times[i]));
      if(!progress)continue;
      const y=Math.floor(rows[i]*h),height=Math.floor(rows[i+1]*h)-y;
      const x=w*(left+(1-left)*progress);
      c.save();
      if(progress<1){
        c.beginPath();c.moveTo(0,y);
        for(let j=0;j<=height;j+=2){
          const tip=x+(.5-j/height)*22+5*Math.sin(j*.1+x*.03);
          c.lineTo(tip,y+j);
        }
        c.lineTo(0,y+height);c.closePath();c.clip();
      }
      c.drawImage(original,0,y,w,height,0,y,w,height);
      c.restore();
    }
  }
  // Blend neighboring views on the same axis, including the seam at 360°.
  function spin(t){
    const frame=(t*96)%96;
    if(!front.naturalWidth || lastFrame===frame)return;
    lastFrame=frame;
    ctx.clearRect(0,0,238,900);
    if(!atlas.naturalWidth || frame===0){
      ctx.drawImage(front,0,0,238,900);
      return;
    }
    const base=Math.floor(frame), blend=frame-base;
    function draw(view,alpha){
      ctx.globalAlpha=alpha;
      if(view===0)ctx.drawImage(front,0,0,238,900);
      else ctx.drawImage(atlas,view%12*159,Math.floor(view/12)*600,159,600,0,0,238,900);
    }
    ctx.globalCompositeOperation='lighter';
    draw(base,1-blend);
    if(blend)draw((base+1)%96,blend);
    ctx.globalCompositeOperation='source-over';
    ctx.globalAlpha=1;
  }
  const cards=[...stage.children], name=document.querySelector('#n1211'), oldName=name.textContent;
  const holders=cards.map(card=>card.querySelector('.bottle-view'));
  const purchase=cards[1].querySelector('a'), oldLink=purchase.href;
  const variety=cards[1].querySelector('.layout238'), oldVariety=variety.innerHTML;
  let p=0,target=0,raf=0,previous=0;
  function render(){
    const w=innerWidth,h=innerHeight,u=Math.min(w/1728,h/900);
    const step=(a,b)=>ease(clamp((p-a)/(b-a)));
    const writingStart=.19, photoSpeed=.72, photoHeight=.5544;
    const filmStart=writingStart+photoHeight/photoSpeed;
    // Stretch only the ascent. Keep expansion and subsequent cues at their original pace.
    const ascent=1.19, elapsed=p-filmStart;
    const filmTime=elapsed<0 ? elapsed : elapsed<ascent ? .42*elapsed/ascent : elapsed-ascent+.42;
    const filmStep=(a,b)=>ease(clamp((filmTime-a)/(b-a)));
    const up=step(.59,1.43), tilt=filmStep(1.95,2.97), back=filmStep(5.16,6.14);
    const finish=filmStep(5.26,6.53), shrink=filmStep(5.55,6.25);
    const retract=filmStep(1.62,2.32);
    // White to #E4ACAC under the full film, then #F5F4F2 with the side cards.
    const rose=filmStep(1.14,1.34);
    pin.style.background='rgb('+(255-27*rose+17*finish)+','+(255-83*rose+72*finish)+','+(255-83*rose+70*finish)+')';
    move(get('h2'),0,-h*Math.max(0,p-.36));
    const copyReady=.78;
    // One scroll distance for the column, with no intermediate holds.
    const archiveTravel=Math.min(1.1,Math.max(0,p-copyReady));
    const windowFrame=get('.vineyard-window');
    const reveal=step(-.83,.18);
    windowFrame.style.clipPath='inset('+(100*(1-reveal))+'% 0 0 0)';
    move(windowFrame,0,-h*archiveTravel*1.2);
    // Lead the copy while retaining the centered Figma crop at rest.
    const drift=.24*(step(copyReady,copyReady+.54)-1+step(-.83,copyReady));
    get('.vineyard-window img').style.transform='translate3d(0,'+(100*drift)+'%,0) scale('+(1+2*Math.abs(drift))+')';
    const written=step(writingStart,.55);
    write(written);
    const record=get('.record');
    get('.transcript').style.opacity=step(.55,.65);
    const clearance=record.offsetHeight+(w>1024?97:24)+h*(photoSpeed*(p-writingStart)-.6);
    move(record,0,-Math.max(h*.68*up,clearance));
    [...get('.archive').children].forEach((el,i)=>{
      const t=step(.34+i*.14,i===0 ? .63 : copyReady);
      move(el,0,42*(1-t)-h*archiveTravel,t);
    });
    // One uninterrupted linear pass behind the film, reversible with scroll.
    const photoTop=1-photoSpeed*(p-writingStart);
    move(get('.harvest'),0,h*photoTop);
    // Lock the pivot until the final card alignment. Axial spin follows the film.
    spin(filmStep(2.34,5.07));
    const x=92*u*finish;
    const y=h*.576*(1-step(-.24,w>1024?.70:.35))+96*u*finish;
    const baseHeight=Math.min(w<=1024?w*.45:500,h*.82444);
    const scale=1+(Math.min(500,500*u)/baseHeight-1)*shrink;
    bottle.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) rotate('+(22*tilt*(1-back))+'deg) scale('+scale+')';
    const centered=.42;
    const center=filmStep(0,centered), full=filmStep(centered,1.13);
    const width=w*(.70544+.29456*full),height=h-(h-Math.min(h*.8,w*.397))*(1-full);
    film.style.width=width+'px';film.style.height=height+'px';
    move(film,(w-width)/2,h*(1-center)+(h-height)/2*center);
    film.style.clipPath='inset(0 0 '+(100*retract)+'% 0)';
    film.style.visibility=center>0&&retract<1?'visible':'hidden';
    video.style.filter='brightness('+(1-.28*full)+')';
    if(filmTime>-.62&&filmTime<2.33){if(video.paused)video.play().catch(()=>{})}else if(!video.paused)video.pause();
    get('h3').querySelectorAll('span').forEach((el,i)=>{
      const t=filmStep(1.03+i*.08,1.38+i*.08);
      move(el,(i?1:-1)*60*(1-t),0,t);
    });
    const text=get('.estate-words');
    const ascentText=filmStep(2.36,3.9);
    move(get('.art-title'),0,-h*ascentText,filmStep(1.8,2.28)*(1-back));
    move(text,0,(h+text.offsetHeight)*.5*(1-ascentText)-h*.97*back,ascentText>0?1:0);
    [...text.children].forEach((line,i)=>line.style.setProperty('--fill',100*clamp((filmTime-2.51)*5/2.54-i)+'%'));
    stage.inert=filmTime<6.1;
    stage.style.visibility=filmTime>5.26?'visible':'hidden';
    cards.forEach((card,i)=>{
      const t=i===1?filmStep(6.12,6.56):finish;
      card.style.translate='0 '+((1-t)*(i===1?40:600)*u)+'px';
      card.style.setProperty('opacity',t,'important');
    });
    pin.wineAngle=9*(1-finish);
    if(filmTime>=5.26)pin.refreshBottles();
  }
  function tick(now){
    raf=0;
    p+=(target-p)*(1-Math.exp(-Math.min(80,now-previous)/(innerWidth>1024&&p<.8?145:83)));
    previous=now;
    if(Math.abs(target-p)<.0005)p=target;
    render();
    if(target!==p)raf=requestAnimationFrame(tick);
  }
  function update(){
    if(!desktop.matches)return;
    target=reducedMotion.matches?8.33:Math.max(-1,Math.min(8.33,-section.getBoundingClientRect().top/innerHeight));
    if(!raf&&target!==p){previous=performance.now();raf=requestAnimationFrame(tick)}
  }
  // Mobile keeps the editorial opening in normal flow, followed by one sticky scene.
  const mobile=document.createElement('div');
  mobile.className='cellar';
  const wines=[
    ['YULUS','Toscana<br>Syrah','2020','Le uve selezionate del Syrah, leggermente surmature, rendono questo vino avvolgente e raffinato.','yulus-syrah-rosso-toscana'],
    ['ANTALIS','Vernaccia di San Gimignano<br>Selezione','2024','Le uve sono raccolte e selezionate dal nostro singolo vigneto più vecchio, di circa 40 anni.','antalis-vernaccia-di-san-gimignano-riserva'],
    ['OSTREA','Vernaccia di San Gimignano<br>Selezione','2024','Le uve sono raccolte e selezionate dal nostro singolo vigneto più vecchio, di circa 40 anni.','ostrea-vernaccia-di-san-gimignano-selezione']
  ];
  mobile.innerHTML=`
    <header><h2><span>Written</span><span>in Wine.</span></h2>
    <strong>An ancient manuscript. A familiar name. And a vineyard already part of our story.</strong>
    <p>In 1536, a handwritten record named Giomo Giomi’s farm:<br>La Mormoraia. It recorded vineyards and fifty barrels of wine.</p>
    <p>The handwriting has faded. The vineyards remain.</p></header>
    <img class="cellar-square cellar-bw" src="assets/wine-16-mobile.webp" alt="">
    <canvas class="cellar-ink" width="1614" height="462" role="img" aria-label="Original handwritten record of La Mormoraia"></canvas>
    ${transcript}
    <div class="cellar-run"><div class="cellar-view">
      <div class="cellar-cover"><img class="cellar-square" src="assets/wine-vineyard.jpg" alt=""></div>
      <div class="cellar-film"><video muted playsinline loop preload="none" src="assets/WineVid.mp4"></video>
        <h3><span>The Land<br>We Tend.</span><span>The Harvest<br>We Share.</span></h3></div>
      <div class="art-title">The Art of Wine</div>
      <p class="cellar-line"></p>
      <canvas class="cellar-spin" width="438" height="1000" aria-hidden="true"></canvas>
      ${wines.map(([title,type,year,copy,url])=>`<article class="cellar-card" inert>
      <div><h4>${title}<small>${year}</small></h4><label>${type}</label></div>
      <div><p lang="it">${copy}</p><a href="https://wineclub.mormoraia.it/en/shop/vino/${url}/" aria-label="Shop ${title}">Shop now</a></div></article>`).join('')}
    </div></div>`;
  section.append(mobile);
  const one=s=>mobile.querySelector(s), all=s=>Array.from(mobile.querySelectorAll(s));
  const run=one('.cellar-run'), view=one('.cellar-view'), cover=one('.cellar-cover');
  const movie=one('video'), screen=one('.cellar-film'), line=one('.cellar-line');
  const pen=one('.cellar-ink'), glass=one('.cellar-spin'), brush=glass.getContext('2d');
  const details=all('article'), intro=all('h2 span,header strong,header p'), headlines=all('h3 span');
  const words=get('.estate-words').textContent.trim().split(/\s+/).map(word=>{
    const span=document.createElement('span');span.textContent=word;line.append(span,' ');return span;
  });
  const sheets=[null,new Image(),new Image()];
  const stills=[front,new Image(),new Image()];
  let lastView='', pending=0, unit=1, progress=0, snap=0, settling=0;
  movie.muted=true;
  let penProgress=0;
  const entrance=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;
      target.classList.add('entered');
      entrance.unobserve(target);
    }
  });
  for(const element of [get('h2'),one('h2'),one('.cellar-bw'),one('.cellar-cover img')])
    entrance.observe(element);

  function paintWine(index,angle,solo=false){
    const key=solo+':'+index+':'+angle.toFixed(4);
    if(key===lastView||!front.naturalWidth)return;
    lastView=key;
    brush.clearRect(0,0,438,1000);
    brush.globalCompositeOperation='lighter';
    function paint(i,opacity){
      if(!opacity)return;
      brush.globalAlpha=opacity;
      if(!i){spin(angle);brush.drawImage(bottle,87,0,264,1000);return}
      const sheet=sheets[i];
      if(!sheet.naturalWidth||angle===0||angle===1){
        if(stills[i].naturalWidth)brush.drawImage(stills[i],0,0,438,1000);
        return;
      }
      const frame=angle*72, low=Math.floor(frame), blend=frame-low;
      for(const [tile,weight] of [[low,1-blend],[(low+1)%72,blend]]){
        brush.globalAlpha=opacity*weight;
        brush.drawImage(sheet,tile%8*219,Math.floor(tile/8)*500,219,500,0,0,438,1000);
      }
    }
    const change=solo?0:ease(clamp((angle-.33)/.34));
    paint(index,1-change);
    if(change)paint(index+1,change);
    brush.globalAlpha=1;brush.globalCompositeOperation='source-over';
  }
  function mobileFrame(){
    pending=0;
    if(desktop.matches)return;
    const rect=run.getBoundingClientRect(), h=view.offsetHeight;
    if(!h)return;
    unit=(rect.height-h)/6.5;
    progress=-rect.top/unit;
    const t=progress, quiet=reducedMotion.matches;
    document.documentElement.classList.toggle("wine-fullscreen",rect.top<=0 && rect.bottom>=h*.88);
    if(rect.top>h*4||rect.bottom<-h){movie.pause();return}
    const step=(a,b)=>ease(clamp((t-a)/(b-a)));
    const fromBottom=(el,range)=>quiet?1:ease(clamp((h-el.getBoundingClientRect().top)/(range*h)));
    const start=one('header').getBoundingClientRect().top;
    intro.forEach((el,i)=>{
      if(i<2)return;
      const f=quiet?1:ease(clamp((h-start-el.offsetTop-i*16)/(.32*h)));
      move(el,0,24*(1-f),f);
    });
    const curtain=(el,f)=>el.style.clipPath='inset(0 0 '+(100-100*f)+'% 0)';
    penProgress=Math.max(penProgress,fromBottom(pen,.3));
    write(penProgress,pen);
    if(penProgress===1)one('.transcript').style.opacity=1;
    if(t< -1.1){movie.pause();return}
    cover.style.visibility=t<1?'visible':'hidden';
    // Keep the preceding transcript visible until the centered image pins.
    const inset=Math.max(0,(h-innerWidth+48)/2);
    view.style.clipPath=t<1?'inset('+Math.max(0,inset-Math.max(0,-rect.top))+'px 0 0)':'none';
    const entering=step(0,1), leaving=step(1.67,2.4);
    move(screen,0,h*(1-entering));
    curtain(screen,1-leaving);
    screen.style.visibility=t>0&&t<2.4?'visible':'hidden';
    if(t>-.5&&t<2.4&&!quiet){if(movie.paused)movie.play().catch(()=>{})}else movie.pause();
    headlines.forEach((el,i)=>{
      const f=step(.89+.11*i,1.29+.11*i);
      move(el,(i?1:-1)*45*(1-f),0,f);
    });
    const rise=step(2.5,3.55), exit=step(3.64,4.12), card=step(4.13,4.5);
    const lineTop=Math.min(h*.121,Math.max(6,h*.41-line.offsetHeight-12));
    move(one('.art-title'),0,-h*rise,step(1.85,2.38)*(1-exit));
    move(line,0,h*(1-rise)+lineTop*rise-(lineTop+line.offsetHeight+12)*exit, rise>0?1:0);
    const lit=clamp((t-2.52)/1.1)*words.length;
    words.forEach((word,i)=>word.style.setProperty('--lit',100*clamp(lit-i)+'%'));
    const pos=clamp((t-4.5)/2)*2, index=Math.min(1,Math.floor(pos)), angle=ease(pos-index);
    const colors=[[228,172,172],[231,237,232],[245,244,242]];
    view.style.background='rgb('+colors[index].map((x,i)=>Math.round(x+(colors[index+1][i]-x)*angle)).join(',')+')';
    const lean=step(2.42,2.94)*(1-exit);
    const bh=Math.min(300,h*.4)-Math.min(100,h*.1333)*rise+Math.min(47,h*.06266)*exit;
    glass.style.height=bh+'px';
    glass.style.transform='translate(-50%,-50%) translateY('+(h*(.055*rise-.072*exit))+'px) rotate('+(quiet?0:15*lean)+'deg)';
    if(!quiet&&t>=.96&&t<4.13)paintWine(0,step(2.42,3.63),true);
    else if(t>=.96)paintWine(index,quiet?Math.round(angle):angle);
    details.forEach((el,i)=>{
      const delta=i-index-angle, f=card*(1-ease(clamp(Math.abs(delta)*1.95)));
      move(el,0,quiet?0:(1-card)*20+delta*36,f);
      el.inert=f<.65;
      el.style.visibility=f>0?'visible':'hidden';
    });
  }
  function scheduleMobile(){
    if(!desktop.matches&&!pending)pending=requestAnimationFrame(mobileFrame);
  }
  function initMobile(){
    if(desktop.matches)return;
    if(!stills[1].src){
      for(const img of [front,original,atlas,...sheets.slice(1),...stills.slice(1)]){
        img.addEventListener('load',()=>{lastView='';lastInk=lastFrame=-1;scheduleMobile()});
      }
      stills[1].src='assets/d76cb.png';stills[2].src='assets/e5335.png';
      sheets[1].src='assets/spin-antalis.webp';sheets[2].src='assets/spin-ostrea.webp';
    }
    if(!front.src){
      front.src='assets/yulus.png';original.src='assets/Manoscritto.png';atlas.src='assets/yulus-spin.webp';
    }
    scheduleMobile();
  }
  // Only capture vertical gestures between wines. Both outer edges stay native.
  function goToWine(i){
    cancelAnimationFrame(snap);
    clearTimeout(settling);
    const start=scrollY, distance=run.getBoundingClientRect().top+(4.5+i)*unit;
    if(Math.abs(distance)<1)return;
    const began=performance.now();
    function glide(now){
      const f=reducedMotion.matches?1:clamp((now-began)/830);
      scrollTo({top:start+distance*(1-Math.cos(Math.PI*f))/2,behavior:'instant'});
      snap=f<1?requestAnimationFrame(glide):0;
    }
    snap=requestAnimationFrame(glide);
  }
  function changeWine(direction){
    if(desktop.matches||progress<4.42||progress>6.54)return false;
    if(snap)return true;
    const next=Math.round(progress-4.5)+direction;
    if(next<0||next>2)return false;
    goToWine(next);return true;
  }
  let touch=null, wheelStamp=0;
  view.addEventListener('touchstart',e=>{
    touch=e.touches.length===1?{y:e.touches[0].clientY,x:e.touches[0].clientX,used:false}:null;
  },{passive:true});
  view.addEventListener('touchmove',e=>{
    if(!touch||e.touches.length!==1||!e.cancelable)return;
    const dy=touch.y-e.touches[0].clientY;
    if(touch.used){e.preventDefault();return}
    if(Math.abs(dy)<5||Math.abs(dy)<Math.abs(touch.x-e.touches[0].clientX))return;
    if(changeWine(Math.sign(dy))){touch.used=true;e.preventDefault()}
    else touch=null;
  },{passive:false});
  view.addEventListener('wheel',e=>{
    if(e.ctrlKey||!e.deltaY||!e.cancelable)return;
    const now=performance.now();
    if((wheelStamp&&now-wheelStamp<160)||changeWine(Math.sign(e.deltaY))){
      wheelStamp=now;e.preventDefault();
    }
  },{passive:false});
  addEventListener('scroll',()=>{
    scheduleMobile();
    if(desktop.matches||snap)return;
    clearTimeout(settling);
    settling=setTimeout(()=>{
      if(!desktop.matches&&!snap&&progress>=4.37&&progress<6.5)
        goToWine(Math.max(0,Math.round(progress-4.5)));
    },160);
  },{passive:true});
  new ResizeObserver(scheduleMobile).observe(mobile);

  function setup(){
    cancelAnimationFrame(snap);snap=0;lastView="";lastInk=-1;
    cancelAnimationFrame(raf);raf=0;
    if(!desktop.matches){
      video.pause();name.textContent=oldName;
      purchase.href=oldLink;variety.innerHTML=oldVariety;
      holders.forEach((holder,i)=>cards[i].append(holder));stage.inert=false;
      stage.style.visibility=pin.style.background='';
      cards.forEach(c=>{c.style.translate='';c.style.opacity=''});
      delete pin.wineAngle;pin.refreshBottles();initMobile();return;
    }
    document.documentElement.classList.remove("wine-fullscreen");movie.pause();
    name.textContent='YULUS';
    purchase.href='https://wineclub.mormoraia.it/en/shop/vino/yulus-syrah-rosso-toscana/';
    variety.textContent='Toscana Syrah';
    if(holders[1].parentNode!==cards[0]){
      cards[0].append(holders[1]);cards[1].append(holders[2]);cards[2].append(holders[0]);
    }
    if(original.naturalWidth&&ink.width!==original.width){ink.width=original.width;ink.height=original.height}
    if(!front.src){
      front.onload=atlas.onload=()=>{lastFrame=-1;if(desktop.matches)render()};
      original.onload=()=>{ink.width=original.width;ink.height=original.height;if(desktop.matches)render()};
      front.src='assets/yulus.png';original.src='assets/Manoscritto.png';
      atlas.src='assets/yulus-spin.webp';
    }
    update();p=target;render();
  }
  addEventListener('scroll',update,{passive:true});
  let lastWidth=innerWidth;
  addEventListener('resize',()=>{
    if(!desktop.matches&&lastWidth===innerWidth){scheduleMobile();return}
    lastWidth=innerWidth;setup();
  });
  reducedMotion.addEventListener('change',setup);
  setup();
})();
