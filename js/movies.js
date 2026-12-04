renderHeader('movies');
renderFooter();

let allMovies = [];

function posterHTML(url, title){
  return `<div class="poster">
      <span class="poster-fallback">${esc(title || 'STREAMFLIX')}</span>
      ${url ? `<img src="${esc(url)}" alt="Poster for ${esc(title || 'film')}" onerror="this.remove()">` : ''}
    </div>`;
}

function movieCardHTML(m){
  return `<a class="mcard" href="movie.html?id=${encodeURIComponent(m.id)}" aria-label="View ${esc(m.title)}">
    <div class="poster-wrap">${posterHTML(m.thumbnailUrl, m.title)}
      ${m.rating != null ? `<div class="stamp">${Number(m.rating).toFixed(1)}</div>` : ''}
      <span class="plan-tag">${esc(m.requiredPlan || 'FREE')}</span>
    </div>
    <div class="mcard-info">
      <h3>${esc(m.title)}</h3>
      <p>${esc(m.genre || '')} ${m.releaseYear ? '· ' + m.releaseYear : ''}</p>
    </div>
  </a>`;
}

function renderHero(movie){
  const el = document.getElementById('hero');
  if (!movie){ el.innerHTML = ''; return; }
  el.innerHTML = `
    <div class="hero">
      ${movie.bannerUrl ? `<img class="hero-bg" src="${esc(movie.bannerUrl)}" alt="" onerror="this.remove()">` : ''}
      <div class="hero-fade"></div>
      <div class="hero-content">
        <span class="hero-eyebrow">Featured · ${esc(movie.requiredPlan || 'FREE')}</span>
        <h1 class="hero-title heading-1">${esc(movie.title)}</h1>
        <div class="hero-meta">${esc(movie.genre||'')} ${movie.releaseYear ? '· '+movie.releaseYear:''} ${movie.language ? '· '+esc(movie.language):''} ${movie.duration ? '· '+movie.duration+' min':''}</div>
        <div class="hero-desc">${esc(movie.description || '')}</div>
        <div class="hero-actions">
          <a class="btn btn-gold" href="movie.html?id=${encodeURIComponent(movie.id)}">View details <span aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="#catalog">Browse catalog</a>
        </div>
      </div>
    </div>`;
}

function renderGrid(movies){
  const grid = document.getElementById('movieGrid');
  const count = document.getElementById('resultCount');
  if (count) count.textContent = `${movies.length} title${movies.length===1?'':'s'}`;
  grid.innerHTML = movies.length
    ? `<div class="grid">${movies.slice().reverse().map(movieCardHTML).join('')}</div>`
    : `<div class="empty">No titles match those filters. Clear a filter or try another search.</div>`;
}

function renderShelves(movies){
  const mount = document.getElementById('movieShelves');
  if (!mount) return;
  mount.hidden = movies.length === 0;
  const grouped = new Map();
  movies.forEach(movie => {
    const genres = (movie.genre || '').split(',').map(genre => genre.trim()).filter(Boolean);
    genres.forEach(genre => {
      if (!grouped.has(genre)) grouped.set(genre, []);
      grouped.get(genre).push(movie);
    });
  });
  mount.innerHTML = [...grouped.entries()].slice(0, 3).map(([genre, titles]) => `
    <section class="shelf" aria-label="${esc(genre)} films">
      <div class="shelf-head"><h3>${esc(genre)} stories</h3><span class="count">${titles.length} title${titles.length===1?'':'s'}</span></div>
      <div class="shelf-list">${titles.slice(0, 8).map(movieCardHTML).join('')}</div>
    </section>`).join('');
}

function populateGenreOptions(movies){
  const sel = document.getElementById('genreFilter');
  const current = sel.value;
  const genres = [...new Set(movies.map(m => m.genre).filter(Boolean))];
  sel.innerHTML = `<option value="">All genres</option>` + genres.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join('');
  sel.value = current;
}

async function loadAllMovies(){
  document.getElementById('movieGrid').innerHTML = `<div class="grid" aria-label="Loading titles">${Array.from({length:8}, () => '<div class="skeleton" aria-hidden="true"></div>').join('')}</div>`;
  try{
    allMovies = await apiRequest('/movies') || [];
    populateGenreOptions(allMovies);
    renderHero(allMovies[0]);
    renderGrid(allMovies);
    renderShelves(allMovies);
  }catch(err){
    showApiError(err);
    document.getElementById('movieGrid').innerHTML = `<div class="error-banner">The catalog could not load. Check the API connection in the admin settings, then try again.</div>`;
  }
}

async function runSearch(){
  const title = document.getElementById('searchInput').value.trim();
  if (!title) return loadAllMovies();
  try{
    const m = await apiRequest(`/movies/title/${encodeURIComponent(title)}`);
    renderGrid(m ? [m] : []);
    renderShelves([]);
    renderHero(m || null);
  }catch(err){
    renderGrid([]);
    showToast('No movie found with that title.', true);
  }
}

async function applyGenre(genre){
  renderShelves([]);
  if (!genre) return loadAllMovies();
  try{
    const list = await apiRequest(`/movies/genre/${encodeURIComponent(genre)}`) || [];
    renderGrid(list);
  }catch(err){ showApiError(err); renderGrid([]); }
}

async function applyPlan(plan){
  renderShelves([]);
  if (!plan) return loadAllMovies();
  try{
    const list = await apiRequest(`/movies/plan/${encodeURIComponent(plan)}`) || [];
    renderGrid(list);
  }catch(err){ showApiError(err); renderGrid([]); }
}

document.getElementById('searchForm').addEventListener('submit', (e) => { e.preventDefault(); runSearch(); });
document.getElementById('searchInput').addEventListener('input', () => {
  if (!document.getElementById('searchInput').value.trim()) loadAllMovies();
});
document.getElementById('genreFilter').addEventListener('change', (e) => {
  document.getElementById('planFilter').value = '';
  applyGenre(e.target.value);
});
document.getElementById('planFilter').addEventListener('change', (e) => {
  document.getElementById('genreFilter').value = '';
  applyPlan(e.target.value);
});
document.getElementById('clearFiltersBtn').addEventListener('click', () => {
  document.getElementById('searchInput').value = '';
  document.getElementById('genreFilter').value = '';
  document.getElementById('planFilter').value = '';
  loadAllMovies();
});

loadAllMovies();
