using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class LaunchingStatusController : Controller
    {
        private readonly LaunchingStatusDAO _primaryDao = new LaunchingStatusDAO();
        // GET: PMD/LaunchingStatus
        public ActionResult frmLaunchingStatus(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalList()
        {
            var data = _primaryDao.GetProposalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertData(ProductLaunchingStatu master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID, slno = _primaryDao.MaxCode });
                }
                return View("frmLaunchingStatus");
            }
            catch
            {
                return View("frmLaunchingStatus");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(ProductLaunchingStatu master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmLaunchingStatus");
            }
            catch
            {
                return View("frmLaunchingStatus");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptPendingProLaunch()
        {
            return View();
        }


        public ActionResult frmRptDateWiseLncingPrdct()
        {
            return View();
        }

        [HttpPost]
        public ActionResult DateWiseLauncingProductDetails(string FromDate, string ToDate, string Department)
        {
            try
            {
                var data = _primaryDao.DateWiseLauncingProductDetails(FromDate, ToDate, Department);
                return Json(data, JsonRequestBehavior.AllowGet);
            }
            catch
            {
                return View("frmLaunchingStatus");
            }
        }

        [HttpGet]
        public ActionResult PendingProLaunchForReport()
        {
            var data = _primaryDao.PendingProLaunchForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}