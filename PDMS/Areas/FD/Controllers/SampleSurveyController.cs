using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class SampleSurveyController : Controller
    {
        private readonly SampleSurveyDAO _primaryDao = new SampleSurveyDAO();

        // GET: FD/PrototypeTrial
        public ActionResult frmSampleSurvey()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(FDSampleSurvey master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSampleSurvey");
            }
            catch
            {
                return View("frmSampleSurvey");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDSampleSurvey master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSampleSurvey");
            }
            catch
            {
                return View("frmSampleSurvey");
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
    }
}