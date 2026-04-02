const movies = [
{id:1,title:'Skyward Chase',year:2021,genre:'Action',rating:7.8,poster:'images/skyward-chase.jpg',desc:'A fast-paced aerial action about daring pilots.'},

{id:2,title:'Quiet Whispers',year:2019,genre:'Drama',rating:8.2,poster:'images/quiet-whispers.jpg',desc:'An intimate drama about family and reconciliation.'},

{id:3,title:'Laugh Track',year:2020,genre:'Comedy',rating:7.1,poster:'images/laugh-track.jpg',desc:'A goofy comedy about a struggling improv troupe.'},

{id:4,title:'Neon Paws',year:2022,genre:'Animation',rating:8.6,poster:'images/neon-paws.jpg',desc:'A colorful animated adventure for all ages.'},

{id:5,title:'Edge of Silence',year:2018,genre:'Thriller',rating:7.9,poster:'images/edge-of-silence.jpg',desc:'A tense thriller with unexpected twists.'},

{id:6,title:'City Lights',year:2016,genre:'Drama',rating:8.0,poster:'images/city-lights.jpg',desc:'A touching story set in a bustling city.'},

{id:7,title:'Rocket Road',year:2023,genre:'Action',rating:7.4,poster:'images/rocket-road.jpg',desc:'A road-trip action comedy with stunts.'},

{id:8,title:'Tiny Wonders',year:2021,genre:'Animation',rating:8.4,poster:'images/tiny-wonders.jpg',desc:'An animated tale about friendship and discovery.'}
];

const grid = document.getElementById('movieGrid');
const searchInput = document.getElementById('search');
const genreFilter = document.getElementById('genreFilter');
const randomBtn = document.getElementById('randomBtn');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

let liked = new Set(JSON.parse(localStorage.getItem('likedMovies')||'[]'));

function saveLikes(){
	localStorage.setItem('likedMovies', JSON.stringify(Array.from(liked)));
}

function createCard(m){
	const card = document.createElement('article');
	card.className = 'card';
	card.dataset.id = m.id;

	const img = document.createElement('img');
	img.src = m.poster;
	img.alt = m.title + ' poster';
	img.className = 'poster';

	const body = document.createElement('div');
	body.className = 'card-body';

	const title = document.createElement('h3');
	title.className = 'title';
	title.textContent = m.title;

	const meta = document.createElement('div');
	meta.className = 'meta';
	meta.textContent = `${m.genre} • ${m.year} • ⭐ ${m.rating}`;

	const actions = document.createElement('div');
	actions.className = 'actions';

	const details = document.createElement('button');
	details.className = 'btn';
	details.textContent = 'Details';
	details.addEventListener('click', ()=>openModal(m));

	const like = document.createElement('button');
	like.className = 'btn like';
	like.textContent = liked.has(m.id) ? '♥ Liked' : '♡ Like';
	if(liked.has(m.id)) like.classList.add('active');
	like.addEventListener('click', ()=>{
		if(liked.has(m.id)){ liked.delete(m.id); like.textContent='♡ Like'; like.classList.remove('active'); }
		else { liked.add(m.id); like.textContent='♥ Liked'; like.classList.add('active'); }
		saveLikes();
	});

	actions.appendChild(details);
	actions.appendChild(like);

	body.appendChild(title);
	body.appendChild(meta);
	body.appendChild(actions);

	card.appendChild(img);
	card.appendChild(body);

	return card;
}

function render(list){
	grid.innerHTML = '';
	if(list.length===0){ grid.innerHTML = '<p style="color:var(--muted)">No movies found.</p>'; return }
	const frag = document.createDocumentFragment();
	list.forEach(m=>frag.appendChild(createCard(m)));
	grid.appendChild(frag);
}

function filterMovies(){
	const q = searchInput.value.trim().toLowerCase();
	const g = genreFilter.value;
	const out = movies.filter(m=>{
		const matchesQ = m.title.toLowerCase().includes(q);
		const matchesG = !g || m.genre===g;
		return matchesQ && matchesG;
	});
	render(out);
}

function openModal(m){
	modalBody.innerHTML = `
		<h2>${m.title} <span style="font-weight:500;color:var(--muted)">(${m.year})</span></h2>
		<p class="meta">${m.genre} • ⭐ ${m.rating}</p>
		<div style="display:flex;gap:12px;margin-top:12px;align-items:flex-start">
			<img src="${m.poster}" alt="${m.title}" style="width:140px;border-radius:8px;object-fit:cover">
			<p style="margin:0;color:var(--muted)">${m.desc}</p>
		</div>
	`;
	modal.classList.remove('hidden');
}

modalClose.addEventListener('click', ()=>modal.classList.add('hidden'));
modal.addEventListener('click',(e)=>{ if(e.target===modal) modal.classList.add('hidden') });

searchInput.addEventListener('input', debounce(filterMovies,220));
genreFilter.addEventListener('change', filterMovies);

randomBtn.addEventListener('click', ()=>{
	const candidates = Array.from(grid.children).filter(c=>c.classList.contains('card'));
	if(candidates.length===0) return;
	const pick = candidates[Math.floor(Math.random()*candidates.length)];
	candidates.forEach(c=>c.classList.remove('highlight'));
	pick.classList.add('highlight');
	pick.scrollIntoView({behavior:'smooth',block:'center'});
	setTimeout(()=>pick.classList.remove('highlight'),2600);
});

function debounce(fn,ms=200){let t;return (...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}}

// initial render
render(movies);
