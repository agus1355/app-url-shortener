import { useState } from 'react';
import './HomePage.css';
import { UrlForm } from '../features/urlShortener/UrlForm';
import { UrlResult } from '../components/UrlResult/UrlResult';
import { shortenUrl, InvalidUrlError } from '../services/api';

function HomePage() {
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleShorten = async (url: string) => {
    setError('');
    setShortUrl('');
    try {
      const shortenedUrl = await shortenUrl(url);
      setShortUrl(shortenedUrl);
    } catch (err) {
      if (err instanceof InvalidUrlError) {
        setError(err.message);
      } else {
        console.error('Error shortening URL:', err);
        setError('An unexpected error occurred.');
      }
    }
  };

  return (
    <div className="container">
      <div className="box">
        <h1 className="title">URL Shortener</h1>
        <UrlForm onSubmit={handleShorten} error={error} />
        {shortUrl && <UrlResult shortUrl={shortUrl} />}
      </div>
    </div>
  );
}

export default HomePage;