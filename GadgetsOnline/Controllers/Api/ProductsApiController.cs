using GadgetsOnline.Services;
using Microsoft.AspNetCore.Mvc;

namespace GadgetsOnline.Controllers.Api
{
    [ApiController]
    [Route("api/products")]
    public class ProductsApiController : ControllerBase
    {
        private readonly Inventory _inventory;

        public ProductsApiController(Inventory inventory)
        {
            _inventory = inventory;
        }

        // GET /api/products/bestsellers/{count}
        [HttpGet("bestsellers/{count}")]
        public IActionResult GetBestSellers(int count)
        {
            var products = _inventory.GetBestSellers(count);
            return Ok(products);
        }

        // GET /api/products?category={name}
        [HttpGet]
        public IActionResult GetByCategory([FromQuery] string category)
        {
            if (string.IsNullOrEmpty(category))
            {
                return BadRequest("Category is required");
            }

            var products = _inventory.GetAllProductsInCategory(category);
            return Ok(products);
        }

        // GET /api/products/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var product = _inventory.GetProductById(id);

            if (product == null)
            {
                return NotFound();
            }

            return Ok(product);
        }
    }
}
