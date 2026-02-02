using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class NewProductProposalController : Controller
    {
        private NewProductProposalDAO primaryDAO = new NewProductProposalDAO();

        public ActionResult frmNewProductProposal(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetNewProductProposalList(string department)
        {
            var data = primaryDAO.GetNewProductProposalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetAllProductProposalList()
        {
            var data = primaryDAO.GetAllProductProposalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetExistingProductList(string proposalNo)
        {
            var data = primaryDAO.GetExistingProductList(proposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult DeleteExistingProduct(string proposalMarBdDtlID)
        {
            if (primaryDAO.DeleteExistingProduct(proposalMarBdDtlID))
            {
                return Json(new { Mode = primaryDAO.IUMode, Status = "Yes" });
            }

            return Json(new { Status = "No" });
        }

        [HttpGet]
        public ActionResult GetReferenceProductList(string proposalNo)
        {
            var data = primaryDAO.GetReferenceProductList(proposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult DeleteReferenceProduct(string proposalRefProdID)
        {
            if (primaryDAO.DeleteReferenceProduct(proposalRefProdID))
            {
                return Json(new { Mode = primaryDAO.IUMode, Status = "Yes" });
            }

            return Json(new { Status = "No" });
        }

        [HttpPost]
        public ActionResult InsertOrUpdateNewProductProposal(ProposalMst proposalMst, List<ProposalMarketBdDtl> proposalMarketBdDtl, List<ProposalReferenceDtl> proposalReferenceDtl, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateNewProductProposal(proposalMst, proposalMarketBdDtl, proposalReferenceDtl, formName, deptName))
            {
                return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            return Json(new { Status = "No" });
        }

        public ActionResult frmRptDptCompleteActivity()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForReport()
        {
            var data = primaryDAO.GetProjectForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult DptCompleteActivityForReport(string proposalNo, string dptShortName)
        {
            var data = primaryDAO.DptCompleteActivityForReport(proposalNo, dptShortName);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}