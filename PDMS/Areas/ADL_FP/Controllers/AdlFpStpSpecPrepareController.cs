using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class AdlFpStpSpecPrepareController : Controller
    {
        private readonly AdlFpStpSpecPrepareDAO _primaryDao = new AdlFpStpSpecPrepareDAO();

        // GET: FD/AdlFpStpSpecPrepare
        public ActionResult frmAdlFpStpSpecPrepare()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(AdlFpStpSpecPrepare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmAdlFpStpSpecPrepare");
            }
            catch
            {
                return View("frmAdlFpStpSpecPrepare");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(AdlFpStpSpecPrepare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmAdlFpStpSpecPrepare");
            }
            catch
            {
                return View("frmAdlFpStpSpecPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDuplicateMethod(string ProjectNo, string MethodType)
        {
            string no = _primaryDao.GetDuplicateMethod(ProjectNo, MethodType);
            return Json(new { Code = no });
        }
    }
}