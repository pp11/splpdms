using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class MethodTransferController : Controller
    {
        private MethodTransferDAO primaryDAO = new MethodTransferDAO();

        // GET: ADL_FP/MethodTransfer
        public ActionResult frmMethodTransfer()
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
        public ActionResult InsertMethodTransfer(AdlFpMethodTransfer master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertMethodTransfer(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmMethodTransfer");
            }
            catch
            {
                return View("frmMethodTransfer");
            }
        }

        public ActionResult UpdateMethodTransfer(AdlFpMethodTransfer master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateMethodTransfer(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmMethodTransfer");
            }
            catch
            {
                return View("frmMethodTransfer");
            }
        }

        [HttpGet]
        public ActionResult GetMethodTransferList()
        {
            var data = primaryDAO.GetMethodTransferList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}