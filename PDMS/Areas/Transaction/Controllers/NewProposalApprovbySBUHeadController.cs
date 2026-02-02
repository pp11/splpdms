using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class NewProposalApprovbySBUHeadController : Controller
    {
        private NewProposalApprovbySBUHeadDAO primaryDAO = new NewProposalApprovbySBUHeadDAO();


        public ActionResult frmNewProposalApprovebySBUHead(string id)
        {
            ViewData["Department"] = id;
            return View();
        }


        [HttpGet]
        public ActionResult GetProposalApprovbySBUHeadList(string department)
        {
            var data = primaryDAO.GetProposalApprovbySBUHeadList(department);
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
                return View("frmNewproposalApprovebySBUHead");
            }
            catch
            {
                return View("frmNewproposalApprovebySBUHead");
            }
        }

    }
}