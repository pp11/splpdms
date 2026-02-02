using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class CompanyInfoController : Controller
    {
        private CompanyInfoDAO primaryDAO = new CompanyInfoDAO();

        public ActionResult frmCompanyInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetCompanyList()
        {
            var data = primaryDAO.GetCompanyList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveCompanyInfoList()
        {
            var data = primaryDAO.GetActiveCompanyInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetOtherCompanyInfo()
        {
            var data = primaryDAO.GetOtherCompanyInfo();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public object GetActiveCompanyInfoByProposalNo(string ProposalNo)
        {
            var data = primaryDAO.GetActiveCompanyInfoByProposalNo(ProposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertCompanyInfo(CompanyInfo master)
        {
            try
            {
                if (primaryDAO.InsertCompanyInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmCompanyInfo");
            }
            catch
            {
                return View("frmCompanyInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateCompanyInfo(CompanyInfo master)
        {
            try
            {
                if (primaryDAO.UpdateCompanyInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmCompanyInfo");
            }
            catch
            {
                return View("frmCompanyInfo");
            }
        }
    }
}