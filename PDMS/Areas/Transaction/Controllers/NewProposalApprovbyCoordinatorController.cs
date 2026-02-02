using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class NewProposalApprovbyCoordinatorController : Controller
    {
        private NewProposalApprovbyCoordinatorDAO primaryDAO = new NewProposalApprovbyCoordinatorDAO();

        public ActionResult frmNewProposalApprovbyCoordinator(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalList(string department)
        {
            var data = primaryDAO.GetProposalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetProposalApprovbyCoordinatorList(string department)
        {
            var data = primaryDAO.GetProposalApprovbyCoordinatorList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult ApproveNewProductProposal(ProposalMst proposalMst, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.ApproveNewProductProposal(proposalMst, formName, deptName))
                {
                    return Json(new { Mode = primaryDAO.IUMode, Status = "Yes", });
                }
                return View("frmNewProposalApprovbyCoordinator");
            }
            catch
            {
                return View("frmNewProposalApprovbyCoordinator");
            }
        }
    }
}