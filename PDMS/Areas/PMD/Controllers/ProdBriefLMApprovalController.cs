using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class ProdBriefLMApprovalController : Controller
    {
        private readonly ProductBriefApprovalDAO _primaryDao = new ProductBriefApprovalDAO();
        private PMDRptDAO pmdRptDAO = new PMDRptDAO();
        // GET: PMD/ProdBriefLMApproval
        public ActionResult frmProdBriefLMApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList(string department)
        {
            var data = _primaryDao.GetProjectListForLM(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertOrUpdateProductBriefApproval(ProductBriefApproval mst, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertOrUpdateProductBriefApprovalLM(mst, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmProdBriefLMApproval");
            }
            catch
            {
                return View("frmProdBriefLMApproval");
            }
        }

        [HttpGet]
        public ActionResult GetBriefApprovalList(string department)
        {
            var data = _primaryDao.GetBriefApprovalListLM(department);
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