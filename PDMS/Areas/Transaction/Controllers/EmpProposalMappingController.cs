using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;


namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class EmpProposalMappingController : Controller
    {
        private readonly EmpProposalMappingDAO _primaryDao = new EmpProposalMappingDAO();

        // GET: Transaction/EmpProjectMapping
        public ActionResult frmEmpProposalMapping()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalList()
        {
            var data = _primaryDao.GetProposalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }



        [HttpPost]
        public ActionResult InsertUpdateEmpProposalMap(List<EmpProposalMapping> masterList, string formName, string deptName)
        {
            if (_primaryDao.InsertUpdateEmpProposalMap(masterList, formName, deptName))
            {
                return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            return Json(new { Status = "No" });
        }


        [HttpGet]
        public ActionResult GetMappingList(string unitCode)
        {
            unitCode = HttpContext.Session["UnitCode"].ToString();
            unitCode = unitCode.Replace("\"", " ");
            var data = _primaryDao.EmpProposalMapMaster(unitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult DeleteEmployeeMap(string empMapID, string ProposalNo, string formName)
        {
            int empMpId = Convert.ToInt32(empMapID);

            if (_primaryDao.DeleteEmployeeMap(empMpId, ProposalNo, formName))
            {
                return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            return Json(new { Status = "No" });
        }

        [HttpPost]
        public ActionResult EmpProposalMapDetails(string projNo)
        {
            var data = _primaryDao.EmpProposalMapDetails(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

    }
}