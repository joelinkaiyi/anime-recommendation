using Microsoft.AspNetCore.Mvc;
using AnimeWeb.API.Services;
using AnimeWeb.API.Models;
using AnimeWeb.API.Data;
using Microsoft.EntityFrameworkCore;

namespace AnimeWeb.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnimeController : ControllerBase
    {
        private readonly JikanService _jikanService;
        private readonly AppDbContext _context;

        public AnimeController(JikanService jikanService, AppDbContext context)
        {
            _jikanService = jikanService;
            _context = context;
        }

        [HttpGet("top")]
        public async Task<IActionResult> GetTopAnimes()
        {
            try
            {
                var animes = await _jikanService.GetTopAnimesAsync();
                return Ok(animes);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetAnimeById(int id)
        {
             try
            {
                var anime = await _jikanService.GetAnimeByIdAsync(id);
                if (anime == null) return NotFound();
                return Ok(anime);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("search")]
        public async Task<IActionResult> SearchAnimes(
            [FromQuery] string q = "", 
            [FromQuery] string genreId = "", 
            [FromQuery] int page = 1,
            [FromQuery] string orderBy = "",
            [FromQuery] string sort = "")
        {
            try
            {
                var result = await _jikanService.SearchAnimeAsync(q, genreId, page, orderBy, sort);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
        
        // Example of using DB: Save fetched animes (optional/demo)
        [HttpPost("sync")]
        public async Task<IActionResult> SyncTopAnimes()
        {
             try
            {
                var animes = await _jikanService.GetTopAnimesAsync();
                foreach(var anime in animes)
                {
                   if(!await _context.Animes.AnyAsync(a => a.MalId == anime.MalId))
                   {
                       _context.Animes.Add(anime);
                   }
                }
                await _context.SaveChangesAsync();
                return Ok(await _context.Animes.ToListAsync());
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
}
