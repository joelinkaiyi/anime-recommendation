import axios from 'axios';

const API_BASE_URL = 'http://localhost:5099/api'; // Updated port

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getTopAnimes = async () => {
  const response = await api.get('/anime/top');
  return response.data;
};

export const getAnimeById = async (id) => {
  const response = await api.get(`/anime/${id}`);
  return response.data;
};

export const searchAnimes = async (query, genreId, page = 1, orderBy = '', sort = '') => {
  const response = await api.get('/anime/search', {
    params: { q: query, genreId, page, orderBy, sort }
  });
  return response.data;
};
