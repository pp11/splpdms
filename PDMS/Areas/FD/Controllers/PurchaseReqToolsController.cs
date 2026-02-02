using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PurchaseReqToolsController : Controller
    {
        private readonly PurchaseReqToolsDAO _primaryDao = new PurchaseReqToolsDAO();

        // GET: FD/PurchaseReqTools
        public ActionResult frmPurchaseReqTools()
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
        public ActionResult SaveRequsition(RequisitionToolsMst mst, List<RequisitionToolsDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveRequsition(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPurchaseReqTools");
            }
            catch
            {
                return View("frmPurchaseReqTools");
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
    }
}