using PDMS.Areas.ADL_FP.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.ADL_FP.Controllers
{
    [LoginChecker]
    public class PrepareSpecForQcController : Controller
    {
        private readonly PrepareSpecForQcDAO _primaryDao = new PrepareSpecForQcDAO();

        // GET: ADL_FP/PrepareSpecForQc
        public ActionResult frmPrepareSpecForQc()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(AdlFpQcSpecPrepare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrepareSpecForQc");
            }
            catch
            {
                return View("frmPrepareSpecForQc");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(AdlFpQcSpecPrepare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmPrepareSpecForQc");
            }
            catch
            {
                return View("frmPrepareSpecForQc");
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