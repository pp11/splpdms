using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDBatchTestRequestController : Controller
    {
        private FDBatchTestRequestDAO primaryDAO = new FDBatchTestRequestDAO();

        public ActionResult frmFDBatchTestRequest()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForFDBatchTestRequest()
        {
            var data = primaryDAO.GetProjectListForFDBatchTestRequest();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetFDBatchTestRequestList()
        {
            var data = primaryDAO.GetFDBatchTestRequestList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetFDBatchTestRequesDtl(string batchTestReqMstID)
        {
            var data = primaryDAO.GetFDBatchTestRequesDtl(batchTestReqMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTrialInfoByProjectNo(string ProjectNo)
        {
            var data = primaryDAO.GetTrialInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTestInfoByTrialNo(string ProjectNo, string TrialNo)
        {
            var data = primaryDAO.GetTestInfoByTrialNo(ProjectNo, TrialNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateFDBatchTestRequest(FDBatchTestRequestMst master, List<FDBatchTestRequestDtl> dtl, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateFDBatchTestRequest(master, dtl, formName, deptName))
            {
                return Json(new
                {
                    Code = primaryDAO.MaxCode,
                    Mode = primaryDAO.IUMode,
                    Status = "Yes",
                    ID = primaryDAO.MaxID
                });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }
    }
}