using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class FpMethodValidationController : Controller
    {
        // GET: MicroBiology/FpMethodValidation

        private FpMethodValidationDAO primaryDAO = new FpMethodValidationDAO();

        public ActionResult frmFpMethodValidation()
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
        public ActionResult InsertFpMethodValidation(MicroFpMethodValidation master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertFpMethodValidation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpMethodValidation");
            }
            catch
            {
                return View("frmFpMethodValidation");
            }
        }

        public ActionResult UpdateFpMethodValidation(MicroFpMethodValidation master, string formName, string deptName)
        {
            //string empName = HttpContext.Session["empName"].ToString();
            //string date = DateTime.Now.ToString("dd/mm/yyyy");

            try
            {
                if (primaryDAO.UpdateFpMethodValidation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpMethodValidation");
            }
            catch
            {
                return View("frmFpMethodValidation");
            }
        }

        [HttpGet]
        public ActionResult GetFpMethodValidationList()
        {
            var data = primaryDAO.GetFpMethodValidationList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}