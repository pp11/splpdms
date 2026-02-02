using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class TSDProjectWiseVendorInformationController : Controller
    {
        private TSDProjectWiseVendorInformationDAO primaryDAO = new TSDProjectWiseVendorInformationDAO();

        public ActionResult frmTSDProjectWiseVendorInformation()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProductProposalListForVendorInfo()
        {
            var data = primaryDAO.GetProductProposalListForVendorInfo();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetTSDProjectWiseVendorInfo()
        {
            var data = primaryDAO.GetTSDProjectWiseVendorInfo();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetTSDProjectWiseVendorInfoByItemTypeCode(string ItemTypeCode, string ProposalNo)
        {
            var data = primaryDAO.GetTSDProjectWiseVendorInfoByItemTypeCode(ItemTypeCode, ProposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        //[HttpPost]
        //public ActionResult GetVendorInfoByItemDetails(string ItemTypeCode, string ProposalNo, string ItemDetails)
        //{
        //    var data = primaryDAO.GetVendorInfoByItemDetails(ItemTypeCode, ProposalNo, ItemDetails);
        //    return Json(data, JsonRequestBehavior.AllowGet);
        //}
        [HttpPost]
        public ActionResult GetTSDProjectWiseItemInfoByProposalNo(string ProposalNo)
        {
            var data = primaryDAO.GetTSDProjectWiseItemInfoByProposalNo(ProposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateTSDProjectWiseVendorInfo(TSDProjectWiseVendorInfo tSDProjectWiseVendorInfo, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateTSDProjectWiseVendorInfo(tSDProjectWiseVendorInfo, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmTSDProjectWiseVendorInformation");
            }
            catch
            {
                return View("frmTSDProjectWiseVendorInformation");
            }
        }

        //[HttpPost]
        //public JsonResult GetDocInfo(string ProposalNo)
        //{
        //    var data = primaryDAO.GetDocInfo(ProposalNo);
        //    return Json(data, JsonRequestBehavior.AllowGet);
        //}
    }
}