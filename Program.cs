using Microsoft.EntityFrameworkCore;
using TradeSync;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//Database Service
var connectionString = builder.Configuration.GetConnectionString("TradeSync")
    ?? throw new InvalidOperationException("Connection string 'TradeSync' is missing from appsettings.json.");

builder.Services.AddDbContext<TradeSyncContext>(options => options.UseSqlite(connectionString));

//IOptions
builder.Services.AddOptions<AppOptions>()
    .Bind(builder.Configuration.GetSection(AppOptions.SectionName))
    .ValidateDataAnnotations()
    .ValidateOnStart();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.RegisterInventoryEndpoints();

app.Run();
