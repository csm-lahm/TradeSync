-- Sample data for the Items table (50 rows: 25 Equipment, 25 Material).
--
-- Insert-only: EF Core owns the schema now (Migrations/*_InitialCreate.cs),
-- so create the table with `dotnet ef database update` first.
-- Type and Unit are stored as TEXT because TradeSyncContext uses
-- HasConversion<string>(), so the values must match the C# enum names exactly:
--   Type: Material | Equipment          (ItemType)
--   Unit: Roll | Box | Each             (StockUnit)
-- Id is left out so SQLite auto-numbers it.
--
-- Running this twice inserts the rows twice. Use `node Database/build-db.mjs`,
-- which clears Items first, if you want a clean re-seed.

INSERT INTO Items (Name, Type, Unit, Stock) VALUES
    -- Equipment: tools you reuse and track one by one, so always Each.
    ('DeWalt 20V Cordless Drill',            'Equipment', 'Each',  4),
    ('Milwaukee M18 Impact Driver',          'Equipment', 'Each',  4),
    ('Makita Hammer Drill',                  'Equipment', 'Each',  2),
    ('Phillips Screwdriver #2',              'Equipment', 'Each', 10),
    ('Flathead Screwdriver 1/4"',            'Equipment', 'Each',  8),
    ('6-in-1 Multi-Bit Screwdriver',         'Equipment', 'Each',  6),
    ('Circular Saw 7-1/4"',                  'Equipment', 'Each',  3),
    ('Reciprocating Saw',                    'Equipment', 'Each',  2),
    ('Oscillating Multi-Tool',               'Equipment', 'Each',  2),
    ('Angle Grinder 4-1/2"',                 'Equipment', 'Each',  2),
    ('SDS Plus Rotary Hammer',               'Equipment', 'Each',  1),
    ('Laser Level',                          'Equipment', 'Each',  1),
    ('48" Box Level',                        'Equipment', 'Each',  3),
    ('25ft Tape Measure',                    'Equipment', 'Each', 12),
    ('Stud Finder',                          'Equipment', 'Each',  3),
    ('Digital Multimeter',                   'Equipment', 'Each',  3),
    ('Non-Contact Voltage Tester',           'Equipment', 'Each',  5),
    ('Wire Strippers',                       'Equipment', 'Each',  6),
    ('Fish Tape 50ft',                       'Equipment', 'Each',  2),
    ('Pipe Wrench 18"',                      'Equipment', 'Each',  3),
    ('PEX Crimp Tool',                       'Equipment', 'Each',  2),
    ('Pipe Cutter',                          'Equipment', 'Each',  3),
    ('6ft Fiberglass Step Ladder',           'Equipment', 'Each',  4),
    ('28ft Extension Ladder',                'Equipment', 'Each',  2),
    ('Shop Vacuum 12 Gallon',                'Equipment', 'Each',  2),

    -- Material: consumables that get used up on jobs.
    -- Box  = loose small parts bought by the box/pack (fasteners, wire nuts, sandpaper).
    -- Roll = anything sold on a spool or roll (tape, wire, PEX).
    -- Each = single tubes, cans, buckets and sheets.
    ('Common Nails 3-1/2" (16d)',            'Material', 'Box',   8),
    ('Finish Nails 2" (6d)',                 'Material', 'Box',   6),
    ('Roofing Nails 1-1/4"',                 'Material', 'Box',   5),
    ('Drywall Screws 1-5/8"',                'Material', 'Box',  15),
    ('Deck Screws 3"',                       'Material', 'Box',  10),
    ('Wood Screws #8 x 1-1/2"',              'Material', 'Box',  12),
    ('Flat Washers 1/4"',                    'Material', 'Box',   6),
    ('Lock Washers 3/8"',                    'Material', 'Box',   4),
    ('Hex Bolts 3/8" x 2"',                  'Material', 'Box',   5),
    ('Hex Nuts 3/8"',                        'Material', 'Box',   5),
    ('Concrete Anchors 1/4"',                'Material', 'Box',   7),
    ('Fire-Rated Expanding Foam',            'Material', 'Each', 18),
    ('Firestop Sealant Caulk',               'Material', 'Each', 24),
    ('Silicone Caulk Clear',                 'Material', 'Each', 30),
    ('Construction Adhesive',                'Material', 'Each', 24),
    ('PVC Cement',                           'Material', 'Each',  6),
    ('Teflon Thread Tape',                   'Material', 'Roll', 40),
    ('Electrical Tape Black',                'Material', 'Roll', 50),
    ('Wire Nuts Assorted',                   'Material', 'Box',  10),
    ('12/2 Romex Wire 250ft',                'Material', 'Roll',  6),
    ('1/2" PEX Pipe 100ft',                  'Material', 'Roll',  4),
    ('Copper Fittings 1/2" Elbow',           'Material', 'Each', 75),
    ('Drywall Sheet 4x8 1/2"',               'Material', 'Each', 40),
    ('Joint Compound 5 Gallon',              'Material', 'Each',  8),
    ('Sandpaper 120 Grit',                   'Material', 'Box',   6);
