using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDBatchTrialController : Controller
    {
        private FDBatchTrialDAO primaryDAO = new FDBatchTrialDAO();

        public ActionResult frmFDBatchTrial()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForFDBatchTrial()
        {
            var data = primaryDAO.GetProjectListForFDBatchTrial();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetFDBatchTrialList()
        {
            var data = primaryDAO.GetFDBatchTrialList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateFDBatchTrial(FDBatchTrial master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateFDBatchTrial(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return Json(new { Status = "No" });
            }
            catch
            {
                return Json(new { Status = "No" });
            }
        }

        public ActionResult frmRptFDBatchTrialHtry()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForReport()
        {
            var data = primaryDAO.GetProjectForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult FDBatchTrialHtryForReport(string projNo)
        {
            var data = primaryDAO.FDBatchTrialHtryForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}