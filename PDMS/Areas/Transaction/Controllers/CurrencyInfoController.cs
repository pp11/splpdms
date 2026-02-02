using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class CurrencyInfoController : Controller
    {
        private CurrencyInfoDAO primaryDao = new CurrencyInfoDAO();

        public ActionResult frmCurrencyInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetCurrencyList()
        {
            var data = primaryDao.GetCurrencyList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveCurrencyList()
        {
            var data = primaryDao.GetActiveCurrencyList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertCurrencyInfo(CurrencyInfo master)
        {
            try
            {
                if (primaryDao.InsertCurrencyInfo(master))
                {
                    return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
                }
                return View("frmCurrencyInfo");
            }
            catch (Exception)
            {
                return View("frmCurrencyInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateCurrencyInfo(CurrencyInfo master)
        {
            try
            {
                if (primaryDao.UpdateCurrencyInfo(master))
                {
                    return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
                }
                return View("frmCurrencyInfo");
            }
            catch (Exception)
            {
                return View("frmCurrencyInfo");
            }
        }
    }
}