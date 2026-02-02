using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using System.Collections.Generic;
using System.Data;
using System.Reflection;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class PMDRptController : Controller
    {
        private PMDRptDAO primaryDao = new PMDRptDAO();

        public ActionResult frmPMDRpt()
        {
            ViewBag.Msg = "";
            return View();
        }

        [HttpPost]
        public ActionResult GetProductProposalList(string FromDate, string ToDate)
        {
            var data = primaryDao.GetProductProposalList(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetProjectBriefList(string FromDate, string ToDate)
        {
            var data = primaryDao.GetProjectBriefList(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetGanttChartList(string FromDate, string ToDate)
        {
            var data = primaryDao.GetGanttChartList(FromDate,ToDate);
            var Data = new { data = data };
            return Json(Data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMappingList()
        {
            var data = primaryDao.EmpProjectMapMaster();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
       

        [HttpPost]
        public ActionResult GetProjectApprovalList(string FromDate, string ToDate)
        {
            var data = primaryDao.GetProjectApprovalList(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMFRList()
        {
            var data = primaryDao.GetMFRList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult frmPMDRpt(string ReportName, string ReportData, string FromDate, string ToDate)
        {
            ReportDocument rd = new ReportDocument();
            string ReportPath = Server.MapPath("~/Areas/PMD/Reports");
            DataTable dt = null;
            switch (ReportName)
            {
                case "Product Proposal":
                    //List<VW_RPT_NewProductProposal> productProposalList = primaryDao.GetProductProposalRPT(ReportData);
                    //dt = productProposalList;
                    dt = primaryDao.GetProductProposalRPT(ReportData, FromDate, ToDate);
                    ReportPath = ReportPath + "/rptProductProposal2.rpt";
                    rd.Load(ReportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    //rd.SetParameterValue("From", model.FromDate);
                    //rd.SetParameterValue("To", model.ToDate);
                    break;

                case "Proposal Approval":
                    dt = primaryDao.GetProposalApprovalRPT(ReportData, FromDate, ToDate);
                    ReportPath = ReportPath + "/rptProposalApproval2.rpt";
                    rd.Load(ReportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Gantt Chart":
                    dt = primaryDao.GetGanttChartRPT(ReportData);
                    ReportPath = Server.MapPath("~/Areas/Transaction/Reports/rptGanttChart.rpt");
                    rd.Load(ReportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Product Brief":
                    dt = primaryDao.GetProductBriefRPT(ReportData);
                    ReportPath = ReportPath + "/rptProductBrief2.rpt";
                    rd.Load(ReportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "MFR Report":
                    dt = primaryDao.GetMFRRPT(ReportData);
                    ReportPath = ReportPath + "/rptMFR.rpt";
                    rd.Load(ReportPath);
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
                //rd.ExportToHttpResponse(ExportFormatType.RichText, System.Web.HttpContext.Current.Response, false, rptName);
                rd.Close();
                rd.Dispose();
                return View();
            }
            rd.Close();
            rd.Dispose();
            ViewBag.Msg = "No Data Found";
            return View();
        }

        public DataTable ToDataTable<T>(List<T> items)
        {
            DataTable dataTable = new DataTable(typeof(T).Name);

            //Get all the properties
            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);

            foreach (PropertyInfo prop in Props)
            {
                dataTable.Columns.Add(prop.Name);
            }

            foreach (T item in items)
            {
                var values = new object[Props.Length];

                for (int i = 0; i < Props.Length; i++)
                {
                    values[i] = Props[i].GetValue(item, null);
                }
                dataTable.Rows.Add(values);
            }

            //put a breakpoint here and check datatable
            return dataTable;
        }

        public ActionResult frmMFRRptHTML()
        {        
            return View();
        }

        [HttpGet]
        public ActionResult GetMFRProposalListRPT()
        {
            var data = primaryDao.GetMFRProposalListRPT();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptProposalSummary()
        {
            return View();
        }

        [HttpPost]
        public ActionResult ProductSummaryDateWise(string FromDate, string ToDate, string Department)
        {
            try
            {
                var data = primaryDao.ProductSummaryDateWise(FromDate, ToDate, Department);
                return Json(data, JsonRequestBehavior.AllowGet);
            }
            catch
            {
                return View("frmRptProposalSummary");
            }
        }
    }

}