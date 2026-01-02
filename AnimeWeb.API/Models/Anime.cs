using System.ComponentModel.DataAnnotations;

namespace AnimeWeb.API.Models
{
    public class Anime
    {
        [Key]
        public int Id { get; set; }
        public int MalId { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public string? Synopsis { get; set; }
        public string? Type { get; set; } // TV, Movie, OVA
        public double? Score { get; set; }
        public string? StartDate { get; set; } // For "Year: 202X/XX" display
        public List<Genre> Genres { get; set; } = new List<Genre>();
    }
}
