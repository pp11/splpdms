using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class NewProductProposalFinalApprovalController : Controller
    {
        private NewProductProposalFinalApprovalDAO primaryDAO = new NewProductProposalFinalApprovalDAO();

        public ActionResult frmNewProductProposalFinalApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetNewProductProposalFinalApprovalList(string department)
        {
            var data = primaryDAO.GetNewProductProposalFinalApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetExistingProductProposalFinalApprovalList(string department)
        {
            var data = primaryDAO.GetExistingProductProposalFinalApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetNewProductProposalRecommendList(string ProposalApprovalMstID)
        {
            var data = primaryDAO.GetNewProductProposalRecommendList(ProposalApprovalMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateProductProposalFinalApproval(ProjectApprovalMst projectApprovalMst, string formName, string deptName, string projectNo)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateProductProposalFinalApproval(projectApprovalMst, formName, deptName, projectNo))
                {
                    return Json(new { Mode = primaryDAO.IUMode, Status = "Yes", });
                }
                return View("frmNewProductProposalFinalApproval");
            }
            catch
            {
                return View("frmNewProductProposalFinalApproval");
            }
        }
    }
}