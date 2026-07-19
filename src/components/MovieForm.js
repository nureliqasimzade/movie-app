import { useState } from "react";

function MovieForm(props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imdb, setImdb] = useState("");
  const [trailer, setTrailer] = useState("");

  function submitForm(e) {
    e.preventDefault();

    const newMovie = {
      name: name,
      description: description,
      imdb: Number(imdb),
      trailer: trailer
    };

    props.addMovie(newMovie);

    setName("");
    setDescription("");
    setImdb("");
    setTrailer("");
  }

  return (
    <div className="popup">
      <form className="movie-form" onSubmit={submitForm}>
        <h2>Yeni film yarat</h2>

        <label>Filmin adı</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Açıqlama</label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <label>IMDB</label>

        <input
          type="number"
          step="0.1"
          value={imdb}
          onChange={(e) => setImdb(e.target.value)}
        />

        <label>YouTube embed linki</label>

        <input
          type="text"
          value={trailer}
          onChange={(e) => setTrailer(e.target.value)}
        />

        <div className="form-buttons">
          <button type="submit">ƏLAVƏ ET</button>

          <button type="button" onClick={props.closeForm}>
            BAĞLA
          </button>
        </div>
      </form>
    </div>
  );
}

export default MovieForm;