import { UrlResponse } from '../types';

export class InvalidUrlError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidUrlError';
  }
}

export const shortenUrl = async (url: string): Promise<string> => {
  const res = await fetch('http://localhost:3000/urls/shorten', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });

  if (!res.ok) {
    if (res.status === 400) {
      throw new InvalidUrlError('Invalid URL');
    }
    const errorText = await res.text();
    throw new Error(`Server error: ${errorText}`);
  }

  const data: UrlResponse = await res.json();
  if (data.shortenedUrl) {
    return data.shortenedUrl;
  } else {
    throw new Error('No shortenedUrl in response');
  }
};
