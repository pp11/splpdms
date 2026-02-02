using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.FD.DAO;
using PDMS.Common;
using System.Data;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDRptController : Controller
    {
        private FDRptDAO primaryDAO = new FDRptDAO();

        public ActionResult frmFDRpt()
        {
            ViewBag.Msg = "";
            return View();
        }

        [HttpPost]
        public ActionResult GetFeasibilityReportList(string FromDate, string ToDate)
        {
            var data = primaryDAO.GetFeasibilityReportList(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPoPvBatctDetailsList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetPoPvBatctDetailsList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPoReceiveDetailsList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetPoReceiveDetailsList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMFRMarketAnalysisList()
        {
            var data = primaryDAO.GetMFRMarketAnalysisList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult frmFDRpt(string ReportName, string ProposalNo, string ProjectNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            ReportDocument rd = new ReportDocument();
            string reportPath = Server.MapPath("~/Areas/FD/Reports");
            DataTable dt = null;
            switch (ReportName)
            {
                case "Manufacturing Feasibility Study":
                    dt = primaryDAO.GetMFStudyRPT(ProposalNo, FromDate, ToDate);
                    reportPath = reportPath + "/rptMFStudy2.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "MFR Report":
                    dt = primaryDAO.GetMFRRPT(ProjectNo);
                    reportPath = reportPath + "/rptMFStudy.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "PO/PV batch Details":
                    dt = primaryDAO.GetPoPvBatchDetailsRPT(ProjectNo, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptPOPVBatchDtls.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "PO Receive Details":
                    dt = primaryDAO.GetPoReceiveDetailsRPT(ProjectNo, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptPORecvDetails.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                default:
                    rd.Close();
                    rd.Dispose();
                    ViewBag.Msg = "Report Not Found";
                    return View();
            }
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