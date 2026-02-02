using PDMS.Areas.Transaction.DAO;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    public class ActivityTaskController : Controller
    {
        private ActivityTaskDAO primaryDAO = new ActivityTaskDAO();

        [HttpGet]
        public ActionResult GetActivityList()
        {
            var data = primaryDAO.GetActivityList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTaskList(string ActivityID)
        {
            var data = primaryDAO.GetTaskList(ActivityID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}