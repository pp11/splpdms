using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class StabilityTestReqController : Controller
    {
        private StabilityTestReqDAO primaryDAO = new StabilityTestReqDAO();

        // GET: FD/StabilityTestReq
        public ActionResult frmStabilityTestReq()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetBatchList(string ProjectNo)
        {
            var data = primaryDAO.GetBatchList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult SaveStabilityTestReq(FDStabilityTestRequestMst mst, List<FDStabilityTestRequestDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.SaveStabilityTestReq(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmStabilityTestReq");
            }
            catch
            {
                return View("frmStabilityTestReq");
            }
        }

        [HttpGet]
        public ActionResult GetStabilityTestReqMstList()
        {
            var data = primaryDAO.GetStabilityTestReqMstList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetStabilityTestReqDtlList(string mstId)
        {
            var data = primaryDAO.GetStabilityTestReqDtlList(Convert.ToInt32(mstId));
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        //[HttpPost]
        //public ActionResult GetSlNo(string mstId)
        //{
        //    int tempNo = Convert.ToInt32(mstId);

        //    int data = primaryDAO.GetSlNo(tempNo);

        //    string No = data.ToString();

        //  //  return Json(data);
        //    return Json(No);
        //}
    }
}