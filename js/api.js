const API_KEY = "bc948348";
const BASE_URL = "http://www.omdbapi.com/";

export async function searchMovies(query) {
  try {
    const encodedQuery = encodeURIComponent(query.trim());
    const url = `${BASE_URL}?s=${encodedQuery}&apikey=${API_KEY}`;
    
    const res = await fetch(url)
    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Error searching movies:", error);
    throw error;
  }
}

export async function getMovieDetails(id) {
  try {
    const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
}
