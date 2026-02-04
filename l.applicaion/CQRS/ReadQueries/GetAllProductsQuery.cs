using domain.Models;
using l.applicaion.DTOs;
using l.applicaion.IServices;
using MediatR;

namespace l.applicaion.CQRS
{
    public record GetAllProductsQuery(GetAllProductFilterDto filter) : IRequest<ListResponse<Product>>;


    public class GetAllProductsHandler : IRequestHandler<GetAllProductsQuery, ListResponse<Product>>
    {
        private readonly IProductService _service;
       
        public GetAllProductsHandler(IProductService service)
        {
            _service = service;
        }

        public async Task<ListResponse<Product>> Handle(GetAllProductsQuery request, CancellationToken cancellationToken)
        {
            return await _service.GetAllAsync(request.filter);
        }
    }

}
