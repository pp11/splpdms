using PDMS.Areas.ADL_V.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_V.Controllers
{
    public class ValidationInitiationController : Controller
    {
        // GET: ADL_V/ValidationInitiation
        private ValidationInitiationDAO primaryDAO = new ValidationInitiationDAO();

        [LoginChecker]
        public ActionResult frmValidationInitiation()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertValidationInitiation(AdlValidationInitiateNumber master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertValidationInitiation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmValidationInitiation");
            }
            catch
            {
                return View("frmValidationInitiation");
            }
        }

        public ActionResult UpdateValidationInitiation(AdlValidationInitiateNumber master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateValidationInitiation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmValidationInitiation");
            }
            catch
            {
                return View("frmValidationInitiation");
            }
        }

        [HttpGet]
        public ActionResult GetValidationInitiationList()
        {
            var data = primaryDAO.GetValidationInitiationList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}