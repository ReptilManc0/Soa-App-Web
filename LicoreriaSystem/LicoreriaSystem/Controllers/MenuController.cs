using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Security;
using System.Web.SessionState;

namespace WEBLAFARYAT.Controllers
{
    public class MenuController : Controller
    {
        // GET: Menu
        public ActionResult Index(FormCollection formCollection)
        {
            //Valida datos envidos del formulario del login
            //if (formCollection.Count > 0 && formCollection["tipo"] == "LOG")
            //{
            //    ViewData["id"] = formCollection["idpersonal"];
            //    ViewData["user"] = formCollection["usuario"];
            //    ViewData["data"] = formCollection["datos"];
            //    ViewData["perfil"] = formCollection["perfil"];
            //    System.Web.HttpContext.Current.Session["idpersonal"] = formCollection["idpersonal"];
            //    System.Web.HttpContext.Current.Session["user"] = formCollection["usuario"];
            //    System.Web.HttpContext.Current.Session["data"] = formCollection["datos"];
            //    System.Web.HttpContext.Current.Session["perfil"] = formCollection["perfil"];
            //}
            ////Valida el contenido enviado desde el boton de NotFound
            //if (formCollection.Count > 0 && formCollection["tipo"] == "NF")
            //{
            //    ViewData["user"] = System.Web.HttpContext.Current.Session["user"];
            //    ViewData["data"] = System.Web.HttpContext.Current.Session["data"];
            //    ViewData["perfil"] = System.Web.HttpContext.Current.Session["perfil"];
            //}
            ////Valida si es que la variable session idpersonal existe, de lo contrario redirige a login
            //if (Convert.ToInt32(System.Web.HttpContext.Current.Session["idpersonal"]) == 0
            //    && System.Web.HttpContext.Current.Session["idpersonal"] == null)
            //{
            //    return RedirectToAction("Index","Home");
            //}
            
            return View();
        }
        [HttpGet]
        public ActionResult CloseSession()
        {
            System.Web.HttpContext.Current.Session["idpersonal"] = null;
            /*Session.Clear();
            Session.Abandon();
            FormsAuthentication.SignOut();*/
            return RedirectToAction("Index", "Home");
        }
    }
}