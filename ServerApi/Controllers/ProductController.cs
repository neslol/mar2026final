using Microsoft.AspNetCore.Mvc;
using ServerApi.Dtos;
using ServerApi.Services;

namespace ServerApi.Controllers;

[ApiController]
[Route("products")]
public class ProductController : ControllerBase
{
    private readonly ProductService _productService;

    public ProductController(ProductService productService)
    {
        _productService = productService;
    }

    [HttpGet]
    public async Task<ActionResult> GetAll()
    {
        List<ProductDto> products = await _productService.GetAllAsync();
        return Ok(products);
    }

    [HttpPost]
    public async Task<ActionResult> Create([FromBody] CreateProductDto? dto)
    {
        if (dto == null) return BadRequest(new { error = "Request body is required." });

        ProductDto created = await _productService.CreateAsync(dto);
        return Created($"/products/{created.Id}", created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult> Update(int id, [FromBody] UpdateProductDto? dto)
    {
        if (dto == null) return BadRequest(new { error = "Request body is required." });

        ProductDto? updated = await _productService.UpdateAsync(id, dto);
        if (updated == null) return NotFound();

        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<ActionResult> Delete(int id)
    {
        bool deleted = await _productService.DeleteAsync(id);
        if (!deleted) return NotFound();

        return NoContent();
    }
}
