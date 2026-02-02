using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class DtlSampleApprovalController : Controller
    {
        private DtlSampleApprovalDAO primaryDAO = new DtlSampleApprovalDAO();

        public ActionResult frmDtlSampleApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertDtlSampleApproval(PMDDtlSampleApproval master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertDtlSampleApproval(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return Json(new { Status = "No" });
            }
            catch
            {
                return Json(new { Status = "No" });
            }
        }

        public ActionResult UpdateDtlSampleApproval(PMDDtlSampleApproval master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateDtlSampleApproval(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return Json(new { Status = "No" });
            }
            catch
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult GetDtlSampleApprovalList()
        {
            var data = primaryDAO.GetDtlSampleApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}