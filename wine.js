(() => {
  const section=document.querySelector('#n1761'), pin=section.querySelector('.wine-pin');
  const stage=pin.querySelector('.wine-stage'), desktop=matchMedia('(min-width:1025px)');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const scene=document.createElement('div');
  scene.className='vintage';
  scene.innerHTML=`
    <h2><span>Written</span><span>in Wine</span></h2>
    <div class="vineyard-window"><img src="assets/wine-vineyard.jpg" alt="" decoding="async"></div>
    <canvas class="ink" role="img" aria-label="Original handwritten record of La Mormoraia"></canvas>
    <div class="archive"><strong>An ancient manuscript. A familiar name. And a vineyard already part of our story.</strong>
    <div>Long before our time, a handwritten record described a property belonging to Giomo Giomi.<br>Its name was La Mormoraia. Among its fields and woodland, over half a hectare was already dedicated to growing grapes.<br><br>The handwriting has faded. The vineyards remain.</div></div>
    <img class="harvest" alt="" src="assets/MIGLIORI-VINI-ROSSI-ITALIANI-41.jpg">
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
  function write(t){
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
    const titleGone=filmStart;
    const titleExit=step(.55,titleGone);
    get('h2').querySelectorAll('span').forEach((el,i)=>{
      const t=step(-.83+i*.1,.08+i*.1);
      move(el,(i?1:-1)*80*(1-t),-h*.35*titleExit,t*(1-step(.78,titleGone)));
    });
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
    write(step(writingStart,.62));
    move(ink,0,-h*.68*up);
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
    const y=h*.576*(1-step(-.17,.35))+96*u*finish;
    const baseHeight=Math.min(500,h*.82444);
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
    move(text,0,h*(.12*(1-filmStep(1.95,2.53))-.97*back),filmStep(1.95,2.53));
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
    p+=(target-p)*(1-Math.exp(-Math.min(80,now-previous)/83));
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
  function setup(){
    cancelAnimationFrame(raf);raf=0;
    if(!desktop.matches){
      video.pause();name.textContent=oldName;
      purchase.href=oldLink;variety.innerHTML=oldVariety;
      holders.forEach((holder,i)=>cards[i].append(holder));stage.inert=false;
      stage.style.visibility=pin.style.background='';
      cards.forEach(c=>{c.style.translate='';c.style.opacity=''});
      delete pin.wineAngle;pin.refreshBottles();return;
    }
    name.textContent='YULUS';
    purchase.href='https://wineclub.mormoraia.it/en/shop/vino/yulus-syrah-rosso-toscana/';
    variety.textContent='Toscana Syrah';
    if(holders[1].parentNode!==cards[0]){
      cards[0].append(holders[1]);cards[1].append(holders[2]);cards[2].append(holders[0]);
    }
    if(!front.src){
      front.onload=atlas.onload=()=>{lastFrame=-1;if(desktop.matches)render()};
      original.onload=()=>{ink.width=original.width;ink.height=original.height;if(desktop.matches)render()};
      front.src='assets/yulus.png';original.src='assets/Manoscritto.png';
      atlas.src='assets/yulus-spin.webp';
    }
    update();p=target;render();
  }
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',setup);
  reducedMotion.addEventListener('change',setup);
  setup();
})();
