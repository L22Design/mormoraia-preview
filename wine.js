(() => {
  const section=document.querySelector('#n1761'), pin=section.querySelector('.wine-pin');
  const stage=pin.querySelector('.wine-stage'), desktop=matchMedia('(min-width:1025px)');
  const tablet=matchMedia('(min-width:721px) and (max-width:1024px)');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const transcript='<p class="transcript" lang="it">“Giomo Giomi ha nella villa di Mucchio un podere<br class="trans-mobile"> detto La Mormoraia,<br class="trans-wide"> con casa per suo uso.<br class="trans-mobile"> Terre lavorative di 46 staiora, 5 staiora di vigna,<br> terreni incolti e boschi. 50 barili di vino.”<strong>Manoscritto del 1536</strong></p>';

  // Extra scroll distance inside the film. Keep the bottle and card clocks separate.
  const tourLength=4;
  const afterTour=time=>time-clamp((time-1.55)/tourLength)*tourLength;
  const places=[['Pisa',84,124],['Livorno',74,151],['Firenze',190,115],['Siena',198,191],['San Gimignano',164,164],['TUSCANY',192,251]];
  const mapMarkup=`<div class="wine-map" role="img" aria-label="Tuscany · La Mormoraia, San Gimignano">
    <img class="estate-logo" src="assets/8d20d.svg" alt="Mormoraia">
    <svg class="tuscany" viewBox="0 0 327 352" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M 13.642 0.031 C 20.962 -0.215 24.263 1.026 28.363 3.603 C 29.492 14.602 38.842 15.527 46.207 20.126 C 52.349 23.963 57.283 31.916 64.497 34.417 L 75.167 33.854 C 80.137 36.458 84.062 38.512 89.032 41.115 L 94.831 50.494 C 97.971 54.915 103.217 58.228 108.214 60.765 C 114.058 59.372 114.847 51.329 124.273 53.62 C 130.688 55.178 144.423 70.116 151.039 68.357 C 153.818 67.053 155.308 64.177 156.838 61.658 C 160.991 62.23 160.924 64.4 163.529 65.231 C 171.546 67.781 185.482 64.279 192.079 62.998 C 189.8 59.791 188.805 58.612 187.172 54.959 C 196.522 52.686 204.061 46.89 210.851 41.982 L 212.604 42.464 C 214.973 48.229 223.15 55.169 230.599 53.253 L 230.889 53.62 L 229.551 56.299 L 237.135 57.639 L 236.689 59.872 L 247.395 60.318 C 246.034 67.481 241.399 71.255 237.135 75.502 C 237.639 80.079 240.119 81.584 241.596 84.88 C 247.81 98.733 252.315 106.074 266.577 111.674 L 273.714 112.568 C 278.702 114.698 281.798 119.793 288.436 121.053 C 290.706 121.486 310.74 123.732 310.74 123.732 L 311.186 123.732 C 314.345 122.91 316.936 118.489 321.893 120.159 C 324.373 121.075 327.362 123.594 326.353 125.518 C 323.476 131.284 317.851 126.979 312.971 130.431 C 304.138 136.674 303.201 152.429 293.343 157.225 C 294.77 159.708 296.135 161.365 297.357 164.37 C 294.984 168.332 289.908 170.27 285.759 172.409 L 287.097 174.195 C 288.146 174.682 297.986 186.824 300.034 188.932 L 298.696 195.184 C 300.734 195.89 301.573 196.769 302.711 198.31 C 300.663 201.977 291.879 200.686 287.097 201.436 C 284.091 203.816 285.264 207.568 283.082 210.814 C 276.337 220.862 269.12 210.881 272.822 233.143 C 276.204 233.616 277.332 233.603 278.621 236.269 C 276.4 243.883 275.445 261.603 271.484 267.529 L 258.547 276.014 C 256.576 276.488 254.207 274.567 251.856 276.014 C 250.892 276.961 250.968 277.551 250.964 279.587 L 257.209 288.965 C 255.665 291.658 253.671 291.904 253.194 295.664 C 254.002 297.316 255.103 299.763 254.532 301.469 C 252.342 307.596 231.666 316.112 229.105 321.119 C 227.334 327.268 230.724 331.577 231.782 336.302 C 228.097 338.035 220.777 337.99 217.061 340.321 C 214.246 342.085 214.446 346.622 211.261 347.913 C 204.913 345.627 191.227 339.133 184.05 343.447 L 176.466 351.486 L 175.128 350.593 C 172.746 349.543 172.09 348.127 172.005 344.787 C 176.341 344.148 180.195 342.371 183.157 340.321 C 187.052 328.148 179.406 322.391 172.897 316.653 L 166.652 305.042 L 159.514 301.469 C 156.633 296.981 155.361 291.461 151.039 288.518 L 128.734 280.034 C 135.193 270.361 129.189 256.53 119.366 253.239 C 110.698 250.332 101.219 253.677 95.277 255.472 L 95.277 250.113 L 101.522 231.357 C 108.053 196.895 79.503 183.252 72.526 159.905 C 68.355 145.954 70.403 129.229 67.173 113.461 C 63.586 95.937 51.81 78.659 38.177 71.036 L 39.961 64.337 C 35.781 60.193 39.288 63.726 36.839 58.979 L 28.363 54.066 C 27.386 52.762 27.221 49.851 26.579 48.707 C 22.702 47.944 20.94 47.89 17.657 48.261 C 18.585 45.193 18.348 43.13 17.211 40.222 L 14.534 41.562 C 13.66 35.498 8.106 28.861 2.342 24.222 C -0.816 21.681 -0.78 16.871 2.449 14.424 C 7.437 10.646 11.434 5.113 13.642 0.031 Z"/></svg>
    <svg class="farm" viewBox="0 0 181 119" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M 3.875 2.182 C 11.376 0.375 14.437 -0.227 18.264 0.074 C 22.091 0.375 23.928 2.182 25.459 2.182 C 26.99 2.182 27.755 0.224 30.204 2.182 C 32.654 4.14 34.95 4.743 37.399 6.249 C 39.848 7.755 40.308 8.207 42.91 10.165 C 45.512 12.122 45.206 12.725 47.655 14.231 C 55.156 16.038 59.136 20.255 64.494 10.165 C 69.852 0.074 79.343 6.249 82.404 6.249 C 85.466 6.249 96.794 6.249 105.825 6.249 C 114.857 6.249 113.326 10.165 121.439 10.165 C 129.552 10.165 142.411 8.056 147.156 6.249 C 151.902 4.442 154.198 -1.884 159.709 2.182 C 165.22 6.249 168.128 8.357 169.965 14.231 C 171.802 20.104 175.017 24.171 177.16 27.183 C 179.303 30.195 180.834 33.809 180.068 39.532 C 179.303 45.255 180.68 49.773 175.323 53.99 C 169.965 58.207 164.913 67.545 164.607 69.653 C 164.301 71.762 163.995 75.978 161.852 79.141 C 159.709 82.304 162.005 82.454 159.709 86.22 C 157.413 89.985 155.882 94.051 155.269 95.858 C 154.657 97.665 150.218 104.744 148.687 105.346 C 147.156 105.949 145.166 106.551 141.186 107.455 C 137.206 108.358 137.053 111.973 133.379 109.714 C 124.348 107.455 123.582 108.208 121.439 109.714 C 119.725 110.919 116.541 112.425 115.163 113.027 C 113.377 114.282 109.009 117.033 105.825 117.997 C 101.845 119.202 91.895 117.997 87.15 117.997 C 82.404 117.997 78.271 116.34 69.546 115.738 C 60.82 115.136 60.055 118.449 49.492 115.738 C 38.93 113.027 38.318 118.449 30.204 109.714 C 22.091 100.979 8.161 82.756 6.018 72.364 C 3.875 61.972 2.957 66.49 1.732 56.4 C 0.507 46.31 -0.717 46.159 0.507 38.478 C 1.732 30.797 -0.717 35.165 0.507 27.183 C 3.875 14.231 1.732 2.694 3.875 2.182 Z"/></svg>
    ${places.map(([name],i)=>'<div class="place p'+i+'"><b>'+name+'</b></div>').join('')}
  </div>`;
  function tour(root,time,w,h,small){
    const at=(a,b)=>ease(clamp((time-a)/(b-a)));
    const layer=root.querySelector('.wine-map');
    // The parent film clips the stationary mark during the curtain close.
    const active=time>1.55 && time<tourLength+(small?2.4:2.32);
    layer.style.visibility=active?'visible':'hidden';
    if(!active)return;
    const appear=at(1.69,2.38), zoom=at(2.52,4.27), out=at(4.34,4.95);
    layer.style.backgroundColor='rgba(0,0,0,'+(.2*at(1.55,2.12))+')';
    const logo=layer.querySelector('.estate-logo');
    const revealLogo=at(4.42,4.99);
    logo.style.opacity=revealLogo;
    logo.style.clipPath='inset(0 0 '+(100*(1-revealLogo))+'% 0)';
    logo.style.translate='0 '+(12*(1-revealLogo))+'px';
    const base=small?Math.min((w-48)/327,h/455):Math.min(w/1100,h/710);
    const end=small?Math.min(w/59,h/118):Math.min(w/116,h/60);
    const scale=base*Math.pow(end/base,zoom);
    const cx=w*(small?.5:.7-.2*zoom), cy=h*(small?.5:.53-.03*zoom)+30*(1-appear);
    const x=cx-164*scale,y=cy-(176-20*zoom)*scale;
    const border=layer.querySelector('.tuscany');
    border.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
    border.style.opacity=appear*(1-at(3.65,4.22));
    // Keep San Gimignano below the estate as the camera moves in.
    // The outline and the city share one reversible scroll timeline.
    const detail=at(3.12,4.27);
    const size=2+(Math.min(w*.20,h*.38)-2)*detail;
    const farm=layer.querySelector('.farm');
    const halfHeight=size*59.5/181;
    const farmY=(y+150*scale)*(1-detail)+h*.5*detail;
    const cityY=y+164*scale;
    const gap=Math.max(22,Math.min(w*.074,h*.14));
    const desiredY=Math.max(cityY,farmY+halfHeight+gap*at(2.62,3.32));
    // Follow the same map transform as Siena, then ease towards the estate.
    const labelY=small ? desiredY : cityY+(h*.5+halfHeight+gap-cityY)*detail;
    farm.style.width=size+'px';
    move(farm,cx-size/2,farmY-halfHeight,time<3.12 ? 0 : 1-out);
    places.forEach(([,px,py],i)=>{
      const label=layer.querySelector('.p'+i);
      const reveal=at(1.85+i*.055,2.28+i*.055);
      const fade=i===4?at(4.01,4.34):at(2.84,3.54);
      move(label,cx+(px-164)*scale,i===4?labelY:y+py*scale,reveal*(1-fade));
      label.style.fontSize=(small?(i>=5?16:12):(i===5?26:15)+zoom*3)+'px';
      label.querySelector('b').style.transform='translateY('+(105*(1-reveal-fade))+'%)';
    });
  }
  function filmTitle(el,enter,raw,h){
    const leave=ease(clamp((raw-1.55)/.6));
    el.style.clipPath='inset(0 0 '+(100*(1-enter))+'% 0)';
    move(el,0,44*(1-enter)-h*.85*leave,enter*(1-leave));
  }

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
    <h3><span>The Land We Tend.</span><span>The Harvest We Share.</span></h3>${mapMarkup}</div>`;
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
  // Boundaries in the 828 x 340 original follow the long pen strokes
  // between adjacent lines. Share the timing, but cache each canvas separately.
  const seams=[
    [[0,0],[828,0]],
    [[0,76],[116,76],[123,88],[138,88],[159,82],[168,76],[216,76],[220,82],[230,82],[248,76],[544,76],[550,86],[561,86],[575,76],[828,76]],
    [[0,141],[643,141],[650,155],[661,155],[682,149],[695,141],[741,141],[747,150],[752,150],[757,141],[828,141]],
    [[0,216],[124,216],[133,214],[135,216],[621,216],[624,220],[630,220],[633,217],[670,216],[828,216]],
    [[0,288],[828,288]],[[0,340],[828,340]]
  ];
  const strokes=[[0,828],[65,777],[27,780],[60,782],[309,497]];
  const cuesInk=[0,.265,.49,.727,.94,1];
  let lastFrame=-1;
  function write(t,canvas=ink){
    if(!original.naturalWidth || canvas.inkProgress===t)return;
    if(canvas.width!==original.naturalWidth || canvas.height!==original.naturalHeight){
      canvas.width=original.naturalWidth;
      canvas.height=original.naturalHeight;
    }
    canvas.inkProgress=t;
    const c=canvas.getContext('2d');
    c.clearRect(0,0,canvas.width,canvas.height);
    if(t<=0)return;
    if(t>=1){c.drawImage(original,0,0);return}
    const i=cuesInk.findIndex(end=>end>t)-1;
    const progress=(t-cuesInk[i])/(cuesInk[i+1]-cuesInk[i]);
    const [start,end]=strokes[i];
    const x=start-16+(end-start+32)*progress;
    const top=seams[i],bottom=seams[i+1];
    // Clip the completed lines and the advancing nib as a single shape.
    const tip=y=>x+(top[0][1]+bottom[0][1]-2*y)*.14;

    const outline=[[0,0],[828,0],top.at(-1)];
    function trace(points,upper){
      const path=points.slice().reverse();
      const dist=path.map(([px,py])=>[px-tip(py),py]);
      for(let j=0;j<path.length;j++){
        const [d,y]=dist[j];
        if(j && (dist[j-1][0]>0)!==(d>0)){
          const [old,prevY]=dist[j-1];
          const cut=prevY+(y-prevY)*old/(old-d);
          outline.push([tip(cut),cut]);
        }
        if(upper ? d>0 : d<=0)outline.push(path[j]);
      }
    }
    trace(top,true);
    trace(bottom,false);
    c.save();
    c.beginPath();
    for(const [px,py] of outline)c.lineTo(px,py);
    c.closePath();c.clip();c.drawImage(original,0,0);c.restore();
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
  
  const variety=cards[1].querySelector('.layout238'), oldVariety=variety.innerHTML;
  let p=0,target=0,raf=0,previous=0,wasFilmVisible=false;
  const titleStart=.36, recordDelay=660, recordCatchup=320;
  let titleStartedAt=null;
  function recordFollow(now){
    if(p<=titleStart){titleStartedAt=null;return 0}
    if(reducedMotion.matches)return 1;
    if(titleStartedAt===null)titleStartedAt=now;
    return ease(clamp((now-titleStartedAt-recordDelay)/recordCatchup));
  }
  function render(now=performance.now()){
    const w=innerWidth,h=innerHeight,u=Math.min(w/1728,h/900);
    const step=(a,b)=>ease(clamp((p-a)/(b-a)));
    const harvestStart=.19, photoSpeed=.72, photoHeight=.5544;
    const filmStart=harvestStart+photoHeight/photoSpeed;
    // Stretch only the ascent. Keep expansion and subsequent cues at their original pace.
    const ascent=1.19, elapsed=p-filmStart;
    const rawFilm=elapsed<0 ? elapsed : elapsed<ascent ? .42*elapsed/ascent : elapsed-ascent+.42;
    const filmTime=afterTour(rawFilm);
    tour(film,rawFilm,w,h,false);
    const filmStep=(a,b)=>ease(clamp((filmTime-a)/(b-a)));
    const up=step(.59,1.43), tilt=filmStep(1.95,2.97), back=filmStep(5.16,6.14);
    const finish=filmStep(5.26,6.53), shrink=filmStep(5.55,6.25);
    const retract=filmStep(1.62,2.32);
    // #F5F4F2 to #E4ACAC under the full film, then #F5F4F2 with the side cards.
    const rose=filmStep(1.14,1.34);
    pin.style.background='rgb('+(245-17*rose+17*finish)+','+(244-72*rose+72*finish)+','+(242-70*rose+70*finish)+')';
    const titleTravel=h*Math.max(0,p-titleStart);
    move(get('h2'),0,-titleTravel);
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
    // The full record fades in before the desktop scene pins.
    write(1);
    const record=get('.record');
    const recordBottom=h*.4+record.offsetHeight+97;
    const photoTop=h*(1-photoSpeed*(p-harvestStart));
    const recordTravel=recordFollow(now)*Math.max(titleTravel*photoSpeed,h*.68*up,recordBottom-photoTop);
    move(record,0,-recordTravel,step(-.52,-.08));
    [...get('.archive').children].forEach((el,i)=>{
      const t=step(.34+i*.14,i===0 ? .63 : copyReady);
      move(el,0,42*(1-t)-h*archiveTravel,t);
    });
    // Keep the photo clear of the caption during the delayed departure.
    move(get('.harvest'),0,Math.max(photoTop,recordBottom-recordTravel));
    // Lock the pivot until the final card alignment. Axial spin follows the film.
    spin(filmStep(2.34,5.07));
    const wide=w>1024;
    const x=wide?0:92*u*finish;
    const y=h*.576*(1-step(-.24,w>1024?.70:.35))+(wide?-32*Math.min(1,u):96*u)*finish;
    const baseHeight=Math.min(w<=1024?w*.45:500,h*.82444);
    const scale=1+(Math.min(wide?400:500,(wide?400:500)*u)/baseHeight-1)*shrink;
    bottle.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) rotate('+(22*tilt*(1-back))+'deg) scale('+scale+')';
    const centered=.42;
    const center=filmStep(0,centered), full=filmStep(centered,1.13);
    const width=w*(.70544+.29456*full),height=h-(h-Math.min(h*.8,w*.397))*(1-full);
    film.style.width=width+'px';film.style.height=height+'px';
    move(film,(w-width)/2,h*(1-center)+(h-height)/2*center);
    film.style.clipPath='inset(0 0 '+(100*retract)+'% 0)';
    film.style.visibility=center>0&&retract<1?'visible':'hidden';
    if(center>0 && retract<1 || wasFilmVisible) window.dispatchEvent(new Event('wine-film-change'));
    wasFilmVisible=center>0 && retract<1;
    video.style.filter='brightness('+(1-.28*full)+')';
    if(filmTime>-.62&&filmTime<2.33){if(video.paused)video.play().catch(()=>{})}else if(!video.paused)video.pause();
    get('h3').querySelectorAll('span').forEach((el,i)=>{
      const t=filmStep(1.03+i*.08,1.38+i*.08);
      filmTitle(el,t,rawFilm,h);
    });
    const text=get('.estate-words');
    const ascentText=filmStep(2.36,3.9);
    move(get('.art-title'),0,-h*ascentText,filmStep(1.8,2.28)*(1-back));
    const travel=clamp((filmTime-2.34)/2.73);
    move(text,0,(h+text.offsetHeight)*(.5-travel),travel>0&&travel<1?1:0);
    [...text.children].forEach((line,i)=>line.style.setProperty('--fill',100*clamp((filmTime-2.54)*5/2.16-i)+'%'));
    stage.inert=filmTime<6.1;
    stage.style.visibility=filmTime>5.26?'visible':'hidden';
    cards.forEach((card,i)=>{
      const t=wide?filmStep(5.26+i*.065,6.31+i*.065):i===1?filmStep(6.12,6.56):finish;
      if(wide&&i!==1)card.turnFrame=36*(1-t);
      else delete card.turnFrame;
      card.style.translate='0 '+((1-t)*(wide?(i===1?54*u:h*.92):(i===1?40:600)*u))+'px';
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
    render(now);
    const following=titleStartedAt!==null && now-titleStartedAt<recordDelay+recordCatchup;
    if(target!==p||following)raf=requestAnimationFrame(tick);
  }
  function update(){
    if(!desktop.matches)return;
    const end=8.33+tourLength;
    target=reducedMotion.matches?end:Math.max(-1,Math.min(end,-section.getBoundingClientRect().top*end/Math.max(1,section.offsetHeight-pin.offsetHeight)));
    if(!raf&&target!==p){previous=performance.now();raf=requestAnimationFrame(tick)}
  }
  // Mobile and tablet keep the editorial opening in normal flow, followed by one sticky scene.
  const mobile=document.createElement('div');
  mobile.className='cellar';
  const wines=[
    ['YULUS','Toscana<br>Syrah','2020','Le uve selezionate del Syrah, leggermente surmature, rendono questo vino avvolgente e raffinato.','yulus-syrah-rosso-toscana'],
    ['ANTALIS','Vernaccia di San Gimignano<br>Selezione','2024','Le uve sono raccolte e selezionate dal nostro singolo vigneto più vecchio, di circa 40 anni.','antalis-vernaccia-di-san-gimignano-riserva'],
    ['OSTREA','Vernaccia di San Gimignano<br>Selezione','2024','Le uve sono raccolte e selezionate dal nostro singolo vigneto più vecchio, di circa 40 anni.','ostrea-vernaccia-di-san-gimignano-selezione']
  ];
  mobile.innerHTML=`
    <div class="cellar-opening">
      <header><h2><span>Written</span><span>in Wine.</span></h2>
    <strong>An ancient manuscript. A familiar name.<br class="tablet-break"> And a vineyard already part of our story.</strong>
    <p>In 1536, a handwritten record named Giomo Giomi’s farm: La Mormoraia. It recorded vineyards and fifty barrels of wine.</p>
    <p>The handwriting has faded. The vineyards remain.</p></header>
    <picture class="cellar-landscape">
      <source srcset="assets/wine-16-desktop.webp">
      <img class="cellar-square cellar-bw" src="assets/wine-16-mobile.webp" alt="">
    </picture>
    <div class="cellar-parallax" aria-hidden="true"><img src="assets/yulus.png" alt=""></div>
    <canvas class="cellar-ink" width="828" height="340" role="img" aria-label="Original handwritten record of La Mormoraia"></canvas>
    ${transcript}
      <div class="cellar-cover"><img class="cellar-square" src="assets/wine-vineyard.jpg" alt=""></div>
    </div>
    <div class="cellar-run"><div class="cellar-film-track">
      <div class="cellar-film"><video muted playsinline loop preload="none"></video>
        <h3><span>The Land<br>We Tend.</span><span>The Harvest<br>We Share.</span></h3>${mapMarkup}</div>
    </div><div class="cellar-view">
      <div class="art-title">The Art<br><em>of Wine</em></div>
      <p class="cellar-line"></p>
      <canvas class="cellar-spin" width="438" height="1000" aria-hidden="true"></canvas>
      ${wines.map(([title,type,year,copy,url])=>`<article class="cellar-card" inert>
      <div><h4>${title}</h4><label>${type}</label></div>
      <small>${year}</small>
      <div><p lang="it">${copy}</p><a aria-disabled="true" aria-label="Explore ${title}">Explore</a></div></article>`).join('')}
    </div></div>`;
  section.append(mobile);
  const one=s=>mobile.querySelector(s), all=s=>Array.from(mobile.querySelectorAll(s));
  const run=one('.cellar-run'), view=one('.cellar-view'), opening=one('.cellar-opening');
  // One native sticky layer for the transcript and photograph, in both directions.
  new ResizeObserver(([entry])=>{
    opening.style.setProperty('--opening-height',entry.contentRect.height+'px');
  }).observe(opening);
  const movie=one('video'), screen=one('.cellar-film'), line=one('.cellar-line');
  const pen=one('.cellar-ink'), glass=one('.cellar-spin'), brush=glass.getContext('2d');
  const details=all('article'), intro=all('header strong,header p'), headlines=all('h3 span');
  const openingBottle=one('.cellar-parallax img');
  const mobileCopy=intro[1].textContent;
  const tabletCopy='Long before our time, a handwritten record described a property belonging to Giomo Giomi. Its name was La Mormoraia. Among its fields and woodland,<br> over half a hectare was already dedicated to growing grapes.';
  function syncCopy(){
    intro[1].innerHTML=tablet.matches ? tabletCopy : mobileCopy;
  }
  const words=get('.estate-words').textContent.trim().split(/\s+/).map(word=>{
    const span=document.createElement('span');span.textContent=word;line.append(span,' ');return span;
  });
  const sheets=[null,new Image(),new Image()];
  const stills=[front,new Image(),new Image()];
  let lastView='', pending=0, unit=1, progress=0, snap=0, settling=0;
  movie.muted=true;
  let penProgress=0;
  revealOppositeTitle(get('h2'));
  const wineHeading=mobile.querySelector('h2');
  revealOppositeTitle(wineHeading);
  // Tablet plays once. A return from below must show the finished heading.
  const once=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!tablet.matches || !entry.isIntersecting)continue;
      const fromBelow=entry.boundingClientRect.top < 0;
      if(!fromBelow && entry.intersectionRatio<.8)continue;
      wineHeading.classList.add(fromBelow ? 'wine-read' : 'wine-enter');
      once.disconnect();
    }
  },{rootMargin:'0px 0px -5% 0px',threshold:[0,.8]});
  function observeWineHeading(){
    once.disconnect();
    if(tablet.matches && !wineHeading.matches('.wine-read,.wine-enter'))once.observe(wineHeading);
  }
  tablet.addEventListener('change',observeWineHeading);
  observeWineHeading();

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
  // Wait for the opening curtain to clear before consuming any one-shot cues.
  let openingReady=false;
  function enableOpening(){
    const curtain=document.querySelector('.site-opening');
    if(curtain?.isConnected && curtain.getAnimations().length){
      Promise.allSettled(curtain.getAnimations().map(a=>a.finished)).then(startOpening);
    }else startOpening();
  }
  function startOpening(){
    openingReady=true;
    scheduleMobile();
  }
  if(document.documentElement.hasAttribute('data-site-opening')){
    addEventListener('site-opening-reveal',enableOpening,{once:true});
  }else requestAnimationFrame(enableOpening);

  const firstPhoto=one('.cellar-bw'), secondPhoto=one('.cellar-cover img');
  const translation=one('.transcript');
  const bottleIntro=new Image(66,250);
  bottleIntro.className='cellar-bottle';
  bottleIntro.alt='Yulus';
  const copyHeader=one('header'), landscape=one('.cellar-landscape');
  const parallax=one('.cellar-parallax');
  const cover=one('.cellar-cover');
  const collage=document.createElement('div');
  collage.className='cellar-collage';
  const phoneCues=[wineHeading,...intro,secondPhoto,bottleIntro,firstPhoto,pen,translation];
  const tabletCues=[wineHeading,...intro,firstPhoto,pen,translation,secondPhoto];
  const intervals=[0,500,180,160,260,300,260,280,0];
  const tabletIntervals=[0,220,220,220,200,280,0,230];
  let cues, cue=0, eligible=0, lastCue=-Infinity, inkTarget=0, inkTime=0;
  function arrangeOpening(){
    syncCopy();
    if(tablet.matches){
      bottleIntro.remove();
      copyHeader.prepend(wineHeading);
      opening.prepend(copyHeader,landscape,parallax,pen,translation,cover);
      collage.remove();
      cues=tabletCues;
    }else{
      collage.append(cover,bottleIntro,landscape);
      opening.prepend(wineHeading,copyHeader,collage,pen,translation);
      cues=phoneCues;
    }
    cue=eligible=0;
    lastCue=-Infinity;
    scheduleMobile();
  }
  tablet.addEventListener('change',arrangeOpening);
  arrangeOpening();
  function revealOpening(h,quiet){
    if(!openingReady||document.hidden)return;
    if(!tablet.matches&&!quiet){
      const center=collage.getBoundingClientRect().top+collage.offsetHeight/2;
      const phase=Math.max(-1,Math.min(1,(center-h/2)/h));
      secondPhoto.style.setProperty('--drift',(-24*phase)+'px');
      bottleIntro.style.setProperty('--drift',(54*phase)+'px');
      firstPhoto.style.setProperty('--drift',(-12*phase)+'px');
    }
    if(cue===cues.length){write(1,pen);return}
    const now=performance.now();
    const top=mobile.getBoundingClientRect().top;
    const edge=h-top-Math.min(96,h*.14);
    // Keep progress monotonic. A reverse scroll never removes or restarts a cue.
    while(eligible<cues.length && (quiet||edge>=cues[eligible].offsetTop))eligible++;
    if(quiet||edge>=(tablet.matches?secondPhoto:translation).offsetTop)inkTarget=1;
    else inkTarget=Math.max(inkTarget,ease(clamp((edge-pen.offsetTop)/Math.min(h*.22,160))));
    while(cue<eligible){
      const item=cues[cue];
      const skip=quiet||top+item.offsetTop+item.offsetHeight<0;
      if(!skip&&now-lastCue<(tablet.matches ? tabletIntervals : intervals)[cue]){scheduleMobile();break}
      if(item===pen){
        if(!original.naturalWidth&&!original.complete)return;
        const dt=inkTime?Math.min(48,now-inkTime):16;
        inkTime=now;
        penProgress=skip?1:Math.min(inkTarget,penProgress+dt/640);
        write(penProgress,pen);
        if(penProgress<1){
          if(penProgress<inkTarget)scheduleMobile();
          break;
        }
      }else if(item===translation){
        translation.style.opacity=1;
      }else item.classList.add('entered');
      lastCue=skip?-Infinity:now;
      cue++;
    }
  }
  document.addEventListener('visibilitychange',scheduleMobile);
  let smoothTour=null,lastTourTime=0, filmTravel=0, filmPlaying=false, openingPhase=false;
  // The film travels one stable viewport before pinning. Later beats use svh.
  const mobileTime=distance=>distance<filmTravel ? distance/filmTravel : 1+(distance-filmTravel)/unit;
  function playFilm(active){
    if(active===filmPlaying&&(!active||!movie.paused))return;
    filmPlaying=active;
    if(active)movie.play().catch(()=>{filmPlaying=false});
    else movie.pause();
  }
  function mobileFrame(){
    pending=0;
    if(desktop.matches)return;
    const rect=run.getBoundingClientRect(), h=view.offsetHeight;
    if(!h)return;
    filmTravel=screen.offsetHeight;
    if(!filmTravel)return;
    unit=(rect.height-h-filmTravel)/(5.5+tourLength);
    const native=mobileTime(-rect.top), now=performance.now();
    // Ease just the map, preserving native scroll and exact snap destinations.
    let raw=native;
    if(native>1.46&&native<1.75+tourLength&&!reducedMotion.matches&&smoothTour!==null&&Math.abs(native-smoothTour)<1.2){
      raw=smoothTour+(native-smoothTour)*(1-Math.exp(-Math.min(50,now-lastTourTime)/110));
      if(Math.abs(raw-native)>.0005)scheduleMobile();else raw=native;
    }
    smoothTour=raw;lastTourTime=now;
    progress=afterTour(raw);
    if(raw>=1)tour(screen,raw,innerWidth,filmTravel,true);
    const t=progress, quiet=reducedMotion.matches;
    document.documentElement.classList.toggle("wine-fullscreen",rect.top<=0 && rect.bottom>=h*.88);
    if(rect.top>h*4||rect.bottom<-h){playFilm(false);return}
    const step=(a,b)=>ease(clamp((t-a)/(b-a)));
    revealOpening(h,quiet);
    // Keep the decorative still behind the film. The spin canvas has its own clock.
    if(tablet.matches){
      const offset=quiet ? 0 : Math.max(-96,Math.min(96,(rect.top-h*.55)*.22));
      openingBottle.style.transform='translate3d(0,'+offset+'px,0)';
    }
    if(!quiet&&t>-2.25&&movie.preload==='none'){
      movie.preload='auto';
      movie.load();
    }
    const filmAtEdge=tablet.matches ? t>-.85 : rect.top+filmTravel<=h;
    playFilm(!quiet&&filmAtEdge&&t<2.4);
    if(t<1){
      if(!openingPhase){
        openingPhase=true;
        view.style.background='transparent';
        view.style.setProperty('--under-film','hidden');
        view.style.visibility='hidden';
        view.style.opacity=0;
        screen.style.clipPath='none';
        screen.style.visibility='visible';
        screen.querySelector('.wine-map').style.visibility='hidden';
        headlines.forEach((el,i)=>filmTitle(el,0,raw,filmTravel));
      }
      return;
    }
    openingPhase=false;
    view.style.visibility='visible';
    view.style.opacity=1;
    view.style.setProperty('--under-film','visible');
    const leaving=step(1.67,2.4);
    screen.style.clipPath=leaving?'inset(0 0 '+(100*leaving)+'% 0)':'none';
    screen.style.visibility=t<2.4?'visible':'hidden';
    headlines.forEach((el,i)=>{
      const f=step(1+.09*i,1.32+.09*i);
      filmTitle(el,f,raw,filmTravel);
    });
    const rise=step(2.5,3.55), exit=step(3.64,4.12), card=step(4.13,4.5);
    const portrait=tablet.matches;
    const ratio=h/1133;
    const lineTop=portrait
      ? Math.max(6,Math.min(333*ratio,505*ratio-line.offsetHeight-16))
      : Math.min(h*.121,Math.max(6,h*.41-line.offsetHeight-12));
    move(one('.art-title'),0,-h*rise,step(1.85,2.38)*(1-exit));
    move(line,0,h*(1-rise)+lineTop*rise-(lineTop+line.offsetHeight+12)*exit, rise>0?1:0);
    const lit=clamp((t-2.52)/1.1)*words.length;
    words.forEach((word,i)=>word.style.setProperty('--lit',100*clamp(lit-i)+'%'));
    const pos=clamp((t-4.5)/2)*2, index=Math.min(1,Math.floor(pos)), angle=ease(pos-index);
    const colors=[[228,172,172],[231,237,232],[245,244,242]];
    view.style.background='rgb('+colors[index].map((x,i)=>Math.round(x+(colors[index+1][i]-x)*angle)).join(',')+')';
    const lean=step(2.42,2.94)*(1-exit);
    let bh=Math.min(300,h*.4)-Math.min(100,h*.1333)*rise+Math.min(47,h*.06266)*exit;
    let shift=h*(.055*rise-.073*exit);
    if(portrait){
      const large=Math.min(500*ratio,540);
      const initial=Math.min(300,h*.265);
      bh=initial+(large-initial)*step(2.4,2.95);
      shift=ratio*(104*step(2.4,2.95)+96*rise-86*exit-103*card);
    }
    glass.style.height=bh+'px';
    glass.style.transform='translate(-50%,-50%) translateY('+shift+'px) rotate('+(quiet?0:15*lean)+'deg)';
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
    if(!tablet.matches&&!bottleIntro.src)bottleIntro.src='assets/yulus.png';
    const filmSrc=tablet.matches?'assets/WineVid.mp4':'assets/wine-portrait.mp4';
    if(movie.getAttribute('src')!==filmSrc){
      filmPlaying=false;
      movie.src=filmSrc;
    }
    if(!stills[1].src){
      for(const img of [front,original,atlas,...sheets.slice(1),...stills.slice(1)]){
        img.addEventListener('load',()=>{lastView='';lastFrame=-1;scheduleMobile()});
      }
      stills[1].src='assets/d76cb.png';stills[2].src='assets/e5335.png';
      sheets[1].src='assets/spin-antalis.webp';sheets[2].src='assets/spin-ostrea.webp';
    }
    if(!front.src){
      front.src='assets/yulus.png';original.src='assets/manuscript-1536.webp';atlas.src='assets/yulus-spin.webp';
    }
    scheduleMobile();
  }
  // Only capture vertical gestures between wines. Both outer edges stay native.
  function goToWine(i){
    cancelAnimationFrame(snap);
    clearTimeout(settling);
    const start=scrollY, distance=run.getBoundingClientRect().top+filmTravel+(3.5+i+tourLength)*unit;
    snap=0;
    if(Math.abs(distance)<1)return;
    const began=performance.now();
    function glide(now){
      const f=reducedMotion.matches?1:clamp((now-began)/830);
      scrollTo({top:start+distance*(1-Math.cos(Math.PI*f))/2,behavior:'instant'});
      snap=f<1?requestAnimationFrame(glide):0;
    }
    snap=requestAnimationFrame(glide);
  }
  function changeWine(direction,from=progress){
    if(desktop.matches||from<4.13||from>6.54)return false;
    if(snap)return true;
    const next=Math.round(from-4.5)+direction;
    if(next<0||next>2)return false;
    goToWine(next);return true;
  }
  let touch=null, wheelStamp=0;
  view.addEventListener('touchstart',e=>{
    clearTimeout(settling);
    const start=e.touches[0];
    const from=afterTour(mobileTime(-run.getBoundingClientRect().top));
    touch=e.touches.length===1&&from>=4.13&&from<=6.54
      ?{y:start.clientY,x:start.clientX,from,used:false}:null;
  },{passive:true});
  view.addEventListener('touchmove',e=>{
    if(!touch||e.touches.length!==1)return;
    if(touch.used){if(e.cancelable)e.preventDefault();return}
    const dy=touch.y-e.touches[0].clientY;
    if(!dy||Math.abs(dy)<Math.abs(touch.x-e.touches[0].clientX))return;
    const dir=Math.sign(dy), index=Math.round(touch.from-4.5);
    // Leave the first and last cards in the native scroll direction.
    if(index+dir<0||index+dir>2){touch=null;return}
    if(e.cancelable)e.preventDefault();
    if(Math.abs(dy)>=4)touch.used=changeWine(dir,touch.from);
  },{passive:false});
  for(const type of ['touchend','touchcancel']){
    view.addEventListener(type,()=>{touch=null},{passive:true});
  }
  view.addEventListener('wheel',e=>{
    if(e.ctrlKey||!e.deltaY||!e.cancelable)return;
    const now=performance.now();
    if((wheelStamp&&now-wheelStamp<160)||changeWine(Math.sign(e.deltaY))){
      wheelStamp=now;e.preventDefault();
    }
  },{passive:false});
  addEventListener('scroll',()=>{
    scheduleMobile();
    if(desktop.matches||snap||touch)return;
    clearTimeout(settling);
    settling=setTimeout(()=>{
      if(!desktop.matches&&!snap&&progress>=4.37&&progress<6.5)
        goToWine(Math.max(0,Math.round(progress-4.5)));
    },160);
  },{passive:true});
  new ResizeObserver(scheduleMobile).observe(mobile);

  function setup(){
    cancelAnimationFrame(snap);snap=0;lastView="";
    cancelAnimationFrame(raf);raf=0;
    if(!desktop.matches){
      video.pause();name.textContent=oldName;
      variety.innerHTML=oldVariety;
      holders.forEach((holder,i)=>cards[i].append(holder));stage.inert=false;
      stage.style.visibility=pin.style.background='';
      cards.forEach(c=>{delete c.turnFrame;c.style.translate='';c.style.opacity=''});
      delete pin.wineAngle;pin.refreshBottles();initMobile();return;
    }
    document.documentElement.classList.remove("wine-fullscreen");playFilm(false);
    name.textContent='YULUS';
    if(innerWidth>1024){
      [1,0,2].forEach((index,i)=>{
        const card=cards[i], wine=wines[index];
        card.querySelector('.layout239').textContent=wine[3];
        if(i!==1)card.querySelector('.layout238').innerHTML=wine[1];
      });
    }
    variety.textContent='Toscana Syrah';
    if(holders[1].parentNode!==cards[0]){
      cards[0].append(holders[1]);cards[1].append(holders[2]);cards[2].append(holders[0]);
    }
    if(!front.src){
      front.onload=atlas.onload=()=>{lastFrame=-1;if(desktop.matches)render()};
      original.onload=()=>{if(desktop.matches)render()};
      front.src='assets/yulus.png';original.src='assets/manuscript-1536.webp';
      atlas.src='assets/yulus-spin.webp';
    }
    update();p=target;
    // Restoring an already-scrolled page should show its settled position.
    titleStartedAt=p>titleStart ? performance.now()-recordDelay-recordCatchup : null;
    render();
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
