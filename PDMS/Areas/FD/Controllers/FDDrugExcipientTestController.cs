using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDDrugExcipientTestController : Controller
    {
        private readonly FDDrugExcipientTestDAO _primaryDao = new FDDrugExcipientTestDAO();

        // GET: FD/FDDrugExcipientTestDAO
        public ActionResult frmFDDrugExcipientTest()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(FDDrugExcipientTest master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmFDDrugExcipientTest");
            }
            catch
            {
                return View("frmFDDrugExcipientTest");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDDrugExcipientTest master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmFDDrugExcipientTest");
            }
            catch
            {
                return View("frmFDDrugExcipientTest");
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