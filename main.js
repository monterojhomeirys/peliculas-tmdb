const API_KEY = "b9bf467bb475af415277ec39b27b5b1a";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

let currentPage = 1;
let currentQuery = "";

const moviesContainer = document.getElementById("movies");
const pageSpan = document.getElementById("page");

async function fetchMovies(page = 1, query = "") {
  let url = "";

  if (query) {
    url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`;
  } else {
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  showMovies(data.results.slice(0, 12));
  pageSpan.innerText = `Página ${currentPage}`;
}

function showMovies(movies) {
  moviesContainer.innerHTML = "";

  movies.forEach(movie => {
    const col = document.createElement("div");
    col.classList.add("col-md-3");

    col.innerHTML = `
      <div class="card h-100">
        <img src="${IMG + movie.poster_path}" class="card-img-top">
        <div class="card-body">
          <h5>${movie.title}</h5>
          <p class="score">⭐ ${movie.vote_average}</p>
          <p>${movie.overview.substring(0, 100)}...</p>
        </div>
      </div>
    `;

    moviesContainer.appendChild(col);
  });
}

document.getElementById("next").onclick = () => {
  currentPage++;
  fetchMovies(currentPage, currentQuery);
};

document.getElementById("prev").onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    fetchMovies(currentPage, currentQuery);
  }
};

document.getElementById("search").addEventListener("input", (e) => {
  currentQuery = e.target.value;
  currentPage = 1;
  fetchMovies(currentPage, currentQuery);
});

fetchMovies();