using PDMS.Areas.ADL_V.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_V.Controllers
{
    [LoginChecker]
    public class PrepareValidationReportController : Controller
    {
        private readonly PrepareValidationReportDAO _primaryDao = new PrepareValidationReportDAO();

        public ActionResult frmPrepareValidationReport()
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
        public ActionResult InsertData(AdlValidationPrepareValidationReport master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrepareValidationReport");
            }
            catch
            {
                return View("frmPrepareValidationReport");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(AdlValidationPrepareValidationReport master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPrepareValidationReport");
            }
            catch
            {
                return View("frmPrepareValidationReport");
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