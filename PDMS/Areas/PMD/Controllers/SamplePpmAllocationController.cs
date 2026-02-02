using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class SamplePpmAllocationController : Controller
    {
        // GET: PMD/SamplePpmAllocation

        private SamplePpmAllocationDAO primaryDAO = new SamplePpmAllocationDAO();

        public ActionResult frmSamplePpmAllocation(string id)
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

        [HttpPost]
        public ActionResult InsertSamplePpmAllocation(PMDSamplePpmAllocation master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertSamplePpmAllocation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSamplePpmAllocation");
            }
            catch
            {
                return View("frmSamplePpmAllocation");
            }
        }

        public ActionResult UpdateSamplePpmAllocation(PMDSamplePpmAllocation master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateSamplePpmAllocation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSamplePpmAllocation");
            }
            catch
            {
                return View("frmSamplePpmAllocation");
            }
        }

        [HttpGet]
        public ActionResult GetSamplePpmAllocationList()
        {
            var data = primaryDAO.GetSamplePpmAllocationList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetCount(string ProjectNo, string TechDataType)
        {
            string no = primaryDAO.GetDuplicateTechData(ProjectNo, TechDataType);
            // return Json(no);
            return Json(new { Code = no });
            // return Json(No);
        }
    }
}