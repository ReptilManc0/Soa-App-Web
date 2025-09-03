using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Web;

namespace WEBLAFARYAT.Interfaces
{
    internal interface IPeticionAuth
    {
        Task<object> PeticionPost(string metodo, Dictionary<string, object> diccionario);
        Task<object> PeticionPostArray(string metodo, int[] arreglo);
        Task<object> PeticionGet(string metodo, string data);
        Task<object> PeticionGetSD(string metodo);
        Task<object> PeticionPost(string metodo, HttpPostedFileBase files);
    }
}
