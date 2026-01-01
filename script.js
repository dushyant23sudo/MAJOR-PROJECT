const API_KEY = "e2de352d";
let movies = [];

function searchMovie() {
    const movieName = document.getElementById("movieInput").value.trim();

    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    }

    document.getElementById("movieContainer").innerHTML =
        "<p style='font-size:18px;color:#aaa;'>Loading movies...</p>";

    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "False") {
                document.getElementById("movieContainer").innerHTML =
                    "<p style='color:#ff4d4d;'>Movie not found</p>";
            } else {
                movies = data.Search;
                displayMovies(movies);
            }
        })
        .catch(() => {
            document.getElementById("movieContainer").innerHTML =
                "<p>Error fetching data</p>";
        });
}

function displayMovies(movieList) {
    const container = document.getElementById("movieContainer");
    container.innerHTML = "";

    movieList.forEach(movie => {
        fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${API_KEY}`)
            .then(res => res.json())
            .then(details => {
                const card = document.createElement("div");
                card.className = "movie-card";

                card.innerHTML = `
                    <img src="${details.Poster !== "N/A" ? details.Poster : ""}">
                    <h3>${details.Title}</h3>
                    <p><b>Year:</b> ${details.Year}</p>
                    <p><b>Genre:</b> ${details.Genre}</p>
                    <p><b>IMDb:</b> ${details.imdbRating}</p>
                    <p>${details.Plot}</p>
                `;
                container.appendChild(card);
                getRecommendations(details.Genre);
            });
    });
}

function sortMovies() {
    const option = document.getElementById("sortOption").value;

    if (option === "year") {
        movies.sort((a, b) => b.Year - a.Year);
    }

    if (option === "rating") {
        movies.sort((a, b) => (b.imdbRating || 0) - (a.imdbRating || 0));
    }

    displayMovies(movies);
}
function getRecommendations(genre) {
    const firstGenre = genre.split(",")[0];

    fetch(`https://www.omdbapi.com/?s=${firstGenre}&type=movie&apikey=${API_KEY}`)
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("recommendContainer");
            container.innerHTML = "";

            if (data.Response === "True") {
                data.Search.slice(0, 4).forEach(movie => {
                    const card = document.createElement("div");
                    card.className = "movie-card";

                    card.innerHTML = `
                        <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}">
                        <h3>${movie.Title}</h3>
                        <p><b>Year:</b> ${movie.Year}</p>
                    `;
                    container.appendChild(card);
                });
            }
        });
}
