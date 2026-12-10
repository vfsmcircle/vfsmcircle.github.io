(function () {
  'use strict';
  const content = window.VFSM_CONTENT || { brand: {}, resources: [], videos: [], gallery: [] };
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function safeURL(value) {
    if (!value || /[\x00-\x1f]/.test(value)) return '';
    if (/^https:\/\//i.test(value)) return value;
    if (/^[a-z0-9_][a-z0-9_./-]*$/i.test(value) && !value.includes('..')) return value;
    return '';
  }
  const paths = {
    video: '<path d="m9 5 11 7-11 7z"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',
    hardware: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/>',
    software: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 22h8m-4-5v5"/>',
    bench: '<path d="M2 12h4l3-8 5 16 3-8h5"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name] || paths.image)+'</svg>';
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('#main-nav');
  if (menu && nav) {
    function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); }
    menu.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
    document.addEventListener('click', event => { if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 700) closeMenu(); });
  }
  document.querySelectorAll('[data-demo-state]').forEach(button => button.addEventListener('click', function () {
    const active = this.dataset.demoState === 'active';
    document.querySelectorAll('[data-demo-state]').forEach(b => b.setAttribute('aria-pressed', String(b === this)));
    document.querySelectorAll('[data-demo-byte]').forEach(byte => { byte.textContent = active ? '01' : '00'; byte.classList.toggle('changed', active); });
    document.querySelector('#demo-result').textContent = active ? 'ID 0x123 · first byte: 00 → 01 (synthetic)' : 'Select Function active to reveal a change.';
  }));
  function resourceArt(kind) {
    if (kind === 'compare') return '<svg viewBox="0 0 330 140" fill="none" aria-hidden="true"><rect x="40" y="40" width="95" height="65" rx="5" stroke="#5f7fab"/><rect x="194" y="40" width="95" height="65" rx="5" stroke="#5f7fab"/><path d="M57 57h58m-58 15h44m-44 15h52m117-30h58m-58 15h44m-44 15h52M135 73h59" stroke="#6d91b5"/><rect x="226" y="65" width="35" height="13" rx="2" fill="#78c7c3"/></svg>';
    return '<svg viewBox="0 0 500 230" fill="none" aria-hidden="true"><circle cx="250" cy="115" r="77" stroke="#acc6cd"/><circle cx="250" cy="115" r="53" stroke="#c5d7db"/><path d="M250 38V18M327 115h24M250 192v20M173 115h-24" stroke="#6f9b9d"/><path d="m250 72 32 13v29c0 26-32 43-32 43s-32-17-32-43V85Z" stroke="#176e68" stroke-width="2.5" fill="#d2e9e5"/><path d="m235 114 10 10 22-24" stroke="#176e68" stroke-width="3"/><circle cx="250" cy="33" r="7" fill="#318e85"/><circle cx="330" cy="115" r="7" fill="#5a829d"/><circle cx="250" cy="195" r="7" fill="#318e85"/><circle cx="170" cy="115" r="7" fill="#5a829d"/><path d="M83 77h61M356 77h61M83 153h61M356 153h61" stroke="#b4cbd2"/></svg>';
  }
  function resourceCard(resource, featured) {
    const url = safeURL(resource.url);
    if (!url) return '';
    return '<a class="lesson-card'+(featured ? ' featured-resource' : '')+'" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer"><div class="lesson-art '+escape(resource.art || 'observe')+'"><span class="art-tag">VFSM / PEER LEARNING</span>'+resourceArt(resource.art)+'</div><div class="lesson-body"><div class="lesson-meta"><span>'+escape(resource.category)+'</span><span>'+escape(resource.type || 'LinkedIn post')+'</span></div><h3>'+escape(resource.title)+'</h3><p>'+escape(resource.description)+'</p><div class="lesson-bottom"><span>Open on LinkedIn</span><span>External resource</span></div></div></a>';
  }
  const featured = document.querySelector('#featured-lessons');
  if (featured) featured.innerHTML = (content.resources || []).slice(0,1).map(resource => resourceCard(resource,true)).join('');
  const grid = document.querySelector('#lesson-grid');
  if (grid) {
    let category = 'all';
    const query = new URLSearchParams(window.location.search).get('topic');
    const filters = Array.from(document.querySelectorAll('[data-filter]'));
    if (query && filters.some(button => button.dataset.filter === query)) category = query;
    const search = document.querySelector('#lesson-search');
    function renderResources() {
      const term = search.value.trim().toLowerCase();
      const items = (content.resources || []).filter(item => (category === 'all' || item.category === category) && (item.title+' '+item.description+' '+item.category).toLowerCase().includes(term));
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
      grid.innerHTML = items.length ? items.map(item => resourceCard(item,false)).join('') : '<div class="empty-state"><h3>No matching resources yet.</h3><p>Try another topic or search term. Selected LinkedIn lesson links will be added to this collection.</p></div>';
      document.querySelector('#lesson-count').textContent = items.length+' '+(items.length === 1 ? 'resource' : 'resources');
    }
    filters.forEach(button => button.addEventListener('click', () => { category = button.dataset.filter; renderResources(); }));
    search.addEventListener('input', renderResources);
    renderResources();
  }
  const videoGrid = document.querySelector('#video-grid');
  if (videoGrid) {
    if (!content.videos.length) {
      const planned = [ ['CANova in practice','Product walkthroughs, from live monitoring to file comparison.'], ['From a question to a test','Bench demonstrations with the conditions and observations explained.'], ['VFSM learning clips','Selected teaching videos and linked lessons from the community.'] ];
      videoGrid.innerHTML = planned.map(item => '<article class="media-card"><div class="media-placeholder">'+icon('video')+'<span>VIDEO NOT YET PUBLISHED</span></div><div class="media-body"><span class="pill">PLANNED COLLECTION</span><h3>'+item[0]+'</h3><p>'+item[1]+'</p></div></article>').join('');
    } else {
      videoGrid.innerHTML = content.videos.map(item => {
        const src = safeURL(item.src), url = safeURL(item.url), poster = safeURL(item.poster);
        const visual = src ? '<video controls preload="metadata"'+(poster ? ' poster="'+escape(poster)+'"' : '')+' aria-label="'+escape(item.title)+'"><source src="'+escape(src)+'" type="video/mp4">Your browser does not support this video.</video>' : (poster ? '<img src="'+escape(poster)+'" alt="'+escape(item.title)+'" loading="lazy">' : '<div class="media-placeholder">'+icon('video')+'</div>');
        return '<article class="media-card">'+visual+'<div class="media-body"><span class="pill">'+escape(item.category || 'VFSM media')+'</span><h3>'+escape(item.title)+'</h3><p>'+escape(item.description)+'</p>'+(url ? '<a class="text-link" style="display:inline-block;margin-top:15px" href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">Watch on the source platform</a>' : '')+'</div></article>';
      }).join('');
    }
  }
  const gallery = document.querySelector('#gallery-grid');
  if (gallery) {
    let category = 'all';
    const buttons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
    const dialog = document.querySelector('#lightbox');
    const image = document.querySelector('#lightbox-image');
    const caption = document.querySelector('#lightbox-caption');
    function renderGallery() {
      const items = (content.gallery || []).filter(item => (category === 'all' || item.category === category) && safeURL(item.src));
      buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.galleryFilter === category)));
      if (!items.length) {
        const categories = category === 'all' ? ['Hardware','Software','Test bench'] : [category];
        gallery.innerHTML = categories.map(name => '<div class="gallery-empty">'+icon({'Hardware':'hardware','Software':'software','Test bench':'bench'}[name])+'<span>'+escape(name)+' images pending</span></div>').join('');
        document.querySelector('#gallery-note').textContent = 'Official images have not been published in this category yet.';
      } else {
        gallery.innerHTML = items.map((item,index) => '<article class="media-card"><button class="gallery-button" data-image-index="'+index+'" aria-label="Enlarge '+escape(item.title)+'"><img src="'+escape(safeURL(item.src))+'" alt="'+escape(item.alt || item.title)+'" loading="lazy"></button><div class="media-body"><span class="pill">'+escape(item.category)+'</span><h3>'+escape(item.title)+'</h3><p>'+escape(item.caption || '')+'</p></div></article>').join('');
        document.querySelector('#gallery-note').textContent = items.length+' '+(items.length === 1 ? 'image' : 'images')+' · Select an image to enlarge it.';
        gallery.querySelectorAll('[data-image-index]').forEach(button => button.addEventListener('click', () => {
          const item = items[Number(button.dataset.imageIndex)];
          image.src = safeURL(item.src); image.alt = item.alt || item.title; caption.textContent = item.caption || item.title; dialog.showModal();
        }));
      }
    }
    buttons.forEach(button => button.addEventListener('click', () => { category = button.dataset.galleryFilter; renderGallery(); }));
    document.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close(); } });
    renderGallery();
  }
  const brand = content.brand || {};
  if (safeURL(brand.vfsmLogo)) document.querySelectorAll('[data-vfsm-logo]').forEach(el => { el.src = safeURL(brand.vfsmLogo); });
  if (safeURL(brand.canovaIcon)) document.querySelectorAll('[data-canova-icon]').forEach(el => { el.src = safeURL(brand.canovaIcon); });
  if (safeURL(brand.canovaLogo)) document.querySelectorAll('[data-canova-wordmark]').forEach(el => { el.innerHTML = '<img src="'+escape(safeURL(brand.canovaLogo))+'" alt="CANova" style="max-width:360px;max-height:120px;object-fit:contain">'; });
  if (safeURL(brand.canovaIcon)) document.querySelectorAll('.tiny-symbol').forEach(el => { el.innerHTML = '<img src="'+escape(safeURL(brand.canovaIcon))+'" alt="">'; });
  if (safeURL(brand.productImage)) document.querySelectorAll('[data-product-image]').forEach(el => { el.innerHTML = '<img src="'+escape(safeURL(brand.productImage))+'" alt="'+escape(brand.productImageAlt || 'CANova hardware')+'">'; el.style.borderStyle = 'solid'; });
  if (brand.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brand.contactEmail)) document.querySelectorAll('[data-contact-slot]').forEach(el => { el.innerHTML = '<span>CONTACT VFSM</span><a href="mailto:'+escape(brand.contactEmail)+'">'+escape(brand.contactEmail)+'</a>'; });
})();
