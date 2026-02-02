using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDMachineriesTestController : Controller
    {
        private readonly FDMachineriesTestDAO _primaryDao = new FDMachineriesTestDAO();

        // GET: FD/FDMachineriesTest
        public ActionResult frmFDMachineriesTest()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertData(FDMachineriesTest master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmFDMachineriesTest");
            }
            catch
            {
                return View("frmFDMachineriesTest");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDMachineriesTest master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmFDMachineriesTest");
            }
            catch
            {
                return View("frmFDMachineriesTest");
            }
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}