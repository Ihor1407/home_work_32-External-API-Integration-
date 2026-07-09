const BASE_URL = "http://www.omdbapi.com/?i=tt3896198&apikey=83f5f68d";
const searchInput = document.forms["search-form"].elements["query"];
const moviesGrid = document.getElementById("movies-grid");
const statusMessage = document.getElementById("status-message");

let timeoutID;

function displayMovies(movies) {
  moviesGrid.innerHTML = "";
  statusMessage.textContent = "";
  statusMessage.classList.add("hidden");

  movies.forEach((movie) => {
    const poster = movie.Poster === "N/A" ? "" : movie.Poster;

    const movieCard = `
      <div class="bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-700
                  transform hover:-translate-y-2 hover:scale-[1.02] hover:border-amber-400 hover:shadow-2xl
                  transition-all duration-300 ease-out cursor-pointer group">

        <div class="overflow-hidden h-80">
          <img src="${poster}" alt="${movie.Title}"
               class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ease-out">
        </div>

        <div class="p-4">
          <span class="text-xs text-amber-400 uppercase tracking-wider font-bold">${movie.Type}</span>
          <h3 class="text-lg font-semibold mt-1 truncate group-hover:text-amber-400 transition-colors">${movie.Title}</h3>
          <p class="text-slate-400 text-sm mt-1">${movie.Year} year</p>
        </div>
      </div>
    `;

    moviesGrid.insertAdjacentHTML("beforeend", movieCard);
  });
}

async function performSearch(query) {
  if (query.trim().length < 3) {
    moviesGrid.innerHTML = "";
    statusMessage.textContent = "";
    statusMessage.classList.add("hidden");
    return;
  }
  statusMessage.textContent = "Loading...";
  statusMessage.classList.remove("hidden");

  try {
    const response = await fetch(`${BASE_URL}&s=${query}`);
    const data = await response.json();

    if (data.Response === "True") {
      displayMovies(data.Search);
    } else {
      statusMessage.classList.remove("hidden");
      statusMessage.innerHTML = ` <div class="flex flex-col items-center justify-center p-12 bg-slate-800 rounded-xl border border-slate-700 max-w-md mx-auto shadow-xl mt-8">
          <span class="text-5xl mb-4">🔍</span>
          <h3 class="text-xl font-bold text-white mb-2">Нічого не знайдено</h3>
          <p class="text-slate-400 text-center text-sm">
            We searched everywhere, but there is no film with that title. Check for spelling errors or try something else.
          </p>
        </div>
      `;
      moviesGrid.innerHTML = "";
    }
  } catch (error) {
    statusMessage.classList.remove("hidden");
    statusMessage.innerHTML = `
      <div class="flex flex-col items-center justify-center p-12 bg-red-950/40 rounded-xl border border-red-500/30 max-w-md mx-auto shadow-xl mt-8">
        <span class="text-5xl mb-4">🌐</span>
        <h3 class="text-xl font-bold text-red-400 mb-2">Internet problem</h3>
        <p class="text-red-300/80 text-center text-sm">
          Could not connect to the OMDb server. Check your network connection and try again.
        </p>
      </div>
    `;
    moviesGrid.innerHTML = "";
    console.error(error);
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(timeoutID);
  timeoutID = setTimeout(() => {
    performSearch(searchInput.value);
  }, 500);
});

document.forms["search-form"].addEventListener("submit", (event) => {
  event.preventDefault();
  clearTimeout(timeoutID);
  performSearch(searchInput.value);
});

