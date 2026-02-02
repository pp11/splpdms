using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PdrPrepareController : Controller
    {
        private PdrPrepareDAO primaryDAO = new PdrPrepareDAO();

        // GET: FD/PdrPrepare
        public ActionResult frmPdrPrepare()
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
        public ActionResult InsertPdrPrepare(FDPdrPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertPdrPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPdrPrepare");
            }
            catch
            {
                return View("frmPdrPrepare");
            }
        }

        public ActionResult UpdatePdrPrepare(FDPdrPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdatePdrPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPdrPrepare");
            }
            catch
            {
                return View("frmPdrPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetPdrPrepareList()
        {
            var data = primaryDAO.GetPdrPrepareList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetCount(string ProjectNo, string PdrType)
        {
            string no = primaryDAO.GetDuplicatePdr(ProjectNo, PdrType);
            return Json(new { Code = no });
        }
    }
}