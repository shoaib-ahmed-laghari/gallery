import React, { useState, useEffect } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Default search query 'nature' rakhi hai taake start mein khali na dikhe
  const [query, setQuery] = useState('nature'); 
  const [searchTxt, setSearchTxt] = useState('');

  const API_KEY = "YLxt_AKwDHg-9LsAEWVos7t6ZxMQW-85xYm8gf2jS4g";

  // Yeh function images fetch karega jab bhi 'query' change hogi
  const fetchImages = async () => {
    setLoading(true);
    setError(null);
    // Unsplash ki search API use kar rahe hain hum yahan
    const API_URL = `https://api.unsplash.com/search/photos?client_id=${API_KEY}&query=${query}&per_page=12`;

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('API se images nahi mil saken!');
      }
      const data = await response.json();
      
      // Unsplash search API ka response 'data.results' mein hota hai
      setImages(data.results || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Jab bhi 'query' update hogi, yeh useEffect dobara chalega
  useEffect(() => {
    fetchImages();
  }, [query]);

  // Search submit hone par chalega
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTxt.trim() !== '') {
      setQuery(searchTxt); // Query update hote hi useEffect trigger ho jayega
    }
  };

  return (
    <div className="gallery-container">
      <h2>My React Photo Gallery</h2>

      {/* Search Bar Form */}
      <form onSubmit={handleSearch} className="search-form">
        <input 
          type="text" 
          placeholder="Kuch bhi search karein... (e.g., Cars, Ocean, Coding)" 
          value={searchTxt}
          onChange={(e) => setSearchTxt(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <div className="loader">Nayi images load ho rahi hain...</div>}
      {error && <div className="error-msg">Error: {error}</div>}

      {/* Images Display */}
      {!loading && !error && (
        <div className="image-grid">
          {images.length > 0 ? (
            images.map((img) => (
              <div key={img.id} className="image-card">
                <img src={img.urls?.regular} alt={img.alt_description || 'Gallery Image'} />
                <div className="image-overlay">
                  <p>By: {img.user?.name || 'Unknown'}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">Koi images nahi milin. Kuch aur search karein!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Gallery;