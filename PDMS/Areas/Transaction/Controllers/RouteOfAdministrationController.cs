using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class RouteOfAdministrationController : Controller
    {
        private RouteOfAdministrationDAO primaryDAO = new RouteOfAdministrationDAO();

        public ActionResult frmRouteOfAdministration()
        {
            return View();
        }

        public ActionResult GetActiveRouteOfAdministrationList()
        {
            var data = primaryDAO.GetActiveRouteOfAdministrationList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetRouteOfAdministrationList()
        {
            var data = primaryDAO.GetRouteOfAdministrationList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertRouteOfAdministration(RouteOfAdministration master)
        {
            try
            {
                if (primaryDAO.InsertRouteOfAdministration(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmRouteOfAdministration");
            }
            catch
            {
                return View("frmRouteOfAdministration");
            }
        }

        [HttpPost]
        public ActionResult UpdateRouteOfAdministration(RouteOfAdministration master)
        {
            try
            {
                if (primaryDAO.UpdateRouteOfAdministration(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmRouteOfAdministration");
            }
            catch
            {
                return View("frmRouteOfAdministration");
            }
        }
    }
}