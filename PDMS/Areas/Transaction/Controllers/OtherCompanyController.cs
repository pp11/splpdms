using System.Web.Mvc;
using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;

namespace PDMS.Areas.Transaction.Controllers
{
    //[LoginChecker]
    public class OtherCompanyController : Controller
    {
        private OtherCompanyDAO primaryDAO = new OtherCompanyDAO();

        // GET: Transaction/OtherCompany
        public ActionResult frmOtherCompanyInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetCompanyList()
        {
            var data = primaryDAO.GetOtherCompanyList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertCompanyInfo(PharmaCompanyInfo master)
        {
            try
            {
                if (primaryDAO.InsertCompanyInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmOtherCompanyInfo");
            }
            catch
            {
                return View("frmOtherCompanyInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateCompanyInfo(PharmaCompanyInfo master)
        {
            try
            {
                if (primaryDAO.UpdateCompanyInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmOtherCompanyInfo");
            }
            catch
            {
                return View("frmOtherCompanyInfo");
            }
        }
    }
}