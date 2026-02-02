using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class ProposalApprovalUnitSelectionController : Controller
    {
        private ProposalApprovalUnitSelectionDAO primaryDAO = new ProposalApprovalUnitSelectionDAO();

        public ActionResult frmProposalApprovalUnitSelection(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        public ActionResult GetExistingProjectApprovalList(string department)
        {
            var data = primaryDAO.GetExistingProjectApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetNewProductProposalApprovalList(string department)
        {
            var data = primaryDAO.GetNewProductProposalApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateProductProposalApproval(ProjectApprovalMst projectApprovalMst, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateProductProposalApproval(projectApprovalMst, formName, deptName))
                {
                    return Json(new { Mode = primaryDAO.IUMode, Code = primaryDAO.MaxCode, Status = "Yes", });
                }
                return View("frmProposalApprovalUnitSelection");
            }
            catch
            {
                return View("frmProposalApprovalUnitSelection");
            }
        }
    }
}