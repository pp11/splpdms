using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class ComparativeStatementCommentsController : Controller
    {
        private ComparativeStatementCommentsDAO primaryDAO = new ComparativeStatementCommentsDAO();

        public ActionResult frmComparativeStatementComments()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForComparativeStatement()
        {
            var data = primaryDAO.GetProjectListForComparativeStatement();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetComparativeStatementList()
        {
            var data = primaryDAO.GetComparativeStatementList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionInfoByProjectNo(string ProjectNo)
        {
            var data = primaryDAO.GetRequisitionInfoByProjectNo(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemDtlInfoByRequisitionNo(string RequisitionNo)
        {
            var data = primaryDAO.GetItemDtlInfoByRequisitionNo(RequisitionNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        //[HttpPost]
        //public ActionResult GetQuotationDtlInfoByQuotationMstID(string QuotationMstID)
        //{
        //    var data = primaryDAO.GetQuotationDtlInfoByQuotationMstID(QuotationMstID);
        //    return Json(data, JsonRequestBehavior.AllowGet);
        //}
        [HttpPost]
        public ActionResult GetCSDtlInfoByCsMstId(string CSMstId)
        {
            var data = primaryDAO.GetCSDtlInfoByCsMstId(CSMstId);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        //[HttpPost]
        //public ActionResult GetComparativeStatementDtlInfoByCSMstID(string QuotationMstID)
        //{
        //    var data = primaryDAO.GetComparativeStatementDtlInfoByCSMstID(QuotationMstID);
        //    return Json(data, JsonRequestBehavior.AllowGet);
        //}

        [HttpPost]
        public ActionResult InsertOrUpdateComparativeStatement(string CSMstID, List<TsdCSDtl> tsdCSDtlDb, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdateComparativeStatement(CSMstID, tsdCSDtlDb, formName, deptName))
            {
                return Json(new { Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }
    }
}