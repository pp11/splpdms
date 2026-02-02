using PDMS.Areas.Transaction.DAO;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    public class TargetMarketInfoController : Controller
    {
        private TargetMarketInfoDAO primaryDAO = new TargetMarketInfoDAO();

        public ActionResult frmTargetMarketInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetTargetMarketList()
        {
            var data = primaryDAO.GetTargetMarketList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveTargetMarketInfoList()
        {
            var data = primaryDAO.GetActiveTargetMarketInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetOtherTargetMarketInfo()
        {
            var data = primaryDAO.GetOtherTargetMarketInfo();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public object GetActiveTargetMarketInfoByProposalNo(string ProposalNo)
        {
            var data = primaryDAO.GetActiveTargetMarketInfoByProposalNo(ProposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertTargetMarketInfo(TargetMarketInfo master)
        {
            try
            {
                if (primaryDAO.InsertTargetMarketInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmTargetMarketInfo");
            }
            catch
            {
                return View("frmTargetMarketInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateTargetMarketInfo(TargetMarketInfo master)
        {
            try
            {
                if (primaryDAO.UpdateTargetMarketInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmTargetMarketInfo");
            }
            catch
            {
                return View("frmTargetMarketInfo");
            }
        }
    }
}