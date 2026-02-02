using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class ApproveAnnexureController : Controller
    {
        private readonly ApproveAnnexureDAO _primaryDao = new ApproveAnnexureDAO();

        // GET:RA_FACTORY/ApproveAnnexure
        public ActionResult frmApproveAnnexure(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(ApproveAnnexure master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmApproveAnnexure");
            }
            catch
            {
                return View("frmApproveAnnexure");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(ApproveAnnexure master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmApproveAnnexure");
            }
            catch
            {
                return View("frmApproveAnnexure");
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