using System.Text.Json.Serialization;

namespace AnimeWeb.API.Models
{
    public class JikanResponse<T>
    {
        [JsonPropertyName("data")]
        public T Data { get; set; }

        [JsonPropertyName("pagination")]
        public JikanPagination Pagination { get; set; }
    }

    public class JikanPagination
    {
        [JsonPropertyName("last_visible_page")]
        public int LastVisiblePage { get; set; }

        [JsonPropertyName("has_next_page")]
        public bool HasNextPage { get; set; }
        
        [JsonPropertyName("current_page")]
        public int CurrentPage { get; set; }
    }

    public class JikanAnime
    {
        [JsonPropertyName("mal_id")]
        public int MalId { get; set; }

        [JsonPropertyName("title")]
        public string Title { get; set; }

        [JsonPropertyName("images")]
        public JikanImages Images { get; set; }

        [JsonPropertyName("synopsis")]
        public string Synopsis { get; set; }

        [JsonPropertyName("type")]
        public string Type { get; set; }

        [JsonPropertyName("score")]
        public double? Score { get; set; }

        [JsonPropertyName("genres")]
        public List<JikanGenre> Genres { get; set; }

        [JsonPropertyName("aired")]
        public JikanAired Aired { get; set; }
    }

    public class JikanImages
    {
        [JsonPropertyName("jpg")]
        public JikanImageDetail Jpg { get; set; }
    }

    public class JikanImageDetail
    {
        [JsonPropertyName("image_url")]
        public string ImageUrl { get; set; }
        
        [JsonPropertyName("large_image_url")]
        public string LargeImageUrl { get; set; }
    }

    public class JikanGenre
    {
        [JsonPropertyName("mal_id")]
        public int MalId { get; set; }

        [JsonPropertyName("name")]
        public string Name { get; set; }
    }

    public class JikanAired
    {
        [JsonPropertyName("from")]
        public DateTime? From { get; set; }
    }
}
