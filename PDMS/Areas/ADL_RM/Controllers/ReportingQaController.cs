using PDMS.Areas.ADL_RM.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_RM.Controllers
{
    [LoginChecker]
    public class ReportingQaController : Controller
    {
        private readonly ReportingQaDAO _primaryDao = new ReportingQaDAO();

        // GET:ADL_RM/MethodTransfer
        public ActionResult frmReportingQa()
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
        public ActionResult InsertData(AdlRmReportingQAInfo master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmReportingQa");
            }
            catch
            {
                return View("frmReportingQa");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(AdlRmReportingQAInfo master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmReportingQa");
            }
            catch
            {
                return View("frmReportingQa");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}