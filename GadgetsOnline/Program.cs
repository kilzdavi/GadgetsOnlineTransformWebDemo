
    using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using GadgetsOnline.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.HttpsPolicy;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using GadgetsOnline.Models;
using Microsoft.EntityFrameworkCore;


    namespace GadgetsOnline
    {
        public class Program
        {
            public static void Main(string[] args)
            {
                var builder = WebApplication.CreateBuilder(args);

                // Store configuration in static ConfigurationManager
                ConfigurationManager.Configuration = builder.Configuration;

                // Add services to the container (formerly ConfigureServices)
                builder.Services.AddControllersWithViews()
                    .AddJsonOptions(options =>
                    {
                        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
                    });
                builder.Services.AddSession();
                builder.Services.AddDbContext<GadgetsOnlineEntities>(options =>
                    options.UseSqlServer(builder.Configuration.GetConnectionString("GadgetsOnlineEntities")));
                builder.Services.AddScoped<Inventory>();
                builder.Services.AddScoped<OrderProcessing>();

                // Add CORS policy for React Vite dev server
                builder.Services.AddCors(options =>
                {
                    options.AddPolicy("ReactDevPolicy", policy =>
                    {
                        policy.WithOrigins("http://localhost:3000")
                              .AllowAnyHeader()
                              .AllowAnyMethod()
                              .AllowCredentials();
                    });
                });

                var app = builder.Build();

                // Configure the HTTP request pipeline (formerly Configure method)
                if (app.Environment.IsDevelopment())
                {
                    app.UseDeveloperExceptionPage();
                }
                else
                {
                    app.UseExceptionHandler("/Home/Error");
                    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
                    app.UseHsts();
                }

                app.UseHttpsRedirection();
                app.UseStaticFiles();

                //Added Middleware

                app.UseRouting();
                app.UseSession();

                // Enable CORS for React frontend
                app.UseCors("ReactDevPolicy");

                app.UseAuthorization();

                // Map API controllers (attribute-routed)
                app.MapControllers();

                app.MapControllerRoute(
                    name: "default",
                    pattern: "{controller=Home}/{action=Index}/{id?}");

                app.Run();
            }
        }

        public class ConfigurationManager
        {
            public static IConfiguration Configuration { get; set; }
        }
    }
