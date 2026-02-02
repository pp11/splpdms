using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class NewProductProposalApprovalController : Controller
    {
        private NewProductProposalApprovalDAO primaryDAO = new NewProductProposalApprovalDAO();

        public ActionResult frmNewProductProposalApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetExistingProjectApprovalList()
        {
            var data = primaryDAO.GetExistingProjectApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetNewProductProposalApprovalList(string department)
        {
            var data = primaryDAO.GetNewProductProposalApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateProductProposalApproval(ProjectApprovalDtl projectApprovalDtl, string formName, string deptName, string projectNo)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateProductProposalApproval(projectApprovalDtl, formName, deptName, projectNo))
                {
                    return Json(new { Mode = primaryDAO.IUMode, Status = "Yes", });
                }
                return View("frmNewProductProposalApproval");
            }
            catch
            {
                return View("frmNewProductProposalApproval");
            }
        }
    }
}