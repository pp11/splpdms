using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;


namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class MFRHMApprovalController : Controller
    {
        private MFRHMApprovalDAO primaryDAO = new MFRHMApprovalDAO();

        // GET: PMD/MFRHMApproval
        public ActionResult frmMFRHMApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalListForHMApproval(string department)
        {
            var data = primaryDAO.GetProposalListForHMApproval(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMFRHMApprovalList(string department)
        {
            var data = primaryDAO.GetMFRHMApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateMFRMST(MfrMst MfrMstDb, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateMFRMST(MfrMstDb, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmMFRHMApproval");
            }
            catch
            {
                return View("frmMFRHMApproval");
            }
        }
    }
}