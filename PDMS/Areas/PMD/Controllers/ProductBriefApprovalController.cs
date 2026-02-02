using System.Data;
using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;
using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class ProductBriefApprovalController : Controller
    {
        private readonly ProductBriefApprovalDAO _primaryDao = new ProductBriefApprovalDAO();
        private PMDRptDAO pmdRptDAO = new PMDRptDAO();
        // GET: PMD/ProductBriefApproval
        public ActionResult frmProductBriefApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList(string department)
        {
            var data = _primaryDao.GetProjectList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertOrUpdateProductBriefApproval(ProductBriefApproval mst, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertOrUpdateProductBriefApproval(mst, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmProductBriefApproval");
            }
            catch
            {
                return View("frmProductBriefApproval");
            }
        }

        [HttpGet]
        public ActionResult GetBriefApprovalList(string department)
        {
            var data = _primaryDao.GetBriefApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
        [HttpGet]
        public ActionResult GetBriefReport(string ProjectNo)
        {
            ReportDocument rd = new ReportDocument();
            string reportPath = Server.MapPath("~/Areas/PMD/Reports");
            DataTable dt = null;

            string ReportName = "Product Brief";
            dt = pmdRptDAO.GetProductBriefRPT(ProjectNo);
            reportPath = reportPath + "/rptProductBrief2.rpt";
            rd.Load(reportPath);
            rd.SetDataSource(dt);
            rd.Refresh();
            if (dt.Rows.Count > 0)
            {
                string rptName = ReportName;
                rd.ExportToHttpResponse(ExportFormatType.PortableDocFormat, System.Web.HttpContext.Current.Response, false, rptName);
                rd.Close();
                rd.Dispose();
                return View();
            }
            rd.Close();
            rd.Dispose();
            ViewBag.Msg = "No Data Found";
            return View();
        }
    }
}