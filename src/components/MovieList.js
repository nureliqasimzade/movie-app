import MovieCard from "./MovieCard";

function MovieList(props) {
  return (
    <div className="movie-list">
      {props.movies.map((movie) => {
        return (
          <MovieCard
            key={movie.id}
            movie={movie}
            deleteMovie={props.deleteMovie}
          />
        );
      })}
    </div>
  );
}

export default MovieList;