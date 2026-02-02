using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class SecondaryPackagingApprovalController : Controller
    {
        private readonly SecondaryPackagingApprovalDAO _primaryDao = new SecondaryPackagingApprovalDAO();

        public ActionResult frmSecondaryPackagingApproval(string id)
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
        public ActionResult InsertData(SecondaryPackagingApprovalDtl master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSecondaryPackagingApproval");
            }
            catch
            {
                return View("frmSecondaryPackagingApproval");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(SecondaryPackagingApprovalDtl master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSecondaryPackagingApproval");
            }
            catch
            {
                return View("frmSecondaryPackagingApproval");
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