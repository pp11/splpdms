using PDMS.Areas.QA.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.QA.Controllers
{
    [LoginChecker]
    public class QAResultCheckController : Controller
    {
        private readonly QAResultCheckDAO _primaryDao = new QAResultCheckDAO();

        #region frmQACheckRM

        public ActionResult frmQACheckRM()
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
        public ActionResult InsertOrUpdateQAResult(QAItemResultCheck QAItemResultCheck, string formName, string deptName)
        {
            if (_primaryDao.InsertOrUpdateQAResult(QAItemResultCheck, formName, deptName))
            {
                return Json(new { Code = _primaryDao.MaxCode, ID = _primaryDao.MaxID, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult GetQACheckList()
        {
            var data = _primaryDao.GetQACheckList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        #endregion frmQACheckRM

        #region frmQACheckedStatus

        public ActionResult frmQACheckedStatus()
        {
            return View();
        }

        [HttpGet]
        public ActionResult PendingCheckedList()
        {
            var data = _primaryDao.PendingCheckedList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateCheckedStatus(QAItemResultCheck QAItemResultCheck, string formName, string deptName)
        {
            if (_primaryDao.InsertOrUpdateCheckedStatus(QAItemResultCheck, formName, deptName))
            {
                return Json(new { Code = _primaryDao.MaxCode, ID = _primaryDao.MaxID, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult UpdateCheckedList()
        {
            var data = _primaryDao.UpdateCheckedList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        #endregion frmQACheckedStatus

        #region frmQAApprovedStatus

        public ActionResult frmQAApprovedStatus()
        {
            return View();
        }

        [HttpGet]
        public ActionResult PendingApprovalList()
        {
            var data = _primaryDao.UpdateCheckedList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateApprovalStatus(QAItemResultCheck QAItemResultCheck, string formName, string deptName)
        {
            if (_primaryDao.InsertOrUpdateApprovalStatus(QAItemResultCheck, formName, deptName))
            {
                return Json(new { Code = _primaryDao.MaxCode, ID = _primaryDao.MaxID, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult UpdateApprovalList()
        {
            var data = _primaryDao.UpdateApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        #endregion frmQAApprovedStatus
    }
}