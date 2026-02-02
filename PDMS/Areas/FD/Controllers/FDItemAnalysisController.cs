using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDItemAnalysisController : Controller
    {
        private FDItemAnalysisDAO primaryDAO = new FDItemAnalysisDAO();
        // GET: FD/FDItemAnalysis

        public ActionResult frmFDItemAnalysis()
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
        public ActionResult GetItemDetailsByItemTypeCode(string ItemTypeCode, string ProjectNo, string formName, string deptName)
        {
            var data = primaryDAO.GetItemDetailsByItemTypeCode(ItemTypeCode, ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertFDItemAnalysis(FDItemAnalysi master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertFDItemAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFDItemAnalysis");
            }
            catch
            {
                return View("frmFDItemAnalysis");
            }
        }

        public ActionResult UpdateFDItemAnalysis(FDItemAnalysi master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateFDItemAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFDItemAnalysis");
            }
            catch
            {
                return View("frmFDItemAnalysis");
            }
        }

        public ActionResult GetFDItemAnalysisList()
        {
            var data = primaryDAO.GetFDItemAnalysisList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}