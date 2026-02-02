using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class PriceApprovalController : Controller
    {
        private readonly PriceApprovalDAO _primaryDao = new PriceApprovalDAO();

        public ActionResult frmPriceApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertPriceApproval(PMDPriceApproval master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertPriceApproval(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPriceApproval");
            }
            catch
            {
                return View("frmPriceApproval");
            }
        }

        public ActionResult UpdatePriceApproval(PMDPriceApproval master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdatePriceApproval(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPriceApproval");
            }
            catch
            {
                return View("frmPriceApproval");
            }
        }

        [HttpGet]
        public ActionResult GetPriceApprovalList()
        {
            var data = _primaryDao.GetPriceApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptPriceApproval()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetPriceApprovalReport()
        {
            var data = _primaryDao.GetPriceApprovalReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}