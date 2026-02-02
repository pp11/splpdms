using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class MFRMarketAnalysisController : Controller
    {
        private MFRMarketAnalysisDAO primaryDAO = new MFRMarketAnalysisDAO();

        public ActionResult frmMFRMarketAnalysis(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalInfo(string department)
        {
            var data = primaryDAO.GetProposalInfo(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMFRMarketAnalysisList(string department)
        {
            var data = primaryDAO.GetMFRMarketAnalysisList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMfrMarketAnalysisDt(string MfrNo)
        {
            var data = primaryDAO.GetMfrMarketAnalysisDt(MfrNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMfrDirectCompititorDtl(string MfrNo)
        {
            var data = primaryDAO.GetMfrDirectCompititorDtl(MfrNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMfrIndirectCompititorDtl(string MfrNo)
        {
            var data = primaryDAO.GetMfrIndirectCompititorDtl(MfrNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMfrLeadingBrandPriceDtl(string MfrNo)
        {
            var data = primaryDAO.GetMfrLeadingBrandPriceDtl(MfrNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateMFRMST(MfrMst MfrMstDb, List<MfrMarketAnalysisDtl> MfrMarketAnalysisDtlDb, List<MfrDirectCompititorDtl> MfrDirectCompititorDtlDb, List<MfrIndirectCompititorDtl> MfrIndirectCompititorDtlDb, List<MfrLeadingBrandPriceDtl> MfrLeadingBrandPriceDtlDb, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateMFRMST(MfrMstDb, MfrMarketAnalysisDtlDb, MfrDirectCompititorDtlDb, MfrIndirectCompititorDtlDb, MfrLeadingBrandPriceDtlDb, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmMFRMarketAnalysis");
            }
            catch
            {
                return View("frmMFRMarketAnalysis");
            }
        }
    }
}