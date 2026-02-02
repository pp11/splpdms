using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.QA.DAO;
using PDMS.Common;
using System.Data;
using System.Web.Mvc;

namespace PDMS.Areas.QA.Controllers
{
    [LoginChecker]
    public class QARptController : Controller
    {
        private QARptDAO primaryDAO = new QARptDAO();

        public ActionResult frmQARpt()
        {
            ViewBag.Msg = "";
            return View();
        }

        [HttpPost]
        public ActionResult GetProjectList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetProjectList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult frmQARpt(string ReportName, string ReportData, string ItemTypeCode, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            ReportDocument rd = new ReportDocument();
            string reportPath = Server.MapPath("~/Areas/QA/Reports");
            DataTable dt = null;
            switch (ReportName)
            {
                case "QA Logbook":
                    dt = primaryDAO.GetQALogbookList(ReportData, ItemTypeCode, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptLogBook.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "MFR Report":
                    // dt = primaryDAO.GetMFRRPT(ReportData);
                    reportPath = reportPath + "/rptMFStudy.rpt";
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

            //rd.SetParameterValue("fromDate", FromDate);
            //rd.SetParameterValue("toDate", ToDate);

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