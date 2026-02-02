using PDMS.Areas.RA_FACTORY.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.RA_FACTORY.Controllers
{
    [LoginChecker]
    public class PrepareAnnexureController : Controller
    {
        private readonly PrepareAnnexureDAO _primaryDao = new PrepareAnnexureDAO();

        // GET:RA_FACTORY/PrepareAnnexure
        public ActionResult frmPrepareAnnexure()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(PrepareAnnexure master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrepareAnnexure");
            }
            catch
            {
                return View("frmPrepareAnnexure");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(PrepareAnnexure master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrepareAnnexure");
            }
            catch
            {
                return View("frmPrepareAnnexure");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        //test
        public ActionResult frmRptAnnexureApprovalSts()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectForAnnexReport()
        {
            var data = _primaryDao.GetProjectForAnnexReport();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetAnnexReportData(string projNo)
        {
            var data = _primaryDao.GetAnnexReportData(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}