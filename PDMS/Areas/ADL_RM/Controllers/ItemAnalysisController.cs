using PDMS.Areas.ADL_RM.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_RM.Controllers
{
    [LoginChecker]
    public class ItemAnalysisController : Controller
    {
        // GET: ADL_RM/ItemAnalysis

        private ItemAnalysisDAO primaryDAO = new ItemAnalysisDAO();

        public ActionResult frmItemAnalysis()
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
        public ActionResult GetItemList(string ProjectNo)
        {
            var data = primaryDAO.GetItemList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertItemAnalysis(AdlRmItemAnalysi master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertItemAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmItemAnalysis");
            }
            catch
            {
                return View("frmItemAnalysis");
            }
        }

        public ActionResult UpdateItemAnalysis(AdlRmItemAnalysi master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateItemAnalysis(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmItemAnalysis");
            }
            catch
            {
                return View("frmItemAnalysis");
            }
        }

        [HttpGet]
        public ActionResult GetItemAnalysisList()
        {
            var data = primaryDAO.GetItemAnalysisList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptItemAnalysisStADLRM()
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
        public ActionResult ItemAnalysisStADLRMForReport(string projNo)
        {
            var data = primaryDAO.ItemAnalysisStADLRMForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}