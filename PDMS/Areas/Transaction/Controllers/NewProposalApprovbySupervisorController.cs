using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class NewProposalApprovbySupervisorController : Controller
    {
        private NewProposalApprovbySupervisorDAO primaryDAO = new NewProposalApprovbySupervisorDAO();

        public ActionResult frmNewproposalApprovbySupervisor(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalApprovbySupervisorList(string department)
        {
            var data = primaryDAO.GetProposalApprovbySupervisorList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetProposalInfo(string department)
        {
            var data = primaryDAO.GetProposalInfo(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult CheckNewProductProposal(ProposalMst proposalMst, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.CheckNewProductProposal(proposalMst, formName, deptName))
                {
                    return Json(new { Mode = primaryDAO.IUMode, Status = "Yes", });
                }
                return View("frmNewproposalApprovbySupervisor");
            }
            catch
            {
                return View("frmNewproposalApprovbySupervisor");
            }
        }
    }
}