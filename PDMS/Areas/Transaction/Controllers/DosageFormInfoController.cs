using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class DosageFormInfoController : Controller
    {
        private DosageFormInfoDAO primaryDao = new DosageFormInfoDAO();

        public ActionResult frmDosageFormInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetDosageList()
        {
            var data = primaryDao.GetDosageList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveDosageFormList()
        {
            var data = primaryDao.GetActiveDosageFormList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertDosageFormInfo(DosageFormInfo master)
        {
            try
            {
                if (primaryDao.InsertDosageFormInfo(master))
                {
                    return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
                }
                return View("frmDosageFormInfo");
            }
            catch (Exception)
            {
                return View("frmDosageFormInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateDosageFormInfo(DosageFormInfo master)
        {
            try
            {
                if (primaryDao.UpdateDosageFormInfo(master))
                {
                    return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
                }
                return View("frmDosageFormInfo");
            }
            catch (Exception)
            {
                return View("frmDosageFormInfo");
            }
        }
    }
}