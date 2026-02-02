using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class PrimaryPackagingController : Controller
    {
        private PrimaryPackagingDAO primaryDAO = new PrimaryPackagingDAO();

        public ActionResult frmPrimaryPackaging(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult SavePrimaryPackaging(PrimaryPackagingMst mst, List<PrimaryPackagingDtl> dtls)
        {
            try
            {
                if (primaryDAO.SavePrimaryPackaging(mst, dtls))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmPrimaryPackaging");
            }
            catch
            {
                return View("frmPrimaryPackaging");
            }
        }

        [HttpGet]
        public ActionResult GetPrimaryPackagingMstList()
        {
            var data = primaryDAO.GetPrimaryPackagingMstList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPrimaryPackagingDtlList(string mstId)
        {
            var data = primaryDAO.GetPrimaryPackagingDtlList(Convert.ToInt32(mstId));
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptPrimaryPackaging()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForReport()
        {
            var data = primaryDAO.GetProjectForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult PrimaryPackagingForReport(string projNo)
        {
            var data = primaryDAO.PrimaryPackagingForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}