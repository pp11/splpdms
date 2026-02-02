using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class ItemTestingController : Controller
    {
        private readonly ItemTestingDAO _primaryDao = new ItemTestingDAO();

        // GET: MicroBiology/ItemTesting
        public ActionResult frmItemTesting()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemList(string ProjectNo)
        {
            var data = _primaryDao.GetItemList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateData(MicroItemTestingMst Mst, List<MicroItemTestingDtl> Dtl, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertOrUpdateData(Mst, Dtl, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", TrialNo = _primaryDao.MaxCode });
                }
                return View("frmItemTesting");
            }
            catch
            {
                return View("frmItemTesting");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SearchDtl(string TestingMstID)
        {
            var data = _primaryDao.SearchDtl(TestingMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptItemAnalysisStMic()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForReport()
        {
            var data = _primaryDao.GetProjectForReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult ItemAnalysisStMicForReport(string projNo)
        {
            var data = _primaryDao.ItemAnalysisStMicForReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}