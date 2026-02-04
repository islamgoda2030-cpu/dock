using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace l.applicaion.DTOs
{
    public class ListResponse<T> 
    {
        public List<T> Items { get; set; } = new();
        public int Total {  get; set; }
        public int Page {  get; set; }
        public int PageSize { get; set; }
    }
}
