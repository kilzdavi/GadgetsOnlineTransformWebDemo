using GadgetsOnline.Services;
using Microsoft.AspNetCore.Mvc;

namespace GadgetsOnline.Controllers.Api
{
    [ApiController]
    [Route("api/categories")]
    public class CategoriesApiController : ControllerBase
    {
        private readonly Inventory _inventory;

        public CategoriesApiController(Inventory inventory)
        {
            _inventory = inventory;
        }

        // GET /api/categories
        [HttpGet]
        public IActionResult GetAll()
        {
            var categories = _inventory.GetAllCategories();
            return Ok(categories);
        }
    }
}
