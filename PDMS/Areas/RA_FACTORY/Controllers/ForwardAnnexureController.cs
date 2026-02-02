using PDMS.Areas.RA_FACTORY.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.RA_FACTORY.Controllers
{
    [LoginChecker]
    public class ForwardAnnexureController : Controller
    {
        private readonly ForwardAnnexureDAO _primaryDao = new ForwardAnnexureDAO();

        // GET:RA_FACTORY/ForwardAnnexure
        public ActionResult frmForwardAnnexure()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(ForwardAnnexure master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmForwardAnnexure");
            }
            catch
            {
                return View("frmForwardAnnexure");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(ForwardAnnexure master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmForwardAnnexure");
            }
            catch
            {
                return View("frmForwardAnnexure");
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
    }
}