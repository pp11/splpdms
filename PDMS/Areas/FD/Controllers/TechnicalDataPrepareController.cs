using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class TechnicalDataPrepareController : Controller
    {
        private TechnicalDataPrepareDAO primaryDAO = new TechnicalDataPrepareDAO();

        // GET: FD/TechnicalDataPrepare
        public ActionResult frmTechnicalDataPrepare()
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
        public ActionResult InsertTechnicalDataPrepare(FDTechnicalDataPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertTechnicalDataPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmTechnicalDataPrepare");
            }
            catch
            {
                return View("frmTechnicalDataPrepare");
            }
        }

        public ActionResult UpdateTechnicalDataPrepare(FDTechnicalDataPrepare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateTechnicalDataPrepare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmTechnicalDataPrepare");
            }
            catch
            {
                return View("frmTechnicalDataPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetTechnicalDataPrepareList()
        {
            var data = primaryDAO.GetTechnicalDataPrepareList();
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