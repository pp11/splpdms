using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class LaunchingController : Controller
    {
        private readonly LaunchingDAO _primaryDao = new LaunchingDAO();

        public ActionResult frmLaunching(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertData(ProductLaunching master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID, slno = _primaryDao.MaxCode });
                }
                return View("frmLaunching");
            }
            catch
            {
                return View("frmLaunching");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(ProductLaunching master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmLaunching");
            }
            catch
            {
                return View("frmLaunching");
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
                return View("frmLaunching");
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