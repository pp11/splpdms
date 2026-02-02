using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class ItemMethodFinalizeController : Controller
    {
        private readonly ItemMethodFinalizeDAO _primaryDao = new ItemMethodFinalizeDAO();

        // GET: MicroBiology/ItemMethodFinalize
        public ActionResult frmItemMethodFinalize()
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
        public ActionResult InsertData(MicroItemMethodFinalize master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InserData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID, slno = _primaryDao.MaxCode });
                }
                return View("frmItemMethodFinalize");
            }
            catch
            {
                return View("frmItemMethodFinalize");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(MicroItemMethodFinalize master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateData(master, formName, deptName))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmItemMethodFinalize");
            }
            catch
            {
                return View("frmItemMethodFinalize");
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