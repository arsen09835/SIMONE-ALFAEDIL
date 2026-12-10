(() => {
  const select=document.querySelector('#study-select');
  const frame=document.querySelector('#study-preview');
  const stage=document.querySelector('.review-stage');
  const canvas=document.querySelector('.review-canvas');
  const full=document.querySelector('#full-page');
  const switches=Array.from(document.querySelectorAll('[data-width]'));
  const query=new URLSearchParams(location.search);
  let study=Math.max(1,Math.min(6,Number(query.get('study'))||1));
  let width=query.get('view')==='mobile'?390:1440;
  function fit(){
    const height=width===390?844:900;
    const padding=innerWidth<=700?24:64;
    const verticalPadding=innerWidth<=700?40:56;
    const scale=Math.min(1,(stage.clientWidth-padding)/width,(stage.clientHeight-verticalPadding)/height);
    canvas.style.width=width*scale+'px';canvas.style.height=height*scale+'px';
    frame.style.width=width+'px';frame.style.height=height+'px';frame.style.transform=`scale(${scale})`;
  }
  function render(changePage=false){
    select.value=String(study);
    switches.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.width)===width)));
    if(changePage)frame.src=`version-${study}/`;
    full.href=`version-${study}/`;
    history.replaceState(null,'',`?study=${study}${width===390?'&view=mobile':''}`);
    fit();
  }
  select.addEventListener('change',()=>{study=Number(select.value);render(true);});
  switches.forEach(button=>button.addEventListener('click',()=>{width=Number(button.dataset.width);render();}));
  addEventListener('resize',fit,{passive:true});
  render(true);
})();
