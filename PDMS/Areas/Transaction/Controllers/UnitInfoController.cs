using PDMS.Areas.Transaction.DAO;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    public class UnitInfoController : Controller
    {
        private UnitInfoDAO primaryDAO = new UnitInfoDAO();

        public ActionResult GetUnitInfo()
        {
            var data = primaryDAO.GetUnitInfo();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}