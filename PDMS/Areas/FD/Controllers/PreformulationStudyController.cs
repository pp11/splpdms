using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PreformulationStudyController : Controller
    {
        private readonly PreformulationStudyDAO _primaryDao = new PreformulationStudyDAO();

        // GET: FD/PreformulationStudy
        public ActionResult frmPreformulationStudy()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(FDPreformulationStudy master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPreformulationStudy");
            }
            catch
            {
                return View("frmPreformulationStudy");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDPreformulationStudy master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPreformulationStudy");
            }
            catch
            {
                return View("frmPreformulationStudy");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}