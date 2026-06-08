import axios from "axios";
import { API_KEY, API_URL } from "../constants/api";

export function getHighResPoster(posterUrl) {
  if (!posterUrl || posterUrl === "N/A") return posterUrl;
  return posterUrl
    .replace(/_V1_SX\d+/, "_V1_SX1280")
    .replace(/_V1_SY\d+/, "_V1_SY1280");
}

export async function fetchMovieByImdbId(imdbID) {
  const res = await axios.get(`${API_URL}?i=${imdbID}&apikey=${API_KEY}`);
  return res.data.Response === "True" ? res.data : null;
}

export async function fetchMovieByTitle(fullTitle) {
  const match = fullTitle.match(/^(.+?)\s*\((\d{4})\)$/);
  const title = match ? match[1].trim() : fullTitle;
  const year = match ? match[2] : null;

  if (year) {
    const res = await axios.get(
      `${API_URL}?t=${encodeURIComponent(title)}&y=${year}&apikey=${API_KEY}`
    );
    if (res.data.Response === "True") return res.data;
  }

  const search = await axios.get(
    `${API_URL}?s=${encodeURIComponent(title)}&apikey=${API_KEY}`
  );
  if (search.data.Search?.length) return search.data.Search[0];
  return null;
}
