using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class StabilityBatchTrialController : Controller
    {
        private StabilityBatchTrialDAO primaryDAO = new StabilityBatchTrialDAO();

        // GET: FD/StabilityBatchTrial
        public ActionResult frmStabilityBatchTrial()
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
        public ActionResult InsertStabilityBatchTrial(FDStabilityBatchTrial master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertStabilityBatchTrial(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmStabilityBatchTrial");
            }
            catch
            {
                return View("frmStabilityBatchTrial");
            }
        }

        public ActionResult UpdateStabilityBatchTrial(FDStabilityBatchTrial master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateStabilityBatchTrial(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmStabilityBatchTrial");
            }
            catch
            {
                return View("frmStabilityBatchTrial");
            }
        }

        [HttpGet]
        public ActionResult GetStabilityBatchTrialList()
        {
            var data = primaryDAO.GetStabilityBatchTrialList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}