using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class DocumentViewController : Controller
    {
        
        private DocumentViewDAO primaryDAO = new DocumentViewDAO();
        public ActionResult frmDocumentView()
        {
            return View();
        }
        public ActionResult GetFormList()
        {
            var data = primaryDAO.GetFormList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult GetApprovedProposalList()
        {
            var data = primaryDAO.GetApprovedProposalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public JsonResult GetDocInfo(string PrNo,string FormName)
        {
            var data = primaryDAO.GetDocInfo(PrNo, FormName);

            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}