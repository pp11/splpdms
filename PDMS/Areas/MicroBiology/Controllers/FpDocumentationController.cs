using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class FpDocumentationController : Controller
    {
        // GET: MicroBiology/FpDocumentation

        private FpDocumentationDAO primaryDAO = new FpDocumentationDAO();

        public ActionResult frmFpDocumentation()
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
        public ActionResult InsertFpDocumentation(MicroFpDocumentation master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertFpDocumentation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpDocumentation");
            }
            catch
            {
                return View("frmFpDocumentation");
            }
        }

        public ActionResult UpdateFpDocumentation(MicroFpDocumentation master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateFpDocumentation(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmFpDocumentation");
            }
            catch
            {
                return View("frmFpDocumentation");
            }
        }

        [HttpGet]
        public ActionResult GetFpDocumentationList()
        {
            var data = primaryDAO.GetFpDocumentationList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}