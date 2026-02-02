using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class DesignStabilityProtocolController : Controller
    {
        // GET: FD/DesignStabilityProtocol

        private DesignStabilityProtocolDAO primaryDAO = new DesignStabilityProtocolDAO();

        public ActionResult frmDesignStabilityProtocol()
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
        public ActionResult InsertDesignStabilityProtocol(FDDesignStabilityProtocol master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertDesignStabilityProtocol(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmDesignStabilityProtocol");
            }
            catch
            {
                return View("frmDesignStabilityProtocol");
            }
        }

        public ActionResult UpdateDesignStabilityProtocol(FDDesignStabilityProtocol master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateDesignStabilityProtocol(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmDesignStabilityProtocol");
            }
            catch
            {
                return View("frmDesignStabilityProtocol");
            }
        }

        [HttpGet]
        public ActionResult GetDesignStabilityProtocolList()
        {
            var data = primaryDAO.GetDesignStabilityProtocolList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}