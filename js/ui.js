const movieList = document.getElementById("movie-list");
const modal = document.getElementById("movie-modal");
const movieDetails = document.getElementById("movie-details");
const closeModal = document.getElementById("close-modal");

export async function displayMovies(movies, onMovieClick) {
  movieList.innerHTML = movies
    .map(
      (movie) => `
    <div class="movie-card" data-id="${movie.imdbID}">
      <img 
        src="${
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }" 
        alt="${movie.Title}"
        onerror="this.src='https://via.placeholder.com/300x450?text=Image+Error'"
      >
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    </div>
  `
    )
    .join("");

  document.querySelectorAll(".movie-card").forEach((card) => {
    card.addEventListener("click", () => {
      const movieId = card.getAttribute("data-id");
      onMovieClick(movieId);
    });
  });
}

export function showLoading() {
  movieList.innerHTML = "<p>Loading...</p>";
}

export function showError(message) {
  movieList.innerHTML = `<p>${message}</p>`;
}

export function showMovieDetails(movie) {
  movieDetails.innerHTML = `
    <img 
  src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}" 
  alt="${movie.Title}"
  onerror="this.src='https://via.placeholder.com/300x450?text=Image+Error'"
>
    <h2>${movie.Title} (${movie.Year})</h2>
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>Director:</strong> ${movie.Director}</p>
    <p><strong>Actors:</strong> ${movie.Actors}</p>
    <p><strong>Plot:</strong> ${movie.Plot}</p>
    `;
  modal.style.display = "flex";
}

export function closeMovieModal() {
  modal.style.display = "none";
}

export function initModalEvents() {
  closeModal.addEventListener("click", closeMovieModal);

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeMovieModal();
    }
  });
}
