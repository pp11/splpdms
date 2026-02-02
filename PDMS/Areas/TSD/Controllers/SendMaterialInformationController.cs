using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class SendMaterialInformationController : Controller
    {
        private SendMaterialInformationDAO primaryDAO = new SendMaterialInformationDAO();

        public ActionResult frmSendMaterialInformation()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalList()
        {
            var data = primaryDAO.GetProposalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetEmployeeList()
        {
            var data = primaryDAO.GetEmployeeList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetDepartmentList()
        {
            var data = primaryDAO.GetDepartmentList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
        [HttpGet]
        public ActionResult GetAllProposals()
        {
            var data = primaryDAO.GetAllProposals();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetProposalDetails(string proposalNo)
        {
            var data = primaryDAO.GetProposalDetails(proposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateSendMaterial(FrmTdsMaterialSending TSDMaterialSendInfo, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateSendMaterial(TSDMaterialSendInfo, formName, deptName))
            {
                return Json(new { ID = primaryDAO.MaxID, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }

        [HttpGet]
        public ActionResult GetTSDSendMaterialInfo(DateTime? startDate, DateTime? endDate)
        {
            var data = primaryDAO.GetTSDSendMaterialInfo(startDate, endDate);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}