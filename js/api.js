const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", async () => {
  const apiMovie = "http://www.omdbapi.com/?i=tt3896198&apikey=bc948348";
  const response = await fetch(apiMovie);

  const data = response.json();
  console.log(data);
});
