using PDMS.Areas.Transaction.DAO;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    public class ItemTypeController : Controller
    {
        private ItemTypeDAO primaryDao = new ItemTypeDAO();

        [HttpGet]
        public ActionResult GetActiveItemTypeList()
        {
            var data = primaryDao.GetActiveItemTypeList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetItemTypeListForApiEx()
        {
            var data = primaryDao.GetItemTypeListForApiEx();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetItemTypeListForTools()
        {
            var data = primaryDao.GetItemTypeListForTools();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}