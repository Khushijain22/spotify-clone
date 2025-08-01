import './App.css';
import { useState } from 'react';

function App() {
  const [keyword, setKeyword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [tracks, setTracks] = useState([]);

  const getTracks = async () => {
    setIsLoading(true);
    try {
      const data = await fetch(
        `https://v1.nocodeapi.com/khushiii123/spotify/iiljCfXCDWwoeCod/search?q=${keyword === "" ? "trending" : keyword}&type=track`
      );
      const convertedData = await data.json();
      setTracks(convertedData.tracks.items);
    } catch (error) {
      console.error("Error fetching tracks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <nav className="navbar navbar-dark navbar-expand-lg bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            music-app
          </a>

          <div className="collapse navbar-collapse d-flex justify-content-center">
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              className="form-control me-2 w-75"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button onClick={getTracks} className="btn btn-outline-success">
              Search
            </button>
          </div>
        </div>
      </nav>

      <div className="container">

        <div className={`row ${isLoading ? "" : "d-none"}`}>
          <div className="col-12 py-5 text-center">
            <div
              className="spinner-border"
              style={{ width: "3rem", height: "3rem" }}
              role="status"
            >
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
        <div className={`row ${keyword === "" ? "" : "d-none"}`}>
          <div className="col-12 py-5 text-center">
            <h1>music-app</h1>
          </div>
        </div>
        <div className="row">
          {tracks.map((element) => (
            <div key={element.album.id} className="col-lg-3 col-md-6 py-2">
              <div className="card">
                <img
                  src={element.album.images[0].url}
                  className="card-img-top"
                  alt={element.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{element.name}</h5>
                  <p className="card-text">
                    Artist: {element.album.artists[0].name}
                  </p>
                  <p className="card-text">
                    Release date: {element.album.release_date}
                  </p>
                  {element.preview_url ? (
                    <audio src={element.preview_url} controls className="w-100" />
                  ) : (
                    <p className="text-muted">No preview available</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
