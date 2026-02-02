using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class FinalStpSpecPrepareController : Controller
    {
        // GET: ADL_FP/FinalStpSpecPrepare

        private FinalStpSpecPrepareDAO primaryDAO = new FinalStpSpecPrepareDAO();

        public ActionResult frmFinalStpSpecPrepare()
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
        public ActionResult InsertFinalStpSpecPrepare(AdlFpFinalStpSpecPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertFinalStpSpecPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFinalStpSpecPrepare");
            }
            catch
            {
                return View("frmFinalStpSpecPrepare");
            }
        }

        public ActionResult UpdateFinalStpSpecPrepare(AdlFpFinalStpSpecPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateFinalStpSpecPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFinalStpSpecPrepare");
            }
            catch
            {
                return View("frmFinalStpSpecPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetFinalStpSpecPrepareList()
        {
            var data = primaryDAO.GetFinalStpSpecPrepareList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDuplicateMethod(string ProjectNo, string MethodType)
        {
            string no = primaryDAO.GetDuplicateMethod(ProjectNo, MethodType);
            return Json(new { Code = no });
        }
    }
}