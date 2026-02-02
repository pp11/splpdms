using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class PpmPrepareApprovalController : Controller
    {
        private PpmPrepareApprovalDAO _primaryDao = new PpmPrepareApprovalDAO();

        // GET: PMD/PpmPrepareApproval
        public ActionResult frmPpmPrepareApproval(string id)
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
        public ActionResult InsertPpmPrepareApproval(PMDPpmPrepareAndApproval master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertPpmPrepareApproval(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPpmPrepareApproval");
            }
            catch
            {
                return View("frmPpmPrepareApproval");
            }
        }

        public ActionResult UpdatePpmPrepareApproval(PMDPpmPrepareAndApproval master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdatePpmPrepareApproval(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPpmPrepareApproval");
            }
            catch
            {
                return View("frmPpmPrepareApproval");
            }
        }

        [HttpGet]
        public ActionResult GetPpmPrepareApprovalList()
        {
            var data = _primaryDao.GetPpmPrepareApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}