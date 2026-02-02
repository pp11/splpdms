using PDMS.Areas.RA_FACTORY.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.RA_FACTORY.Controllers
{
    [LoginChecker]
    public class SendDtlSampleController : Controller
    {
        private SendDtlSampleDAO primaryDAO = new SendDtlSampleDAO();

        public ActionResult frmSendDtlSample()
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
        public ActionResult InsertSendDtlSample(RAFSendDtlSampleToPMD master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertSendDtlSample(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSendDtlSample");
            }
            catch
            {
                return View("frmSendDtlSample");
            }
        }

        public ActionResult UpdateSendDtlSample(RAFSendDtlSampleToPMD master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateSendDtlSample(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSendDtlSample");
            }
            catch
            {
                return View("frmSendDtlSample");
            }
        }

        [HttpGet]
        public ActionResult GetSendDtlSampleList()
        {
            var data = primaryDAO.GetSendDtlSampleList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}