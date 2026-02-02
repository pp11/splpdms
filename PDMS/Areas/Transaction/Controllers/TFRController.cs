using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class TFRController : Controller
    {
        private TFRDAO primaryDAO = new TFRDAO();

        public ActionResult frmTFR()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetAllProposalFromMFR()
        {
            var data = primaryDAO.GetAllProposalFromMFR();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetTFRList()
        {
            var data = primaryDAO.GetTFRList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetSRCIngrList(string TfrMstID)
        {
            var data = primaryDAO.GetSRCIngrList(TfrMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateTFRMST(TfrMst TFRMstDb, List<TfrDtl> TFRDtlDb, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateTFRMST(TFRMstDb, TFRDtlDb, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmTFR");
            }
            catch
            {
                return View("frmTFR");
            }
        }
        [HttpPost]
        public ActionResult GetTsdProjectWiseVendorInfoByProposalNo( string ProposalNo)
        {
            var data = primaryDAO.GetTsdProjectWiseVendorInfoByProposalNo(ProposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        //public ActionResult frmRptPendinUnitSelection()
        //{
        //    return View();
        //}

    }
}