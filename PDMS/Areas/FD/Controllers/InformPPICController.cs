using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class InformPPICController : Controller
    {
        // GET: FD/InformPPIC
        private InformPPICDAO primaryDAO = new InformPPICDAO();

        public ActionResult frmInformPPIC()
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
        public ActionResult InsertInformPPIC(FDInformPPIC master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertInformPPIC(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmInformPPIC");
            }
            catch
            {
                return View("frmInformPPIC");
            }
        }

        public ActionResult UpdateInformPPIC(FDInformPPIC master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateInformPPIC(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmInformPPIC");
            }
            catch
            {
                return View("frmInformPPIC");
            }
        }

        [HttpGet]
        public ActionResult GetInformPPICList()
        {
            var data = primaryDAO.GetInformPPICList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}