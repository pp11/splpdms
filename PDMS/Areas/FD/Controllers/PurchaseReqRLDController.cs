using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PurchaseReqRLDController : Controller
    {
        private readonly PurchaseReqRLDDAO _primaryDao = new PurchaseReqRLDDAO();

        // GET: FD/PurchaseReqRLD
        public ActionResult frmPurchaseReqRLD()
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
        public ActionResult SaveRequsition(RequisitionRld mst, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveRequsition(mst, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPurchaseReqRLD");
            }
            catch
            {
                return View("frmPurchaseReqRLD");
            }
        }

        [HttpGet]
        public ActionResult GetRequisitionList()
        {
            var data = _primaryDao.GetRequisitionList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        // GET: FD/PurchaseReqRLD
        public ActionResult frmRptRLDList()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForReport()
        {
            var data = _primaryDao.GetProjectListForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

    }
}