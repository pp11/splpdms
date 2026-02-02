using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class StabilityResultShareController : Controller
    {
        private readonly StabilityResultShareDAO _primaryDao = new StabilityResultShareDAO();

        // GET:FD/eviewAnnexur
        public ActionResult frmStabilityResultShare()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(FDStabilityResultShare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmStabilityResultShare");
            }
            catch
            {
                return View("frmStabilityResultShare");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDStabilityResultShare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmStabilityResultShare");
            }
            catch
            {
                return View("frmStabilityResultShare");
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