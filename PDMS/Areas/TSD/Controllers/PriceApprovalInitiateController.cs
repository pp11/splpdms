using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class PriceApprovalInitiateController : Controller
    {
        private readonly PriceApprovalInitiateDAO _primaryDao = new PriceApprovalInitiateDAO();

        // GET: TSD/PriceApprovalInitiate
        public ActionResult frmPriceApprvInit()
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

        //[HttpPost]
        //public ActionResult GetItemList(string projNo, string reqNo)
        //{
        //    var data = _primaryDao.GetItemList(projNo, reqNo);
        //    return Json(data, JsonRequestBehavior.AllowGet);
        //}

        [HttpPost]
        public ActionResult SaveData(TSDReqPriceApprovalMst mst, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveData(mst, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmPriceApprvInit");
            }
            catch
            {
                return View("frmPriceApprvInit");
            }
        }

        [HttpGet]
        public ActionResult GetPriceList()
        {
            var data = _primaryDao.GetPriceList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}