using Microsoft.EntityFrameworkCore;
using ShopApi.Models;

namespace ShopApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Role> Roles { get; set; }
    public DbSet<User> Users { get; set; }
    public DbSet<Service> Services { get; set; }
    public DbSet<Appointment> Appointments { get; set; }
    public DbSet<Payment> Payments { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Service>().HasData(
            new Service
            {
                Id = 1,
                Name = "CD ключ Elden Ring",
                Description = "Лицензионный цифровой ключ для активации в Steam (Region Free)",
                DurationMinutes = 5,
                Price = 2900
            },
            new Service
            {
                Id = 2,
                Name = "Steam Gift: Armored Core VI",
                Description = "Моментальная отправка игры подарком на ваш аккаунт Steam",
                DurationMinutes = 10,
                Price = 2400
            },
            new Service
            {
                Id = 3,
                Name = "Пополнение Steam (Россия/СНГ)",
                Description = "Быстрое пополнение баланса кошелька Steam по логину без комиссии",
                DurationMinutes = 5,
                Price = 1000
            },
            new Service
            {
                Id = 4,
                Name = "Honkai: Star Rail — 6480 Сущностей Древних Снов",
                Description = "Официальное пополнение игровой валюты по вашему UID и серверу",
                DurationMinutes = 15,
                Price = 6990
            },
            new Service
            {
                Id = 5,
                Name = "Honkai: Star Rail — Пропуск снабжения экспресса",
                Description = "Месячная подписка (300 сущностей сразу + 90 нефрита ежедневно)",
                DurationMinutes = 10,
                Price = 450
            }
        );
    }
}