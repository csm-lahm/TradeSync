using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using System.ComponentModel.DataAnnotations;
using TradeSync.Models;

namespace TradeSync
{
    public static class InventoryEndpoints
    {
        public static void RegisterInventoryEndpoints(this WebApplication app)
        {

            //Get all - paginated and search enabled
            app.MapGet("items/", async Task<IResult> (TradeSyncContext db, IOptions<AppOptions> options, string? search, ItemType? type, bool inStock = false, [Range(1, int.MaxValue)] int page = 1) =>
            {
                var query = db.Items.AsNoTracking();

                if (!string.IsNullOrWhiteSpace(search))
                {
                    var pattern = $"%{search.Trim()}%";
                    query = query.Where(i => EF.Functions.Like(i.Name, pattern));
                }

                if (type is not null) query = query.Where(i => i.Type == type);
                if (inStock) query = query.Where(i => i.Stock > 0);

                var results = query.OrderBy(i => i.Id).Skip((page - 1) * options.Value.PageSize).Take(options.Value.PageSize)
                    .Select(i => new
                    {
                        Id = i.Id,
                        Name = i.Name,
                        Type = i.Type,
                        Unit = i.Unit,
                        Stock = i.Stock
                    });

                return TypedResults.Ok(results);
            });

            //Add Item
        }
    }
}
