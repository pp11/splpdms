using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class CountryInfoController : Controller
    {
        private CountryInfoDAO primaryDao = new CountryInfoDAO();

        public ActionResult frmCountryInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetCountryList()
        {
            var data = primaryDao.GetCountryList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveCountryList()
        {
            var data = primaryDao.GetActiveCountryList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertCountryInfo(CountryInfo master)
        {
            try
            {
                if (primaryDao.InsertCountryInfo(master))
                {
                    return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
                }
                return View("frmCountryInfo");
            }
            catch (Exception)
            {
                return View("frmCountryInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateCountryInfo(CountryInfo master)
        {
            try
            {
                if (primaryDao.UpdateCountryInfo(master))
                {
                    return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
                }
                return View("frmCountryInfo");
            }
            catch (Exception)
            {
                return View("frmCountryInfo");
            }
        }
    }
}