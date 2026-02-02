using PDMS.Areas.QA.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.QA.Controllers
{
    [LoginChecker]
    public class LogbookController : Controller
    {
        private readonly LogbookDAO _primaryDao = new LogbookDAO();

        public ActionResult frmLogbook()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForLogbook()
        {
            var data = _primaryDao.GetProjectListForLogbook();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetLogbookList()
        {
            var data = _primaryDao.GetLogbookList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionInfoByProjectNo(string ProjectNo)
        {
            var data = _primaryDao.GetRequisitionInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateLogbook(QALogBookEntry qaLogBookEntry, string formName, string deptName)
        {
            if (_primaryDao.InsertOrUpdateLogbook(qaLogBookEntry, formName, deptName))
            {
                return Json(new { Code = _primaryDao.MaxCode, ID = _primaryDao.MaxID, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }
    }
}