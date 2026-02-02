using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class PackagingModeInfoController : Controller
    {
        private PackagingModeInfoDAO primaryDAO = new PackagingModeInfoDAO();

        //
        // GET: /Transaction/PackagingModeInfo/
        public ActionResult frmPackagingModeInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetPackagingModeInfoList()
        {
            var data = primaryDAO.GetPackagingModeInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActivePackagingList()
        {
            var data = primaryDAO.GetActivePackagingList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertPackagingMode(PackagingModeInfo master)
        {
            try
            {
                if (primaryDAO.InsertPackagingMode(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPackagingModeInfo");
            }
            catch (Exception)
            {
                return View("frmPackagingModeInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdatePackagingMode(PackagingModeInfo master)
        {
            try
            {
                if (primaryDAO.UpdatePackagingMode(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPackagingModeInfo");
            }
            catch (Exception)
            {
                return View("frmPackagingModeInfo");
            }
        }
    }
}