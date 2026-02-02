using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class SendDocToRAFController : Controller
    {
        private SendDocToRAFDAO primaryDAO = new SendDocToRAFDAO();

        // GET: FD/SendDocToRAF
        public ActionResult frmSendDocToRAF()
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
        public ActionResult InsertSendDocToRAF(FDSendDocToRAF master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertSendDocToRAF(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSendDocToRAF");
            }
            catch
            {
                return View("frmSendDocToRAF");
            }
        }

        public ActionResult UpdateSendDocToRAF(FDSendDocToRAF master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateSendDocToRAF(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSendDocToRAF");
            }
            catch
            {
                return View("frmSendDocToRAF");
            }
        }

        [HttpGet]
        public ActionResult GetSendDocToRAFList()
        {
            var data = primaryDAO.GetSendDocToRAFList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}