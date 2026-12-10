(() => {
  const observer=new ResizeObserver(entries=>entries.forEach(entry=>{const frame=entry.target.querySelector('iframe');if(frame)frame.style.transform=`scale(${entry.contentRect.width/1440})`;}));
  document.querySelectorAll('.preview-window').forEach(el=>observer.observe(el));
})();
