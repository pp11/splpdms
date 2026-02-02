using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class EmpProjectMappingController : Controller
    {
        private readonly EmpProjectMappingDAO _primaryDao = new EmpProjectMappingDAO();

        #region frmEmpProjectMapping

        // GET: Transaction/EmpProjectMapping
        public ActionResult frmEmpProjectMapping()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMappingList(string unitCode)
        {
            unitCode = HttpContext.Session["UnitCode"].ToString();
            unitCode = unitCode.Replace("\"", " ");
            var data = _primaryDao.EmpProjectMapMaster(unitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertUpdateEmpProjectMap(List<EmpProjectMapping> masterList, string formName, string deptName)
        {
            if (_primaryDao.InsertUpdateEmpProjectMap(masterList, formName, deptName))
            {
                return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            return Json(new { Status = "No" });
        }

        [HttpPost]
        public ActionResult DeleteEmployeeMap(string empMapID, string projectNo, string formName)
        {
            int empMpId = Convert.ToInt32(empMapID);

            if (_primaryDao.DeleteEmployeeMap(empMpId, projectNo, formName))
            {
                return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            return Json(new { Status = "No" });
        }

        [HttpPost]
        public ActionResult EmpProjectMapDetails(string projNo)
        {
            var data = _primaryDao.EmpProjectMapDetails(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        #endregion frmEmpProjectMapping

        #region frmRptEmpProjectMapping

        public ActionResult frmRptEmpProjectMapping()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForReport()
        {
            var data = _primaryDao.GetProjectForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult EmpProjectMapDetailsForReport(string projNo)
        {
            var data = _primaryDao.EmpProjectMapDetailsForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        #endregion frmRptEmpProjectMapping
    }
}