using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class PurchaseRequisitionFinalizeController : Controller
    {
        private PurchaseRequisitionFinalizeDAO primaryDAO = new PurchaseRequisitionFinalizeDAO();

        public ActionResult frmPurchaseRequisitionFinalize()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForPR()
        {
            var data = primaryDAO.GetProjectListForPR();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetPurchaseRequisitionList()
        {
            var data = primaryDAO.GetPurchaseRequisitionList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionInfoByProjectNo(string ProjectNo)
        {
            var data = primaryDAO.GetRequisitionInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPRDetailsByRequisitionNo(string RequisitionNo)
        {
            var data = primaryDAO.GetPRDetailsByRequisitionNo(RequisitionNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPRDetailsByRequisitionFinalizeMstID(string RequisitionFinalizeMstID)
        {
            var data = primaryDAO.GetPRDetailsByRequisitionFinalizeMstID(RequisitionFinalizeMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult IsQuotationExist(string finalizeNo)
        {
            var data = primaryDAO.IsQuotationExist(finalizeNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdatePurchaseRequisitionFinalize(TSDRequisitionFinalizeMst tsdRequisitionFinalizeMstDb, List<TSDRequisitionFinalizeDtl> tsdRequisitionFinalizeDtlsDb, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdatePurchaseRequisitionFinalize(tsdRequisitionFinalizeMstDb, tsdRequisitionFinalizeDtlsDb, formName, deptName))
            {
                return Json(new { Code = primaryDAO.MaxCode, ID = primaryDAO.MaxID, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        public ActionResult frmRptPurchaseRequisitionHtry()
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
        public ActionResult PurchaseRequisitionHtryForReport(string projNo)
        {
            var data = primaryDAO.PurchaseRequisitionHtryForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}