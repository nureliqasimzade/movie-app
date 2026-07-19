import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import MovieList from "./components/MovieList";
import MovieForm from "./components/MovieForm";

function App() {
  const url = "http://localhost:3001/movies";

  const [movies, setMovies] = useState([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    getMovies();
  }, []);

  function getMovies() {
    axios.get(url).then((response) => {
      setMovies(response.data);
    });
  }

  function deleteMovie(id) {
    const result = window.confirm("Filmi silmək istəyirsiniz?");

    if (result) {
      axios.delete(url + "/" + id).then(() => {
        const newMovies = movies.filter((movie) => movie.id !== id);
        setMovies(newMovies);
      });
    }
  }

  function addMovie(newMovie) {
    axios.post(url, newMovie).then((response) => {
      setMovies([...movies, response.data]);
      setShowForm(false);
    });
  }

  return (
    <div className="app">
      <h1>Film siyahısı</h1>

      <MovieList movies={movies} deleteMovie={deleteMovie} />

      <button
        className="create-button"
        onClick={() => setShowForm(true)}
      >
        YENİ FİLM YARAT
      </button>

      {showForm && (
        <MovieForm
          addMovie={addMovie}
          closeForm={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default App;