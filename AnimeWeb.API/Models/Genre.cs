using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace AnimeWeb.API.Models
{
    public class Genre
    {
        [Key]
        public int Id { get; set; }
        public int MalId { get; set; }
        public string Name { get; set; } = string.Empty;
        
        [JsonIgnore]
        public List<Anime> Animes { get; set; } = new List<Anime>();
    }
}
