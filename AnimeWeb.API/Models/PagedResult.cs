namespace AnimeWeb.API.Models
{
    public class PagedResult<T>
    {
        public List<T> Items { get; set; } = new List<T>();
        public int CurrentPage { get; set; }
        public bool HasNextPage { get; set; }
    }
}
