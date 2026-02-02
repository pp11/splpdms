using CrystalDecisions.CrystalReports.Engine;
using CrystalDecisions.Shared;
using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Data;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class ManufacturingFeasibilityController : Controller
    {
        private readonly ManufacturingFeasibilityStudyDAO primaryDAO = new ManufacturingFeasibilityStudyDAO();

        #region Study

        // GET: FD/ManufacturingFeasibility
        public ActionResult frmManufacturingFeasibilityStudy()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalListForManufactureFeasibility()
        {
            var data = primaryDAO.GetProposalListForManufactureFeasibility();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateManufactureFeasibility(ManufacturingFeasibilityStudy mfs, string formName, string deptName)
        {
            
                if (primaryDAO.InsertOrUpdateManufactureFeasibility(mfs, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmManufacturingFeasibilityStudy");
          
           
        }

        [HttpGet]
        public ActionResult GetProposalManufactureList()
        {
            var data = primaryDAO.GetProposalManufactureList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        #endregion Study

        #region MF Report

        public ActionResult frmManufacturingFeasibilityReport()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalListForReport()
        {
            var data = primaryDAO.GetProposalListForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateMFReports(ManufacturerFeasibilityReport mfr, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateMFReports(mfr, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmManufacturingFeasibilityReport");
            }
            catch
            {
                return View("frmManufacturingFeasibilityReport");
            }
        }

        [HttpGet]
        public ActionResult GetFeasibilityReportList()
        {
            var data = primaryDAO.GetFeasibilityReportList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetAllFeasibilityReport(string ProposalNo)
        {
            ReportDocument rd = new ReportDocument();
            string reportPath = Server.MapPath("~/Areas/FD/Reports");
            DataTable dt = null;

            string ReportName = "Manufacturing Feasibility Study";
            dt = primaryDAO.GetMFStudyRPT(ProposalNo);
            reportPath = reportPath + "/rptMFStudy2.rpt";
            rd.Load(reportPath);
            rd.SetDataSource(dt);
            rd.Refresh();
            if (dt.Rows.Count > 0)
            {
                string rptName = ReportName;
                rd.ExportToHttpResponse(ExportFormatType.PortableDocFormat, System.Web.HttpContext.Current.Response, false, rptName);
                rd.Close();
                rd.Dispose();
                return View();
            }
            rd.Close();
            rd.Dispose();
            ViewBag.Msg = "No Data Found";
            return View();
        }

        #endregion MF Report
    }
}