import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { fetchNasaImages } from './nasa';
import { scoreResults } from './search';
import { searchHistory, addToHistory, deleteHistory } from './history';

const app = new Hono();
app.use('*', cors());

// Search endpoint uses NASA live data
app.post('/search', async (c) => {
  const { query } = await c.req.json();
  const imgs = await fetchNasaImages(query);
  const results = scoreResults(query, imgs);
  addToHistory(query, results);
  return c.json(results);
});

// History routes
app.get('/history', (c) => c.json(searchHistory));
app.delete('/history/:index', (c) => {
  deleteHistory(parseInt(c.req.param('index'), 10));
  return c.json({ ok: true });
});

export default app;
