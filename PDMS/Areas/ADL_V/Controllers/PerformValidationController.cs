using PDMS.Areas.ADL_V.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_V.Controllers
{
    [LoginChecker]
    public class PerformValidationController : Controller
    {
        private readonly PerformValidationDAO _primaryDao = new PerformValidationDAO();

        public ActionResult frmPerformValidation()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertData(AdlValidationPerformValidation master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPerformValidation");
            }
            catch
            {
                return View("frmPerformValidation");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(AdlValidationPerformValidation master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPerformValidation");
            }
            catch
            {
                return View("frmPerformValidation");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}