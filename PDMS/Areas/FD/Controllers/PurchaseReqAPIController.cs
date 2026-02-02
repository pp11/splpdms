using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PurchaseReqAPIController : Controller
    {
        private readonly PurchaseReqAPIDAO _primaryDao = new PurchaseReqAPIDAO();

        // GET: FD/PurchaseReqAPI
        public ActionResult frmPurchaseReqAPI()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SaveRequsition(RequisitionApiExMst mst, List<RequisitionApiExDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveRequsition(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPurchaseReqAPI");
            }
            catch
            {
                return View("frmPurchaseReqAPI");
            }
        }

        [HttpGet]
        public ActionResult GetRequisitionList()
        {
            var data = _primaryDao.GetRequisitionList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionDtlList(string mstId)
        {
            var data = _primaryDao.GetRequisitionDtlList(Convert.ToInt32(mstId));
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemListByType(string requisitonApiExNo, string projectno, string ItemTypeCode)
        {
            var data = _primaryDao.GetItemListByType(requisitonApiExNo, projectno, Convert.ToInt32(ItemTypeCode));
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}