using PDMS.Areas.QA.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.QA.Controllers
{
    [LoginChecker]
    public class DocumentsReceiveController : Controller
    {
        // GET: QA/DocumentsReceive
        private readonly DocumentsReceiveDAO _primaryDao = new DocumentsReceiveDAO();

        public ActionResult frmDocumentsReceive()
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
        public ActionResult GetSendDocList(string ProjectNo, string ItemName, string SendNo)
        {
            var data = _primaryDao.GetSendDocList(ProjectNo, ItemName, SendNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult SaveDocumentsReceive(DocumentsReceiveMst mst, List<DocumentsReceiveDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveDocumentsReceive(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmDocumentsReceive");
            }
            catch
            {
                return View("frmDocumentsReceive");
            }
        }

        [HttpGet]
        public ActionResult GetDocReceiveMstList()
        {
            var data = _primaryDao.GetDocReceiveMstList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDocReceiveDtlList(string mstId)
        {
            int id = Convert.ToInt32(mstId);
            var data = _primaryDao.GetDocReceiveDtlList(id);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPendingDocList(string ProjectNo, string ItemName, string MstID)
        {
            var data = _primaryDao.GetPendingDocList(ProjectNo, ItemName, MstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}