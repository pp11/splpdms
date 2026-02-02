using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class SecondaryPackagingDevelopmentController : Controller
    {
        private readonly SecondaryPackagingDevelopmentDAO _primaryDao = new SecondaryPackagingDevelopmentDAO();

        // GET: PMD/SecondaryPackagingDevelopment
        public ActionResult frmSecondaryPackagingDevelopment(string id)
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
        public ActionResult InsertData(SecondaryPackaging master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSecondaryPackagingDevelopment");
            }
            catch
            {
                return View("frmSecondaryPackagingDevelopment");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(SecondaryPackaging master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSecondaryPackagingDevelopment");
            }
            catch
            {
                return View("frmSecondaryPackagingDevelopment");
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