using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class SecondaryPackagingCheckingController : Controller
    {
        private readonly SecondaryPackagingCheckingDAO _primaryDao = new SecondaryPackagingCheckingDAO();

        // GET: FD/LiteratureReview
        public ActionResult frmSecondaryPackagingChecking(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertData(SecondaryPackagingCheckDtl master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSecondaryPackagingChecking");
            }
            catch
            {
                return View("frmSecondaryPackagingChecking");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(SecondaryPackagingCheckDtl master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSecondaryPackagingChecking");
            }
            catch
            {
                return View("frmSecondaryPackagingChecking");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}