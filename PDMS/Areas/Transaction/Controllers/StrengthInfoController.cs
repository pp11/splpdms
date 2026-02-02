using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class StrengthInfoController : Controller
    {
        private StrengthInfoDAO primaryDAO = new StrengthInfoDAO();

        // GET: /Transaction/StrengthInfo/
        public ActionResult frmStrengthInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GeStrengthInfoList()
        {
            var data = primaryDAO.GeStrengthInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveStrengthInfoList()
        {
            var data = primaryDAO.GetActiveStrengthInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertStrength(StrengthInfo master)
        {
            try
            {
                if (primaryDAO.InsertStrength(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmStrengthInfo");
            }
            catch (Exception)
            {
                return View("frmStrengthInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateStrength(StrengthInfo master)
        {
            try
            {
                if (primaryDAO.UpdateStrength(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmStrengthInfo");
            }
            catch (Exception)
            {
                return View("frmStrengthInfo");
            }
        }
    }
}