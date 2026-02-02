using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class QuotationInvitationReceivedController : Controller
    {
        private QuotationInvitationReceivedDAO primaryDAO = new QuotationInvitationReceivedDAO();

        public ActionResult frmQuotationInvitationReceived()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForQuotation()
        {
            var data = primaryDAO.GetProjectListForQuotation();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetQuotationInvitationReceivedList()
        {
            var data = primaryDAO.GetQuotationInvitationReceivedList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionInfoByProjectNo(string ProjectNo)
        {
            var data = primaryDAO.GetRequisitionInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemDtlInfoByRequisitionNo(string RequisitionNo)
        {
            var data = primaryDAO.GetItemDtlInfoByRequisitionNo(RequisitionNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetQuotationDtlInfoByQuotationMstId(string QuotationMstID)
        {
            var data = primaryDAO.GetQuotationDtlInfoByQuotationMstId(QuotationMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetVendorInfoList(string itemTypeCode)
        {
            var data = primaryDAO.GetVendorInfoList(itemTypeCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult IsCSExist(string finalizeNo, string itemTypeCode, string itemName)
        {
            var data = primaryDAO.IsCSExist(finalizeNo, itemTypeCode, itemName);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateQuotationInvitationReceived(TSDQuotationMst tsdQuotationMstDb, List<TSDQuotationDtl> tsdQuotationDtlsDb, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateQuotationInvitationReceived(tsdQuotationMstDb, tsdQuotationDtlsDb, formName, deptName))
            {
                return Json(new { Code = primaryDAO.MaxCode, ID = primaryDAO.MaxID, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }
    }
}