let defaultval = "avenger";
function findmovie() {
    let searchmovie = document.getElementById("searchhere");
    let searchval = searchmovie.value;
    if (searchval === "") {
        searchval = defaultval;
    }
    defaultval = searchval;
    console.log(searchval);
    console.log(defaultval);
    getmovie(searchval);
}
async function getmovie(movieName) {
    let movies = await fetch(`YOUR_API_KEY_HERE`); // Replace with your actual API key
    movies = await movies.json();
    let omdbMovies = document.getElementById("showmoviedetails");
    omdbMovies.innerHTML = ""; 
    if (movies.Search) {
        movies.Search.map((movie) => {
            omdbMovies.innerHTML += `
                <div class="moviecard">
                    <div><h3>${movie.Title}</h3></div>
                    <div class="movieimg">
                        <img src="${movie.Poster === "N/A" ? "" : movie.Poster}" alt="">
                    </div>
                </div>
            `;
        });
    } else {
        omdbMovies.innerHTML = "<p>No movies found</p>";
    }
}
document.getElementById("searchbtn").addEventListener("click", findmovie);