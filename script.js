let container = document.getElementById("movies");
let searchInput = document.getElementById("search");
let filterYear = document.getElementById("filterYear");
let sortSelect = document.getElementById("sort");

let allMovies = [];
let currentData = [];

function getMovies(query = "batman") {
  container.innerHTML = "Loading...";

  fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
    .then(function(res) {
      return res.json();
    })
    .then(function(data) {
      allMovies = data.map(function(item) {
        return item.show;
      });

      currentData = allMovies;
      showMovies(currentData);
    })
    .catch(function() {
      container.innerHTML = "Error loading data";
    });
}

function showMovies(data) {
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "No movies found";
    return;
  }

  data.forEach(function(movie) {
    let div = document.createElement("div");
    div.className = "card";

    let year = movie.premiered ? movie.premiered.split("-")[0] : "N/A";

    div.innerHTML = `
      <img src="${movie.image ? movie.image.medium : ""}">
      <h3>${movie.name}</h3>
      <p>${year}</p>
    `;

    container.appendChild(div);
  });
}

searchInput.addEventListener("input", function() {
  let value = searchInput.value.trim();

  if (value.length > 2) {
    getMovies(value);
  } else if (value.length === 0) {
    getMovies();
  }
});

filterYear.addEventListener("change", function() {
  let year = filterYear.value;

  let filtered = allMovies.filter(function(movie) {
    if (year === "") return true;

    if (!movie.premiered) return false;

    return movie.premiered.startsWith(year);
  });

  currentData = filtered;
  showMovies(currentData);
});

sortSelect.addEventListener("change", function() {
  let value = sortSelect.value;

  let sorted = [...currentData];

  if (value === "name") {
    sorted.sort(function(a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  if (value === "year") {
    sorted.sort(function(a, b) {
      let y1 = a.premiered ? parseInt(a.premiered) : 0;
      let y2 = b.premiered ? parseInt(b.premiered) : 0;
      return y1 - y2;
    });
  }

  showMovies(sorted);
});

getMovies();
