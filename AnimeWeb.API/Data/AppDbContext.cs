using Microsoft.EntityFrameworkCore;
using AnimeWeb.API.Models;

namespace AnimeWeb.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Anime> Animes { get; set; }
        public DbSet<Genre> Genres { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            modelBuilder.Entity<Anime>()
                .HasIndex(a => a.MalId)
                .IsUnique();
        }
    }
}
