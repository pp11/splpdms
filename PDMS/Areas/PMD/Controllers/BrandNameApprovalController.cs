using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class BrandNameApprovalController : Controller
    {
        private readonly BrandNameApprovalDAO _primaryDao = new BrandNameApprovalDAO();

        // GET:PMD/ForwardAnnexure
        public ActionResult frmBrandNameApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpPost]
        public ActionResult InsertOrUpdateData(PMDBrandApproval branbdMst, List<PMDBrandApprovalMarketedBrand> BrandMarketed, List<PMDBrandApprovalProposedBrand> BrandProposed, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertOrUpdateData(branbdMst, BrandMarketed, BrandProposed, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmBrandNameApproval");
            }
            catch
            {
                return View("frmBrandNameApproval");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SearchMarketedBrand(string BrandApprovalMstID)
        {
            var data = _primaryDao.SearchMarketedBrand(BrandApprovalMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SearchProposedBrand(string BrandApprovalMstID)
        {
            var data = _primaryDao.SearchProposedBrand(BrandApprovalMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptBrandNameApproval()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetBrandNameApprovalRpt()
        {
            var data = _primaryDao.GetBrandNameApprovalRpt();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}