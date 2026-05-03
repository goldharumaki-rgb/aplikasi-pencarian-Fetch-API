import { useState } from 'react';

function App() {
  const [cari, setCari] = useState('');
  const [film, setFilm] = useState([]);
  const [loading, setLoading] = useState(false);

  function cariFilm() {
    if (cari === '') {
      alert('Tulis judul film dulu!');
      return;
    }
    setLoading(true);
    fetch(`https://www.omdbapi.com/?s=${cari}&apikey=trilogy`)
      .then(res => res.json())
      .then(data => {
        if (data.Search) {
          setFilm(data.Search);
        } else {
          setFilm([]);
          alert('Film tidak ditemukan!');
        }
        setLoading(false);
      });
  }

  return (
    <div style={{maxWidth: '900px', margin: '0 auto', padding: '40px'}}>
      <h1 style={{color: '#1D9E75', textAlign: 'center', fontSize: '36px'}}>
        🎬 Pencarian Film
      </h1>

      <div style={{display: 'flex', gap: '8px', marginBottom: '32px', justifyContent: 'center'}}>
        <input
          value={cari}
          onChange={e => setCari(e.target.value)}
          placeholder="Cari judul film..."
          style={{padding: '12px', fontSize: '16px',
          borderRadius: '8px', border: '2px solid #1D9E75',
          width: '300px'}}
        />
        <button onClick={cariFilm}
          style={{padding: '12px 24px', fontSize: '16px',
          backgroundColor: '#1D9E75', color: 'white',
          border: 'none', borderRadius: '8px', cursor: 'pointer'}}>
          Cari
        </button>
      </div>

      {loading && <p style={{textAlign: 'center'}}>Mencari film...</p>}

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px'}}>
        {film.map(f => (
          <div key={f.imdbID} style={{background: '#f0f4f8',
            borderRadius: '12px', overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
            <img src={f.Poster !== 'N/A' ? f.Poster : 'https://via.placeholder.com/300x400'}
              alt={f.Title}
              style={{width: '100%', height: '300px', objectFit: 'cover'}}
            />
            <div style={{padding: '12px'}}>
              <h3 style={{margin: '0 0 4px', fontSize: '14px'}}>{f.Title}</h3>
              <p style={{margin: '0', color: '#555', fontSize: '12px'}}>📅 {f.Year}</p>
              <p style={{margin: '0', color: '#555', fontSize: '12px'}}>🎭 {f.Type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;