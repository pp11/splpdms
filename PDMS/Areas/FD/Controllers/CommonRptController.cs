using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.FD.DAO;
using PDMS.Common;
using System.Data;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class CommonRptController : Controller
    {
        private CommonRptDAO primaryDAO = new CommonRptDAO();

        public ActionResult frmCommonRpt()
        {
            ViewBag.Msg = "";
            return View();
        }

        [HttpPost]
        public ActionResult GetRequisitionProjectList(string ItemTypeCode, string FromDate, string ToDate, string Department)
        {
            var data = primaryDAO.GetRequisitionProjectList(ItemTypeCode, FromDate, ToDate, Department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult frmCommonRpt(string ReportName, string ReportData, string ItemTypeCode, string FromDate, string ToDate)
        {
            ReportDocument rd = new ReportDocument();
            string reportPath = Server.MapPath("~/Areas/FD/Reports");
            DataTable dt = null;
            switch (ReportName)
            {
                case "Purchase Requisition":
                    dt = primaryDAO.GetRequisitionList(ReportData, ItemTypeCode, FromDate, ToDate);
                    reportPath = reportPath + "/rptPurchaseReq.rpt";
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

            rd.SetParameterValue("fromDate", FromDate);
            rd.SetParameterValue("toDate", ToDate);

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