using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    public class SendValidationTestRequestController : Controller
    {
        private SendValidationTestRequestDAO primaryDAO = new SendValidationTestRequestDAO();

        [LoginChecker]
        public ActionResult frmSendValidationTestRequest()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertSendValidationTestRequest(FDSendValidationRequest master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertSendValidationTestRequest(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSendValidationTestRequest");
            }
            catch
            {
                return View("frmSendValidationTestRequest");
            }
        }

        public ActionResult UpdateSendValidationTestRequest(FDSendValidationRequest master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateSendValidationTestRequest(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSendValidationTestRequest");
            }
            catch
            {
                return View("frmSendValidationTestRequest");
            }
        }

        [HttpGet]
        public ActionResult GetSendValidationTestRequestList()
        {
            var data = primaryDAO.GetSendValidationTestRequestList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}