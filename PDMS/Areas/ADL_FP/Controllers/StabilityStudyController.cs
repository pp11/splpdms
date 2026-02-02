using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class StabilityStudyController : Controller
    {
        private StabilityStudyDAO _primaryDao = new StabilityStudyDAO();

        // GET: ADL_FP/StabilityStudy
        public ActionResult frmStabilityStudy()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetParameter(String ProjectNo, String TestReqNo)
        {
            var data = _primaryDao.GetParameter(ProjectNo, TestReqNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult InsertOrUpdateData(AdlStabilityStudyMst StabilityMst, List<AdlStabilityStudyDtl> StabilityDtl, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertOrUpdateData(StabilityMst, StabilityDtl, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmStabilityStudy");
            }
            catch
            {
                return View("frmStabilityStudy");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SearchDtl(string MstID)
        {
            var data = _primaryDao.SearchDtl(MstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptStabilityStudy()
        {
            return View();
        }

        public ActionResult GetProjectListForStabilityRpt()
        {
            var data = _primaryDao.GetProjectListForStabilityRpt();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetStabilityRpt(string ProjectNo)
        {
            var data = _primaryDao.GetStabilityRpt(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}