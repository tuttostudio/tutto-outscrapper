import fs from 'node:fs/promises';

const key = process.env.OUTSCRAPER_API_KEY;
if (!key) throw new Error('Configure o segredo OUTSCRAPER_API_KEY.');
const url = new URL('https://api.outscraper.com/google-maps-reviews');
url.search = new URLSearchParams({
  query: 'Tutto Studio Automotivo, Rua Ministro Otávio Kelly 568, Icaraí, Niterói, RJ',
  limit: '1', reviewsLimit: '100', sort: 'newest', language: 'pt-BR',
  region: 'BR', async: 'false'
});
const response = await fetch(url, { headers: { 'X-API-KEY': key }, signal: AbortSignal.timeout(180000) });
if (!response.ok) throw new Error(`Outscraper retornou HTTP ${response.status}`);
const result = await response.json();
const place = result.data?.[0];
if (result.status !== 'Success' || !place || !Array.isArray(place.reviews_data)) throw new Error('Resposta incompleta; dados anteriores preservados.');
const expected = /tutto/i.test(place.name || '') && /niter[oó]i/i.test(place.full_address || '');
if (!expected) throw new Error('O estabelecimento retornado não corresponde à Tutto em Niterói.');
if (!place.reviews_data.length) throw new Error('Nenhuma avaliação recebida; dados anteriores preservados.');
const reviews = place.reviews_data.filter(r => typeof r.review_text === 'string' && r.review_text.trim()).map(r => ({
  id: String(r.review_id || r.review_link || ''), name: r.author_title || 'Cliente',
  text: r.review_text, rating: r.review_rating, timestamp: r.review_timestamp,
  photos: Array.isArray(r.review_img_urls) ? r.review_img_urls : [],
  avatar: r.author_image || null, link: r.review_link || null
})).filter(r => r.id && Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5);
if (!reviews.length) throw new Error('Nenhuma avaliação válida; dados anteriores preservados.');
await fs.writeFile('data/reviews.json', JSON.stringify({ updatedAt: new Date().toISOString(), total: place.reviews, rating: place.rating, reviews }, null, 2) + '\n');
console.log(`${reviews.length} avaliações atualizadas.`);
