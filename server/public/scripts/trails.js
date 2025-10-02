// // list page
// async function renderList() {
//     const list = document.getElementById('list');
//     if (!list) return;
//     const res = await fetch('/trails');
//     const data = await res.json();
  
//     data.forEach(t => {
//       const card = document.createElement('article');
//       card.innerHTML = `
//         <img src="${t.image}" alt="${t.name}" />
//         <div class="card-body">
//             <h3>${t.name}</h3>
//             <p class="card-meta">
//             <b>Distance:</b> ${t.distance} • <b>Difficulty:</b> ${t.difficulty}
//             </p>
//         </div>
//         <div class="card-footer">
//             <a href="/trails/${t.slug}" role="button">Read more</a>
//         </div>
//         `;
//       list.appendChild(card);
//     });
//   }
  
//   // detail page
//   async function renderDetail() {
//     const container = document.getElementById('trail-detail');
//     if (!container) return;
  
//     // slug from /trails/:slug
//     const parts = window.location.pathname.split('/').filter(Boolean);
//     const slug = parts[1]; // ["trails", ":slug"]
  
//     const res = await fetch('/trails');
//     const data = await res.json();
//     const t = data.find(x => x.slug === slug);
  
//     if (!t) {
//       window.location.href = '/404.html';
//       return;
//     }
  
//     document.title = `${t.name} • Listicle`;
//     container.innerHTML = `
//       <img src="${t.image}" alt="${t.name}" />
//       <h1>${t.name}</h1>
//       <p><strong>Location:</strong> ${t.location}</p>
//       <p><strong>Distance:</strong> ${t.distance} • <strong>Difficulty:</strong> ${t.difficulty} • <strong>Elevation Gain:</strong> ${t.elevationGain}</p>
//       <p>${t.description}</p>
//       <footer><a href="/" role="button">Back to list</a></footer>
//     `;
//   }
  
//   // bootstrap: choose which to run
//   if (document.getElementById('list')) {
//     renderList();
//   } else if (document.getElementById('trail-detail')) {
//     renderDetail();
//   } else {
//     window.location.href = '/404.html';
//   }
  



const listEl = document.getElementById('list')
const searchEl = document.getElementById('search')

// base render for full list
async function renderList(dataOverride) {
  if (!listEl) return
  listEl.innerHTML = ''

  const data = dataOverride ?? (await (await fetch('/trails')).json())

  if (!Array.isArray(data) || data.length === 0) {
    listEl.innerHTML = `<article><p>No results.</p></article>`
    return
  }

  data.forEach(t => {
    const card = document.createElement('article')
    card.innerHTML = `
      <img src="${t.image}" alt="${t.name}" />
      <div class="card-body">
        <h3>${t.name}</h3>
        <p class="card-meta">
          <b>Distance:</b> ${t.distance} • <b>Difficulty:</b> ${t.difficulty}
        </p>
      </div>
      <div class="card-footer">
        <a href="/trails/${t.slug}" role="button">Read more</a>
      </div>
    `
    listEl.appendChild(card)
  })
}

// search helper
async function searchTrails(q) {
  const url = '/trails/search?q=' + encodeURIComponent(q)
  return await (await fetch(url)).json()
}

// simple debounce
function debounce(fn, delay = 300) {
  let id
  return (...args) => {
    clearTimeout(id)
    id = setTimeout(() => fn(...args), delay)
  }
}

// wire up search box (only on the list page)
if (listEl) {
  renderList() // initial load

  if (searchEl) {
    const onType = debounce(async (ev) => {
      const q = ev.target.value.trim()
      if (!q) {
        renderList()            // empty input → show full list
      } else {
        const results = await searchTrails(q)
        renderList(results)     // render filtered results
      }
    }, 300)

    searchEl.addEventListener('input', onType)
  }
}

// detail page remains as you already implemented:
async function renderDetail() {
  const container = document.getElementById('trail-detail')
  if (!container) return
  const parts = window.location.pathname.split('/').filter(Boolean)
  const slug = parts[1]
  const data = await (await fetch('/trails')).json()
  const t = data.find(x => x.slug === slug)
  if (!t) return window.location.href = '/404.html'
  document.title = `${t.name} • Listicle`
  container.innerHTML = `
    <img src="${t.image}" alt="${t.name}" />
    <h1>${t.name}</h1>
    <p><strong>Location:</strong> ${t.location}</p>
    <p><strong>Distance:</strong> ${t.distance} • <strong>Difficulty:</strong> ${t.difficulty} • <strong>Elevation Gain:</strong> ${t.elevationGain}</p>
    <p>${t.description}</p>
    <footer><a href="/" role="button">Back to list</a></footer>
  `
}

if (document.getElementById('trail-detail')) renderDetail()
