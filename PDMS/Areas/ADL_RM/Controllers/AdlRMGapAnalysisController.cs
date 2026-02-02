using PDMS.Areas.ADL_RM.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_RM.Controllers
{
    [LoginChecker]
    public class AdlRMGapAnalysisController : Controller
    {
        private AdlRMGapAnalysis primaryDAO = new AdlRMGapAnalysis();

        public ActionResult frmAdlRMGapAnalysis()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertAdlRMGapAnalysis(AdlRmGapAnalysi master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertAdlRMGapAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmAdlRMGapAnalysis");
            }
            catch
            {
                return View("frmAdlRMGapAnalysis");
            }
        }

        public ActionResult UpdateAdlRMGapAnalysis(AdlRmGapAnalysi master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateAdlRMGapAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmAdlRMGapAnalysis");
            }
            catch
            {
                return View("frmAdlRMGapAnalysis");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetAdlRMGapAnalysisList()
        {
            var data = primaryDAO.GetAdlRMGapAnalysisList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}