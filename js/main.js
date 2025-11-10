import { searchMovies, getMovieDetails } from "./api.js";
import {
  displayMovies,
  showLoading,
  showError,
  showMovieDetails,
  initModalEvents,
} from "./ui.js";

const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

async function handleSearchMovie() {
  const query = searchInput.value.trim();
  if (!query) {
    alert("Masukkan judul film terlebih dahulu!");
    return;
  }

  showLoading();

  try {
    const data = await searchMovies(query);
    if (data.Response === "false") {
      showError(`Film tidak ditemukan! ${data.Error || ''}`);
      return;
    }

    if(!data.Search || data.Search.length === 0) {
      showError("Tidak ada hasil pencarian.");
    }
    displayMovies(data.Search, handleSearchClick);
  } catch (error) {
    console.error(error);
    showError("Terjadi kesalahan, coba lagi nanti.");
  }
}

async function handleSearchClick(id) {
  try {
    const data = await getMovieDetails(id);
    showMovieDetails(data);
  } catch (error) {
    console.error(error);
    alert("Gagal memuat detail film.");
  }
}

function init() {
  searchBtn.addEventListener("click", handleSearchMovie);

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "enter") {
      searchMovies();
    }
  });

  initModalEvents();
}

if(document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
