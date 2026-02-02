using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class FpTestingController : Controller
    {
        // GET: MicroBiology/FpTesting

        private FpTestingDAO primaryDAO = new FpTestingDAO();

        public ActionResult frmFpTesting()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult SaveFpTesting(MicroFpTestingMst mst, List<MicroFpTestingDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.SaveFpTesting(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmFpTesting");
            }
            catch
            {
                return View("frmFpTesting");
            }
        }

        [HttpGet]
        public ActionResult GetFpTestingMstList()
        {
            var data = primaryDAO.GetFpTestingMstList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetFpTestingDtlList(string mstId)
        {
            var data = primaryDAO.GetFpTestingDtlList(Convert.ToInt32(mstId));
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}