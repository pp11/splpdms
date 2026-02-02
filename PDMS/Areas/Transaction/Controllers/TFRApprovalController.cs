using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class TFRApprovalController : Controller
    {
        private TFRApprovalDAO primaryDAO = new TFRApprovalDAO();

        public ActionResult frmTFRApproval()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetNotApprovedTFRList()
        {
            var data = primaryDAO.GetNotApprovedTFRList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetApprovedTFRList()
        {
            var data = primaryDAO.GetApprovedTFRList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateTFRApprovalMST(TfrMst TFRApprovalMstDb, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateTFRApprovalMST(TFRApprovalMstDb, formName, deptName))
                {
                    return Json(new { Mode = primaryDAO.IUMode, Status = "Yes", });
                }
                return View("frmTFRApproval");
            }
            catch
            {
                return View("frmTFRApproval");
            }
        }
    }
}