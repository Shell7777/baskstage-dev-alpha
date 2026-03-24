import express from 'express';
import Router from 'express-promise-router';

export async function createRickAndMortyRouter(): Promise<express.Router> {
  const router = Router();

  router.get('/rick-and-morty/characters', async (_req, res) => {
    const response = await fetch('https://rickandmortyapi.com/api/character/?page=19');
    if (!response.ok) {
      return res.status(502).json({
        error: 'Error fetching Rick and Morty API',
        status: response.status,
        statusText: response.statusText,
      });
    }
    const data = await response.json();
    return res.json(data);
  });
  return router;
}
