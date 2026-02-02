using PDMS.Areas.QA.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.QA.Controllers
{
    [LoginChecker]
    public class CCRRaiseController : Controller
    {
        private readonly CCRRaiseDAO _primaryDao = new CCRRaiseDAO();

        // GET: QA/CCRRaise
        public ActionResult frmCCRRaise()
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
        public ActionResult InsertOrUpdateCCRRaise(QACcrRaise CCRRaise, string formName, string deptName)
        {
            if (_primaryDao.InsertOrUpdateCCRRaise(CCRRaise, formName, deptName))
            {
                return Json(new { Code = _primaryDao.MaxCode, ID = _primaryDao.MaxID, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult GetCCRList()
        {
            var data = _primaryDao.GetCCRList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}