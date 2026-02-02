using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class BatchTestResultController : Controller
    {
        private BatchTestResultDAO primaryDAO = new BatchTestResultDAO();

        public ActionResult frmBatchTestResult()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForBatchTestResult()
        {
            var data = primaryDAO.GetProjectListForBatchTestResult();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetBatchTestResultList()
        {
            var data = primaryDAO.GetBatchTestResultList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTestParamDtl(string BatchTestResultMstID)
        {
            var data = primaryDAO.GetTestParamDtl(BatchTestResultMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTrialRequestInfoByProjectNo(string ProjectNo)
        {
            var data = primaryDAO.GetTrialRequestInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTestParamInfoByTestReqNo(string TestReqNo)
        {
            var data = primaryDAO.GetTestParamInfoByTestReqNo(TestReqNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateBatchTestResult(BatchTestResultMst master, List<BatchTestResultDtl> dtl, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateBatchTestResult(master, dtl, formName, deptName))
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