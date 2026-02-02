using PDMS.Areas.FD.DAO;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    public class PurchaseRequisitionReceiveController : Controller
    {
        private PurchaseReuisitionReceiveDAO primaryDAO = new PurchaseReuisitionReceiveDAO();

        public ActionResult frmPurchaseRequisitionReceive()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForPurchaseRequisitionReceive()
        {
            var data = primaryDAO.GetProjectListForPurchaseRequisitionReceive();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPOInfoByRequisitionNo(string RequisitionNo)
        {
            var data = primaryDAO.GetPOInfoByRequisitionNo(RequisitionNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}