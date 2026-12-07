namespace TradeSync.Models
{
    // The two allowed values match the CHECK constraint on Items.Type in Database/schema.sql.
    public enum ItemType
    {
        Material,
        Equipment
    }

    public enum StockUnit
    {
        Roll,
        Box,
        Each
    }

    public class Item
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public ItemType Type { get; set; }
        public StockUnit Unit { get; set; }
        public int Stock { get; set; }
    }
}
