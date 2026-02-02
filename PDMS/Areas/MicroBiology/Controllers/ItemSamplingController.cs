using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class ItemSamplingController : Controller
    {
        private readonly ItemSamplingDAO _primaryDao = new ItemSamplingDAO();

        // GET: MicroBiology/ItemSampling
        public ActionResult frmItemSampling()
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
        public ActionResult GetItemList(string ProjectNo)
        {
            var data = _primaryDao.GetItemList(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertData(MicroItemSampling master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID, slno = _primaryDao.MaxCode });
                }
                return View("frmItemSampling");
            }
            catch
            {
                return View("frmItemSampling");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(MicroItemSampling master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmItemSampling");
            }
            catch
            {
                return View("frmItemSampling");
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