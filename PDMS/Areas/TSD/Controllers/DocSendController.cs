using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class DocSendController : Controller
    {
        private readonly DocSendDAO _primaryDao = new DocSendDAO();

        // GET: TSD/DocSend
        public ActionResult frmDocSend()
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
        public ActionResult GetItemDetailsByItemTypeCode(string ItemTypeCode, string ProjectNo)
        {
            var data = _primaryDao.GetItemDetailsByItemTypeCode(ItemTypeCode, ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult SaveDocSend(TSDSendDocumentsMst mst, List<TSDSendDocumentsDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveDocSend(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmDocSend");
            }
            catch
            {
                return View("frmDocSend");
            }
        }

        [HttpGet]
        public ActionResult GetDocSendMstList()
        {
            var data = _primaryDao.GetDocSendMstList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDocSendDtlList(string mstId)
        {
            int id = Convert.ToInt32(mstId);
            var data = _primaryDao.GetDocSendDtlList(id);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetCount(string DocTrackCode)
        {
            int no = _primaryDao.GetDocTrack(DocTrackCode);
            return Json(new { Code = no });
        }
    }
}