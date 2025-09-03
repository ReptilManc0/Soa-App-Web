using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.IO;
using System.Linq;
using System.Net.Http.Headers;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using WEBLAFARYAT.Interfaces;

namespace LicoreriaSystem.Repository
{
    public class RRequestAPIWEB : IPeticionAuth
    {
        private string url_api_web = ConfigurationManager.AppSettings["API-WEB"];

        public async Task<object> PeticionGet(string metodo, string data)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_web + metodo;
            var response = await _httpClient.GetAsync(url + "/" + data);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }

        public async Task<object> PeticionGetSD(string metodo)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_web + metodo;
            var response = await _httpClient.GetAsync(url);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }

        public async Task<object> PeticionPost(string metodo, Dictionary<string, object> diccionario)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_web + metodo;
            var dt = JsonConvert.SerializeObject(diccionario);
            var requestContent = new StringContent(dt, Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync(url, requestContent);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }

        
        public async Task<object> PeticionPost(string metodo, HttpPostedFileBase files)
        {
            throw new NotImplementedException();
        }

        public async Task<object> PeticionPostArray(string metodo, int[] arreglo)
        {
            HttpClient _httpClient = new HttpClient();
            string url = url_api_web + metodo;
            string arrayJson = Newtonsoft.Json.JsonConvert.SerializeObject(arreglo);
            var requestContent = new StringContent(arrayJson, Encoding.UTF8, "application/json");
            var response = await _httpClient.PostAsync(url, requestContent);
            var content = await response.Content.ReadAsStringAsync();
            return content;
        }
    }
}