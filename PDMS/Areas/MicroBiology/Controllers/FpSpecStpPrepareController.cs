using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class FpSpecStpPrepareController : Controller
    {
        private FpSpecStpPrepareDAO primaryDAO = new FpSpecStpPrepareDAO();

        // GET: MicroBiology/FpSpecStpPrepare
        public ActionResult frmFpSpecStpPrepare()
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
        public ActionResult InsertFPSpecStpPrepare(MicroFpSpecStpPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertFpSpecStpPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpSpecStpPrepare");
            }
            catch
            {
                return View("frmFpSpecStpPrepare");
            }
        }

        public ActionResult UpdateFpSpecStpPrepare(MicroFpSpecStpPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateFpSpecStpPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpSpecStpPrepare");
            }
            catch
            {
                return View("frmFpSpecStpPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetFpSpecStpPrepareList()
        {
            var data = primaryDAO.GetFpSpecStpPrepareList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDuplicateMethod(string ProjectNo, string MethodType)
        {
            string no = primaryDAO.GetDuplicateMethod(ProjectNo, MethodType);
            return Json(new { Code = no });
        }
    }
}