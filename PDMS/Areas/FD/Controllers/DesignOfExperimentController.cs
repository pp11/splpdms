using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class DesignOfExperimentController : Controller
    {
        private DesignOfExperimentDAO primaryDAO = new DesignOfExperimentDAO();

        // GET: FD/DesignOfExperiment
        public ActionResult frmDesignOfExperiment()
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
        public ActionResult InsertDesignOfExperiment(FDDesignOfExperiment master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertDesignOfExperiment(master, formName, deptName))
                    
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmDesignOfExperiment");
            }
            catch
            {
                return View("frmDesignOfExperiment");
            }
        }

        public ActionResult UpdateDesignOfExperiment(FDDesignOfExperiment master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateDesignOfExperiment(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmDesignOfExperiment");
            }
            catch
            {
                return View("frmDesignOfExperiment");
            }
        }

        [HttpGet]
        public ActionResult GetDesignOfExperimentList()
        {
            var data = primaryDAO.GetDesignOfExperimentList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}