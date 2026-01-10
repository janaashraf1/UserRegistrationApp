using Microsoft.EntityFrameworkCore;
using UserRegistrationApp.Data;
using UserRegistrationApp.Helpers;
using UserRegistrationApp.Models;
using UserRegistrationApp.Services.Users;

var builder = WebApplication.CreateBuilder(args);

// Register Dbcontext
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddRazorPages();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactDev",
        policy => policy
            .WithOrigins("http://localhost:5173", "https://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod());
});
builder.Services.AddControllers();
var app = builder.Build();
app.UseCors("AllowReactDev");

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets(); 
app.MapControllers();
app.MapRazorPages()
   .WithStaticAssets();

// Seed in runtime to be able to generate hashed passwords
using var scope = app.Services.CreateScope();
var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

// Seed Persons
if (!db.Persons.Any())
{
    db.Persons.Add(new Person
    {
        Name = "Jana Ashraf",
        Age = 23,
        Email = "janaaashraff1234@gmail.com",
        PhoneNumber = "01145256841"
    });
    db.SaveChanges();
}

// Seed Users
if (!db.Users.Any())
{
    db.Users.Add(new User
    {
        Username = "janaashraf12",
        PasswordHash = PasswordHelper.HashPassword("testPassword872!"),
        PersonId = 1
    });
    db.SaveChanges();
}


app.Run();
