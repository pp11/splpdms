using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class SendDtlSampleToRaFactoryController : Controller
    {
        private readonly SendDtlSampleToRaFactoryDAO _primaryDao = new SendDtlSampleToRaFactoryDAO();

        // GET: FD/PrototypeTrial
        public ActionResult frmSendDtlSampleToRaFactory()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(FDSendDtlSampleToRAF master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSendDtlSampleToRaFactory");
            }
            catch
            {
                return View("frmSendDtlSampleToRaFactory");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(FDSendDtlSampleToRAF master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmSendDtlSampleToRaFactory");
            }
            catch
            {
                return View("frmSendDtlSampleToRaFactory");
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

        public ActionResult frmRptDTLSampleStatus()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForDTLStsRpt()
        {
            var data = _primaryDao.GetProjectListForDTLStsRpt();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDTLSampleStatusRpt(string projNo)
        {
            var data = _primaryDao.GetDTLSampleStatusRpt(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}