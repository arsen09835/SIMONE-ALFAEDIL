(() => {
  const rows=Array.from(document.querySelectorAll('.service-row'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const task=Number(document.body.dataset.task);
  const baseDuration=task===2?240:task===3?280:260;
  const motion=new WeakMap();
  let active=rows.find(row=>row.classList.contains('is-open'))||null;

  // The mobile annotation follows the complete title, including wrapped lines.
  function measureTitles(){
    rows.forEach(row=>{
      const height=row.querySelector('.service-trigger > span').getBoundingClientRect().height;
      row.style.setProperty('--title-height',height+'px');
    });
  }
  const titleObserver=new ResizeObserver(measureTitles);
  rows.forEach(row=>titleObserver.observe(row.querySelector('.service-trigger > span')));
  measureTitles();

  function setOpen(row,opening){
    const button=row.querySelector('.service-trigger');
    const panel=row.querySelector('.service-panel');
    const previous=motion.get(panel);
    const currentHeight=panel.hidden?0:panel.getBoundingClientRect().height;
    previous?.cancel();
    panel.hidden=false;
    panel.inert=!opening;
    panel.style.height='auto';
    const targetHeight=opening?panel.scrollHeight:0;
    row.classList.toggle('is-open',opening);
    button.setAttribute('aria-expanded',String(opening));
    panel.setAttribute('aria-hidden',String(!opening));
    if(reduced.matches||!panel.animate){
      panel.hidden=!opening;
      panel.style.height=opening?'auto':'0px';
      return;
    }
    panel.style.height=targetHeight+'px';
    const animation=panel.animate([{height:currentHeight+'px'},{height:targetHeight+'px'}],{duration:baseDuration,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
    motion.set(panel,animation);
    animation.finished.then(()=>{
      if(motion.get(panel)!==animation)return;
      panel.hidden=!opening;
      panel.style.height=opening?'auto':'0px';
      animation.cancel();
      motion.delete(panel);
    }).catch(()=>{});
  }

  rows.forEach(row=>row.querySelector('.service-trigger').addEventListener('click',()=>{
    const button=row.querySelector('.service-trigger');
    const old=active;
    const opening=old!==row;
    const initialTop=button.getBoundingClientRect().top;
    const compensate=opening&&old&&rows.indexOf(old)<rows.indexOf(row);
    if(old&&old!==row)setOpen(old,false);
    setOpen(row,opening);
    active=opening?row:null;
    if(compensate){
      const start=performance.now();
      function retainPosition(){
        const difference=button.getBoundingClientRect().top-initialTop;
        if(Math.abs(difference)>.25)window.scrollBy({top:difference,behavior:'instant'});
        if(!reduced.matches&&performance.now()-start<baseDuration+40)requestAnimationFrame(retainPosition);
      }
      requestAnimationFrame(retainPosition);
    }
  }));

  const contact=window.STUDY_CONTACT_URL;
  if(typeof contact==='string'&&contact.trim())document.querySelectorAll('[data-contact]').forEach(a=>a.href=contact);

  const hero=document.querySelector('[data-cta="hero"]');
  const final=document.querySelector('[data-cta="final"]');
  const dock=document.querySelector('.mobile-contact');
  if (!hero || !final || !dock) return;
  const mobile=matchMedia('(max-width:767px)');
  const thumbnail=new URLSearchParams(location.search).has('thumbnail');
  let frame=0;
  function updateDock(){
    frame=0;
    const h=hero.getBoundingClientRect(),f=final.getBoundingClientRect();
    const show=!thumbnail&&mobile.matches&&h.bottom<0&&!(f.top<innerHeight&&f.bottom>0);
    if(!show&&dock.contains(document.activeElement))return;
    dock.hidden=!show;
    dock.inert=!show;
  }
  function scheduleDock(){if(!frame)frame=requestAnimationFrame(updateDock);}
  addEventListener('scroll',scheduleDock,{passive:true});
  addEventListener('resize',scheduleDock,{passive:true});
  mobile.addEventListener('change',scheduleDock);
  dock.addEventListener('focusout',scheduleDock);
  new IntersectionObserver(scheduleDock,{threshold:[0,1]}).observe(hero);
  new IntersectionObserver(scheduleDock,{threshold:[0,1]}).observe(final);
  updateDock();
})();
