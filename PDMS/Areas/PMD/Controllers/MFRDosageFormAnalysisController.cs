using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class MFRDosageFormAnalysisController : Controller
    {
        private MFRDosageFormAnalysisDAO primaryDAO = new MFRDosageFormAnalysisDAO();

        public ActionResult frmMFRDosageFormAnalysis(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetAllProposalFromMFR(string department)
        {
            var data = primaryDAO.GetAllProposalFromMFR(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMFRDosageFormAnalysisList(string department)
        {
            var data = primaryDAO.GetMFRDosageFormAnalysisList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMfrAvailableDose(string MfrNo)
        {
            var data = primaryDAO.GetMfrAvailableDose(MfrNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMfrDoseStrategy(string MfrNo)
        {
            var data = primaryDAO.GetMfrDoseStrategy(MfrNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateMFRMST(MfrMst MfrMstDb, List<MfrAvailableDoseDtl> MfrAvailableDoseDtlDb, List<MfrDoseStrategyDtl> MfrDoseStrategyDtlDb, List<DocUpInfo> docUpInfo, string TrackNo, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateMFRMST(MfrMstDb, MfrAvailableDoseDtlDb, MfrDoseStrategyDtlDb, docUpInfo, TrackNo, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmMFRDosageFormAnalysis");
            }
            catch
            {
                return View("frmMFRDosageFormAnalysis");
            }
        }
    }
}