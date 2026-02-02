using PDMS.Areas.ADL_V.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_V.Controllers
{
    [LoginChecker]
    public class PrepareValidationController : Controller
    {
        private readonly PrepareValidationDAO _primaryDao = new PrepareValidationDAO();

        public ActionResult frmPrepareValidation()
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
        public ActionResult InsertData(AdlValidationPrepareValidation master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrepareValidation");
            }
            catch
            {
                return View("frmPrepareValidation");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(AdlValidationPrepareValidation master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPrepareValidation");
            }
            catch
            {
                return View("frmPrepareValidation");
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