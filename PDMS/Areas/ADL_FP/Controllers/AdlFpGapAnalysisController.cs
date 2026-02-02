using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class AdlFpGapAnalysisController : Controller
    {
        private readonly AdlFpGapAnalysisDAO _primaryDao = new AdlFpGapAnalysisDAO();

        // GET: ADL_FP/AdlFpGapAnalysis
        public ActionResult frmAdlFpGapAnalysis()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertAdlFpGapAnalysis(AdlFpGapAnalysi master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertAdlFpGapAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return Json(new { Status = "No"});
            }
            catch
            {
                return View("frmAdlFpGapAnalysis");
            }
        }

        public ActionResult UpdateAdlFpGapAnalysis(AdlFpGapAnalysi master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateAdlFpGapAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmAdlFpGapAnalysis");
            }
            catch
            {
                return View("frmAdlFpGapAnalysis");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetAdlFpGapAnalysisList()
        {
            var data = _primaryDao.GetAdlFpGapAnalysisList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}