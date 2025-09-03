using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web;
using WEBLAFARYAT.Interfaces;

namespace LicoreriaSystem.Repository
{

    public class RApiReniec : IPeticionAuth
    {
        private string url_api_reniec = ConfigurationManager.AppSettings["API-RENIEC"];
        private string token = ConfigurationManager.AppSettings["TOKEN-API-SUNAT"];
        public Task<object> PeticionGet(string metodo, string data)
        {
            throw new NotImplementedException();
        }

        public async Task<object> PeticionGetSD(string metodo)
        {
 
            using (HttpClient client = new HttpClient())
            {
                client.DefaultRequestHeaders.Authorization =
                    new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                    HttpResponseMessage response = await client.GetAsync(url_api_reniec + metodo);
                
                    string result = await response.Content.ReadAsStringAsync();
                    var content = await response.Content.ReadAsStringAsync();
                    return content;
                
            }
        }

        public Task<object> PeticionPost(string metodo, Dictionary<string, object> diccionario)
        {
            throw new NotImplementedException();
        }

        public Task<object> PeticionPost(string metodo, HttpPostedFileBase files)
        {
            throw new NotImplementedException();
        }

        public Task<object> PeticionPostArray(string metodo, int[] arreglo)
        {
            throw new NotImplementedException();
        }
    }
}
