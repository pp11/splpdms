using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class ProposalUnitSelectionController : Controller
    {
        private ProposalUnitSelectionDAO primaryDAO = new ProposalUnitSelectionDAO();

        // GET: Transaction/ProposalUnitSelection
        public ActionResult frmProposalUnitSelection()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalListForTSD()
        {
            var data = primaryDAO.GetProposalListForTSD();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetProposalUnitList()
        {
            var data = primaryDAO.GetProposalUnitList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetProposalUnitDetailList(string unitselectMst)
        {
            var data = primaryDAO.GetProposalUnitDetailList(Convert.ToInt32(unitselectMst));
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult DeleteUnitDetails(string unitSelectDtlID)
        {
            if (primaryDAO.DeleteUnitDetails(Convert.ToInt32(unitSelectDtlID)))
            {
                return Json(new { Mode = primaryDAO.IUMode, Status = "Yes" });
            }

            return Json(new { Status = "No" });
        }

        public ActionResult InsertOrUpdateProposalUnit(ProposalUnitSelectionMst proposalUnitSelectionMst, List<ProposalUnitSelectionDtl> proposalUnitSelectionDtl, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateProposalUnit(proposalUnitSelectionMst, proposalUnitSelectionDtl, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmProposalUnitSelection");
            }
            catch
            {
                return View("frmProposalUnitSelection");
            }
        }

        public ActionResult frmRptPendinUnitSelection()
        {
            return View();
        }
    }
}