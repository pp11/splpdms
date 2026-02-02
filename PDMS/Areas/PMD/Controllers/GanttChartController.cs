using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class GanttChartController : Controller
    {
        private GanttChartDAO primaryDAO = new GanttChartDAO();

        public ActionResult frmGanttChart(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetGanttChartList()
        {
            var data = primaryDAO.GetGanttChartList();
            string departmentCode = System.Web.HttpContext.Current.Session["DepartmentCode"].ToString();
            //return Json(data, JsonRequestBehavior.AllowGet);
            var Data = new { data = data, departmentCode = departmentCode };
            return Json(Data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetActivityListByMstID(string GanttChartMstID)
        {
            var data = primaryDAO.GetActivityListByMstID(GanttChartMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateGanttChartMST(GanttChartMst ganttChartMStDb, List<GanttChartDtl> activityWiseTaskDB, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateGanttChartMST(ganttChartMStDb, activityWiseTaskDB, formName, deptName))
            {
                return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "No" });
        }

        public ActionResult frmRptGanttChart()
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
        public ActionResult GanttChartForReport(string projNo)
        {
            var data = primaryDAO.GanttChartForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

    }
}