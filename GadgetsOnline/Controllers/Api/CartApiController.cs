using GadgetsOnline.Models;
using GadgetsOnline.Services;
using Microsoft.AspNetCore.Mvc;

namespace GadgetsOnline.Controllers.Api
{
    [ApiController]
    [Route("api/cart")]
    public class CartApiController : ControllerBase
    {
        private readonly GadgetsOnlineEntities _dbContext;

        public CartApiController(GadgetsOnlineEntities dbContext)
        {
            _dbContext = dbContext;
        }

        // GET /api/cart - returns cart items and total
        [HttpGet]
        public IActionResult GetCart()
        {
            var cart = ShoppingCart.GetCart(this.HttpContext, _dbContext);
            var cartItems = cart.GetCartItems();
            var cartTotal = cart.GetTotal();
            var cartCount = cart.GetCount();

            return Ok(new
            {
                cartItems,
                cartTotal,
                cartCount
            });
        }

        // POST /api/cart/add/{productId} - add item to cart
        [HttpPost("add/{productId}")]
        public IActionResult AddToCart(int productId)
        {
            var cart = ShoppingCart.GetCart(this.HttpContext, _dbContext);
            cart.AddToCart(productId);

            var cartItems = cart.GetCartItems();
            var cartTotal = cart.GetTotal();
            var cartCount = cart.GetCount();

            return Ok(new
            {
                cartItems,
                cartTotal,
                cartCount,
                message = "Item added to cart."
            });
        }

        // POST /api/cart/remove/{productId} - remove item from cart
        [HttpPost("remove/{productId}")]
        public IActionResult RemoveFromCart(int productId)
        {
            var cart = ShoppingCart.GetCart(this.HttpContext, _dbContext);
            var inventory = new Inventory(_dbContext);
            var productName = inventory.GetProductNameById(productId);

            var itemCount = cart.RemoveFromCart(productId);

            var cartItems = cart.GetCartItems();
            var cartTotal = cart.GetTotal();
            var cartCount = cart.GetCount();

            return Ok(new
            {
                cartItems,
                cartTotal,
                cartCount,
                itemCount,
                deleteId = productId,
                message = $"{productName} has been removed from your shopping cart."
            });
        }
    }
}
