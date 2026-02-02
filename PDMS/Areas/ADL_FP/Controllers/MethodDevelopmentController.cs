using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class MethodDevelopmentController : Controller
    {
        private readonly MethodDevelopmentDAO _primaryDao = new MethodDevelopmentDAO();

        // GET: ADL_FP/AnalysticalMethodDevelope

        public ActionResult frmMethodDevelopment()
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
        public ActionResult InsertMethodDevelopment(AdlFpMethodDevelopment master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertMethodDevelop(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmMethodDevelopment");
            }
            catch
            {
                return View("frmMethodDevelopment");
            }
        }

        public ActionResult UpdateMethodDevelopment(AdlFpMethodDevelopment master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateMethodDevelop(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmMethodDevelopment");
            }
            catch
            {
                return View("frmMethodDevelopment");
            }
        }

        [HttpGet]
        public ActionResult GetMethodDevelopmentList()
        {
            var data = _primaryDao.GetMethodDevelopmentList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}