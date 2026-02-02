using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using System.Data;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class TSDRptController : Controller
    {
        private TSDRptDAO primaryDAO = new TSDRptDAO();

        public ActionResult frmTSDRpt()
        {
            ViewBag.Msg = "";
            return View();
        }

        [HttpPost]
        public ActionResult GetAllProposalFromMFR(string FromDate, string ToDate)
        {
            var data = primaryDAO.GetAllProposalFromMFR(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetApprovedTFRList(string FromDate, string ToDate)
        {
            var data = primaryDAO.GetApprovedTFRList(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPDInformList(string FromDate, string ToDate)
        {
            var data = primaryDAO.GetPDInformList(FromDate, ToDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPendingFinalRequisitionList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetPendingFinalRequisitionList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetQuotationDetailsList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetQuotationDetailsList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetFinalizeRequisiitonList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetFinalizeRequisiitonList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemListByRequisitionNo(string RequisitionNo)
        {
            var data = primaryDAO.GetItemListByRequisitionNo(RequisitionNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetComparativeItemListByRequisitionNo(string RequisitionNo)
        {
            var data = primaryDAO.GetComparativeItemListByRequisitionNo(RequisitionNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetComparativeStatementList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetComparativeStatementList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPurchaseOrderProjectList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetPurchaseOrderProjectList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionWisePriceApprProjectList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            var data = primaryDAO.GetRequisitionWisePriceApprProjectList(FromDate, ToDate, CompanyCode, CompanyUnitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPurchaseOrderRequisitionNoByProjNoList(string ProjectNo)
        {
            var data = primaryDAO.GetPurchaseOrderRequisitionNoByProjNoList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPriceApprovalRequisitionNoByProjNoList(string ProjectNo)
        {
            var data = primaryDAO.GetPriceApprovalRequisitionNoByProjNoList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult frmTSDRpt(string ReportName, string ProposalNo, string ProjectNo, string RequisitionNo, string RequisitionNoByProjNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode, string ItemName, string ItemTypeName)
        {
            ReportDocument rd = new ReportDocument();
            string reportPath = Server.MapPath("~/Areas/TSD/Reports");
            DataTable dt = null;
            switch (ReportName)
            {
                case "Proposal Pending for TFR":
                    dt = primaryDAO.GetProposalPendingTFRRPT(ProposalNo, FromDate, ToDate);
                    reportPath = reportPath + "/rptPendingTFR.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "TFR Details":
                    dt = primaryDAO.GetTFRDetailsRPT(ProposalNo, FromDate, ToDate);
                    reportPath = reportPath + "/rptTFRDetails2.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Project wise Item Details":
                    dt = primaryDAO.GetProjectwiseItemDetailsRPT(ProjectNo, FromDate, ToDate);
                    reportPath = reportPath + "/rptProjectWiseItemDetails2.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Pending Final Requisition Report":
                    dt = primaryDAO.GetPendingFinalRequisitionRPT(ProjectNo, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptPendingFinalReq.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Quotation Details Report":
                    dt = primaryDAO.GetQuotationDetailsRPT(RequisitionNo, FromDate, ToDate, CompanyCode, CompanyUnitCode, ItemName, ItemTypeName);
                    reportPath = reportPath + "/rptQuotationDetails.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Finalize Requisition":
                    dt = primaryDAO.GetFinalizeRequisitionRPT(RequisitionNo, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptRequisitionFinalize.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Comparative statement":
                    dt = primaryDAO.GetComparativeStatementRPT(RequisitionNo, FromDate, ToDate, CompanyCode, CompanyUnitCode, ItemName, ItemTypeName);
                    reportPath = reportPath + "/rptCompStatement.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Purchase Order":
                    dt = primaryDAO.GetPurchaseOrderRPT(ProjectNo, RequisitionNoByProjNo, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptPurchaseOrder.rpt";
                    rd.Load(reportPath);
                    rd.SetDataSource(dt);
                    rd.Refresh();
                    break;

                case "Requisition Wise Price Approval":
                    dt = primaryDAO.GetRequisitionWisePriceApprovalRPT(ProjectNo, RequisitionNoByProjNo, FromDate, ToDate, CompanyCode, CompanyUnitCode);
                    reportPath = reportPath + "/rptReqPriceApproval.rpt";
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