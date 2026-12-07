using Microsoft.EntityFrameworkCore;
using TradeSync.Models;

namespace TradeSync
{
    public class TradeSyncContext : DbContext
    {

        public DbSet<Item> Items { get; set; }

        public TradeSyncContext(DbContextOptions<TradeSyncContext> options) : base(options)
        {

        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Item>()
                .Property(i => i.Type)
                .HasConversion<string>();

            modelBuilder.Entity<Item>()
                .Property(i => i.Unit)
                .HasConversion<string>();
        }

        public override Task<int> SaveChangesAsync(CancellationToken cancellationToken)
        {
            return base.SaveChangesAsync(cancellationToken);
        }
    }
}
