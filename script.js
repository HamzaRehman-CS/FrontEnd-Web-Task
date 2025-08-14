document.addEventListener('click', (e)=>{
  const btn = e.target.closest('[data-inc],[data-dec]');
  if(!btn) return;
  const wrap = btn.closest('[data-qty]');
  const out = wrap.querySelector('output');
  let v = parseInt(out.value,10);
  v += btn.hasAttribute('data-inc') ? 1 : -1;
  if(v < 1) v = 1;
  out.value = v;
});
