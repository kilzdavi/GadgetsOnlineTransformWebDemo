using System;
using GadgetsOnline.Models;
using GadgetsOnline.Services;
using Microsoft.AspNetCore.Mvc;

namespace GadgetsOnline.Controllers.Api
{
    [ApiController]
    [Route("api/checkout")]
    public class CheckoutApiController : ControllerBase
    {
        private readonly OrderProcessing _orderProcessing;

        public CheckoutApiController(OrderProcessing orderProcessing)
        {
            _orderProcessing = orderProcessing;
        }

        // POST /api/checkout - submit order, returns orderId
        [HttpPost]
        public IActionResult SubmitOrder([FromBody] CheckoutRequest request)
        {
            if (request == null)
            {
                return BadRequest("Order data is required");
            }

            var order = new Order
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Address = request.Address,
                City = request.City,
                State = request.State,
                PostalCode = request.PostalCode,
                Country = request.Country,
                Phone = request.Phone,
                Email = request.Email,
                Username = "Anonymous",
                OrderDate = DateTime.Now
            };

            try
            {
                _orderProcessing.ProcessOrder(order, this.HttpContext);
                return Ok(new { orderId = order.OrderId });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = "Failed to process order", details = ex.Message });
            }
        }
    }

    public class CheckoutRequest
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Address { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string PostalCode { get; set; }
        public string Country { get; set; }
        public string Phone { get; set; }
        public string Email { get; set; }
        public string PromoCode { get; set; }
    }
}
