-- TradeSync test database schema.
-- Safe to re-run: it drops the table first, so you always get a clean slate.

DROP TABLE IF EXISTS Items;

CREATE TABLE Items (
    -- INTEGER PRIMARY KEY makes this an alias for SQLite's built-in rowid,
    -- so it auto-numbers (1, 2, 3...) when you insert without an Id.
    Id   INTEGER PRIMARY KEY,

    Name TEXT NOT NULL,

    -- SQLite has no ENUM type. A CHECK constraint does the same job:
    -- any INSERT/UPDATE with a Type other than these two values is rejected.
    Type TEXT NOT NULL CHECK (Type IN ('Material', 'Equipment'))
);
