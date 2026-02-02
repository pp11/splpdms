using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PrototypeTrialController : Controller
    {
        private readonly PrototypeTrialDAO _primaryDao = new PrototypeTrialDAO();

        // GET: FD/PrototypeTrial
        public ActionResult frmPrototypeTrial()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(FDPrototypeTrial master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrototypeTrial");
            }
            catch
            {
                return View("frmPrototypeTrial");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDPrototypeTrial master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrototypeTrial");
            }
            catch
            {
                return View("frmPrototypeTrial");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            //return Json(data, JsonRequestBehavior.AllowGet);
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