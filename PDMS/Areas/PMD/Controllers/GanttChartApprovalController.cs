using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class GanttChartApprovalController : Controller
    {
        private GanttChartApprovalDAO primaryDAO = new GanttChartApprovalDAO();

        public ActionResult frmGanttChartApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList(string department)
        {
            var data = primaryDAO.GetProjectList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetGanttChartApprovalList(string department)
        {
            var data = primaryDAO.GetGanttChartApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateGanttChartApprovalMST(GanttChartApprovalDtl ganttChartApprovalMStDb, string projectNo, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateGanttChartApprovalMST(ganttChartApprovalMStDb, projectNo, formName, deptName))
            {
                return Json(new { Code = primaryDAO.MaxID, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            return Json(new { Status = "No" });
        }
    }
}