using PDMS.Areas.ADL_V.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_V.Controllers
{
    public class DocCollectController : Controller
    {
        // GET: ADL_V/DocCollect

        private DocCollectDAO primaryDAO = new DocCollectDAO();

        [LoginChecker]
        public ActionResult frmDocCollect()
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
        public ActionResult InsertDocCollect(AdlValidationDocCollect master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertDocCollect(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmDocCollect");
            }
            catch
            {
                return View("frmDocCollect");
            }
        }

        public ActionResult UpdateDocCollect(AdlValidationDocCollect master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateDocCollect(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmDocCollect");
            }
            catch
            {
                return View("frmDocCollect");
            }
        }

        [HttpGet]
        public ActionResult GetDocCollectList()
        {
            var data = primaryDAO.GetDocCollectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}