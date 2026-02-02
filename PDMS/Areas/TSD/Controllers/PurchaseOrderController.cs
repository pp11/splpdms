using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class PurchaseOrderController : Controller
    {
        private PurchaseOrderDAO primaryDAO = new PurchaseOrderDAO();

        public ActionResult frmPurchaseOrder()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForPurchaseOrder()
        {
            var data = primaryDAO.GetProjectListForPurchaseOrder();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetPurchaseOrderList()
        {
            var data = primaryDAO.GetPurchaseOrderList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPurchaseOrderDtlList(string poMstID)
        {
            var data = primaryDAO.GetPurchaseOrderDtlList(poMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetFinalRequisitionInfoByProjectNo(string ProjectNo)
        {
            var data = primaryDAO.GetFinalRequisitionInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPRDtlInfo(string FinalizeNo, string ManufacturerName, string SupplierName, string LocalAgentName)
        {
            var data = primaryDAO.GetPRDtlInfo(FinalizeNo, ManufacturerName, SupplierName, LocalAgentName);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdatePurchaseOrder(PoMst poMst, List<PoDtl> poDtlDb, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdatePurchaseOrder(poMst, poDtlDb, formName, deptName))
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