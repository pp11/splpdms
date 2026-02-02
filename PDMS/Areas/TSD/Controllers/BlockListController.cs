using PDMS.Areas.TSD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.TSD.Controllers
{
    [LoginChecker]
    public class BlockListController : Controller
    {
        private readonly BlockListDAO _primaryDao = new BlockListDAO();

        public ActionResult frmBlockListNoc()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetBlockListNocList()
        {
            var data = _primaryDao.GetBlockListNocList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRequisitionList(string projNo)
        {
            var data = _primaryDao.GetRequisitionList(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateBlockList(BlockListNocInfo blockListNocInfoDb, string formName, string deptName)
        {
            if (_primaryDao.InsertOrUpdateBlockList(blockListNocInfoDb, formName, deptName))
            {
                return Json(new { ID = _primaryDao.MaxID, Mode = _primaryDao.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Status = "No" });
            }
        }
    }
}