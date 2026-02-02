using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class FpSamplingController : Controller
    {
        private FpSamplingDAO primaryDAO = new FpSamplingDAO();

        public ActionResult frmFpSampling()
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
        public ActionResult GetTrialList(string ProjectNo)
        {
            var data = primaryDAO.GetTrialList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertFpSampling(MicroFpSampling master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertFpSampling(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpSampling");
            }
            catch
            {
                return View("frmFpSampling");
            }
        }

        public ActionResult UpdateFpSampling(MicroFpSampling master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateFpSampling(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpSampling");
            }
            catch
            {
                return View("frmFpSampling");
            }
        }

        [HttpGet]
        public ActionResult GetFpSamplingList()
        {
            var data = primaryDAO.GetFpSamplingList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}