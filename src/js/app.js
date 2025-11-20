// Minimal DOM injector and behavior. Keeps markup modular by loading component fragments.

async function loadFragment(path){
  try {
    const res = await fetch(path);
    if(!res.ok) return '';
    return await res.text();
  } catch (e) {
    console.error('Failed to load fragment', path, e);
    return '';
  }
}

async function mount(){
  document.getElementById('header').innerHTML = await loadFragment('/src/components/header.html');
  document.getElementById('sidebar').innerHTML = await loadFragment('/src/components/sidebar.html');
  document.getElementById('main').innerHTML = (
    await loadFragment('/src/components/gallery.html')
  ) + (await loadFragment('/src/components/why.html')) + (await loadFragment('/src/components/footer.html'));

  // set year placeholders if present
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

  // fallback: close popovers on Esc
  window.addEventListener('keydown', e => { if(e.key === 'Escape') document.querySelectorAll('wa-popover').forEach(p => p.open = false); });
}

mount();
