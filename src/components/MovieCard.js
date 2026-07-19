function MovieCard(props) {
  return (
    <div className="movie-card">
      <iframe
        src={props.movie.trailer}
        title={props.movie.name}
        allowFullScreen
      ></iframe>

      <h2>{props.movie.name}</h2>

      <p>{props.movie.description}</p>

      <h3>IMDB: {props.movie.imdb}</h3>

      <button
        className="delete-button"
        onClick={() => props.deleteMovie(props.movie.id)}
      >
        X
      </button>
    </div>
  );
}

export default MovieCard;