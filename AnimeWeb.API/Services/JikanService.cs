using System.Text.Json;
using AnimeWeb.API.Models;

namespace AnimeWeb.API.Services
{
    public class JikanService
    {
        private readonly HttpClient _httpClient;

        public JikanService(HttpClient httpClient)
        {
            _httpClient = httpClient;
            _httpClient.BaseAddress = new Uri("https://api.jikan.moe/v4/");
        }

        public async Task<List<Anime>> GetTopAnimesAsync()
        {
            var response = await _httpClient.GetAsync("top/anime");
            response.EnsureSuccessStatusCode();

            var content = await response.Content.ReadAsStringAsync();
            var jikanResponse = JsonSerializer.Deserialize<JikanResponse<List<JikanAnime>>>(content);

            return jikanResponse?.Data.Select(MapToAnime).ToList() ?? new List<Anime>();
        }

        public async Task<Anime> GetAnimeByIdAsync(int id)
        {
            var response = await _httpClient.GetAsync($"anime/{id}");
            response.EnsureSuccessStatusCode();

            var content = await response.Content.ReadAsStringAsync();
            var jikanResponse = JsonSerializer.Deserialize<JikanResponse<JikanAnime>>(content);

            return jikanResponse?.Data != null ? MapToAnime(jikanResponse.Data) : null;
        }

        public async Task<PagedResult<Anime>> SearchAnimeAsync(string query, string genreId = null, int page = 1, string orderBy = null, string sort = null)
        {
            var url = $"anime?q={query}&page={page}";
            if (!string.IsNullOrEmpty(genreId))
            {
                url += $"&genres={genreId}";
            }
            if (!string.IsNullOrEmpty(orderBy))
            {
                url += $"&order_by={orderBy}";
            }
             if (!string.IsNullOrEmpty(sort))
            {
                url += $"&sort={sort}";
            }
            
            var response = await _httpClient.GetAsync(url);
            response.EnsureSuccessStatusCode();

            var content = await response.Content.ReadAsStringAsync();
            var jikanResponse = JsonSerializer.Deserialize<JikanResponse<List<JikanAnime>>>(content);

            return new PagedResult<Anime>
            {
                Items = jikanResponse?.Data.Select(MapToAnime).ToList() ?? new List<Anime>(),
                CurrentPage = jikanResponse?.Pagination?.CurrentPage ?? 1,
                HasNextPage = jikanResponse?.Pagination?.HasNextPage ?? false
            };
        }

        private Anime MapToAnime(JikanAnime jikanAnime)
        {
            return new Anime
            {
                MalId = jikanAnime.MalId,
                Title = jikanAnime.Title,
                ImageUrl = jikanAnime.Images?.Jpg?.LargeImageUrl ?? jikanAnime.Images?.Jpg?.ImageUrl,
                Synopsis = jikanAnime.Synopsis,
                Type = jikanAnime.Type,
                Score = jikanAnime.Score,
                StartDate = jikanAnime.Aired?.From?.ToString("yyyy/MM"),
                Genres = jikanAnime.Genres?.Select(g => new Genre
                {
                    MalId = g.MalId,
                    Name = g.Name
                }).ToList() ?? new List<Genre>()
            };
        }
    }
}
