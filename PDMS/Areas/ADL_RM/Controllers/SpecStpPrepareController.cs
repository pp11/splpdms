using PDMS.Areas.ADL_RM.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_RM.Controllers
{
    [LoginChecker]
    public class SpecStpPrepareController : Controller
    {
        // GET: ADL_RM/SpecStpPrepare

        private SpecStpPrepareDAO primaryDAO = new SpecStpPrepareDAO();

        public ActionResult frmSpecStpPrepare()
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
        public ActionResult GetItemList(string ProjectNo)
        {
            var data = primaryDAO.GetItemList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertSpecStpPrepare(AdlRmSpecStpPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertSpecStpPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSpecStpPrepare");
            }
            catch
            {
                return View("frmSpecStpPrepare");
            }
        }

        public ActionResult UpdateSpecStpPrepare(AdlRmSpecStpPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateSpecStpPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmSpecStpPrepare");
            }
            catch
            {
                return View("frmSpecStpPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetSpecStpPrepareList()
        {
            var data = primaryDAO.GetSpecStpPrepareList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDuplicateMethod(string ProjectNo, string MethodType, string QAControlNo)
        {
            string no = primaryDAO.GetDuplicateMethod(ProjectNo, MethodType, QAControlNo);
            return Json(new { Code = no });
        }
    }
}