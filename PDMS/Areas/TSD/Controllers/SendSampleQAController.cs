using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class SendSampleQAController : Controller
    {
        private SendSampleQADAO primaryDAO = new SendSampleQADAO();

        public ActionResult frmSendSampleQA()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForSendSampleQA()
        {
            var data = primaryDAO.GetProjectListForSendSampleQA();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemInfoByPoNo(string poNo)
        {
            var data = primaryDAO.GetItemInfoByPoNo(poNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateSendSampleQA(TSDSampleSendInfo tsdSampleSendInfo, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateSendSampleQA(tsdSampleSendInfo, formName, deptName))
            {
                return Json(new { ID = primaryDAO.MaxID, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult GetSendSampleQAList()
        {
            var data = primaryDAO.GetSendSampleQAList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptReqWiseSendSample()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForReport()
        {
            var data = primaryDAO.GetProjectForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult ReqWiseSampaleSendDetailsReport(string projNo)
        {
            var data = primaryDAO.ReqWiseSampaleSendDetailsReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}