using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class GanttChartInitiateController : Controller
    {
        private GanttChartInitiateDAO primaryDAO = new GanttChartInitiateDAO();

        public ActionResult frmGanttChartInitiate(string id)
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
        public ActionResult GetGanttChartList(string department)
        {
            var data = primaryDAO.GetGanttChartList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateGanttChartMST(GanttChartMst ganttChartMStDb, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateGanttChartMST(ganttChartMStDb, formName, deptName))
            {
                return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "No" });
        }
    }
}