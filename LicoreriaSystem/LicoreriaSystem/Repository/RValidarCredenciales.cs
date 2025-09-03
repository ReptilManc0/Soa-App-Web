using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System.Web;

namespace LicoreriaSystem.Repository
{
    public class RValidarCredenciales
    {
        private string url_api_auth = ConfigurationManager.AppSettings["API-AUTH"];


        public async Task<object> PeticionGet(string metodo, string data)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_auth + metodo;
            var response = await _httpClient.GetAsync(url + "/" + data);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }

        public async Task<object> PeticionGetSD(string metodo)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_auth + metodo;
            var response = await _httpClient.GetAsync(url);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }

        public async Task<object> PeticionPost(string metodo, Dictionary<string, object> diccionario)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_auth + metodo;
            var dt = JsonConvert.SerializeObject(diccionario);
            var requestContent = new StringContent(dt, Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync(url, requestContent);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }
    }
}