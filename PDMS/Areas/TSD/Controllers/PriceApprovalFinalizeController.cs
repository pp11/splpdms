using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class PriceApprovalFinalizeController : Controller
    {
        private readonly PriceApprovalFinalizeDAO _primaryDao = new PriceApprovalFinalizeDAO();

        // GET: TSD/PriceApprovalFinalize
        public ActionResult frmPriceApprovalFinal()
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
        public ActionResult GetRequisitionList(string projNo)
        {
            var data = _primaryDao.GetRequisitionList(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SaveData(TSDReqPriceApprovalDtl mst, string formName, string deptName,string ProjectNo)
        {
            try
            {
                if (_primaryDao.SaveData(mst, formName, deptName , ProjectNo))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPriceApprovalFinal");
            }
            catch
            {
                return View("frmPriceApprovalFinal");
            }
        }

        [HttpGet]
        public ActionResult GetApprovalList()
        {
            var data = _primaryDao.GetApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult IsPOExist(string finalizeNo, string itemTypeCode, string itemName)
        {
            var data = _primaryDao.IsPOExist(finalizeNo, itemTypeCode, itemName);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}