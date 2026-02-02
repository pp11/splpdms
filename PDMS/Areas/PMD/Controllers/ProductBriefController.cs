using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class ProductBriefController : Controller
    {
        private readonly ProductBriefDAO _primaryDao = new ProductBriefDAO();

        [HttpGet]
        public ActionResult GetProjectList(string department)
        {
            var data = _primaryDao.GetProjectList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetProjectBriefList(string department)
        {
            var data = _primaryDao.GetProjectBriefList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        // GET: PMD/ProductBrief
        public ActionResult frmProductBrief(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        public ActionResult InsertOrUpdateProductBrief(ProductBrief mst, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertOrUpdateProductBrief(mst, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmProductBrief");
            }
            catch
            {
                return View("frmProductBrief");
            }
        }
    }
}