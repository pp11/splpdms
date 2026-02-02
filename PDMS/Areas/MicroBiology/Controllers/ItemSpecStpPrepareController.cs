using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class ItemSpecStpPrepareController : Controller
    {
        private readonly ItemSpecStpPrepareDAO _primaryDao = new ItemSpecStpPrepareDAO();

        // GET: MicroBiology/ItemSpecStpPrepare
        public ActionResult frmItemSpecStpPrepare()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(MicroItemSpecStpPrepare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmItemSpecStpPrepare");
            }
            catch
            {
                return View("frmItemSpecStpPrepare");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(MicroItemSpecStpPrepare master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmItemSpecStpPrepare");
            }
            catch
            {
                return View("frmItemSpecStpPrepare");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemList(string ProjectNo, string MethodType)
        {
            var data = _primaryDao.GetItemList(ProjectNo, MethodType);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetDuplicateMethod(string ProjectNo, string MethodType, string QAControlNo)
        {
            string no = _primaryDao.GetDuplicateMethod(ProjectNo, MethodType, QAControlNo);
            return Json(new { Code = no });
        }
    }
}