using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class POReceivedInfoController : Controller
    {
        private POReceivedInfoDAO primaryDAO = new POReceivedInfoDAO();

        public ActionResult frmPOReceivedInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForPOReceivedInfo()
        {
            var data = primaryDAO.GetProjectListForPOReceivedInfo();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetPOReceivedInfoList()
        {
            var data = primaryDAO.GetPOReceivedInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetItemTypeListByProjectNo(string projectNo)
        {
            var data = primaryDAO.GetItemTypeListByProjectNo(projectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPOInfo(string projectNo, string itemTypeCode, string itemName, string itemTypeName)
        {
            var data = primaryDAO.GetPOInfo(projectNo, itemTypeCode, itemName, itemTypeName);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdatePOReceivedInfo(PoReceiveInfo poReceiveInfo, string formName, string deptName)
        {
            if (primaryDAO.InsertOrUpdatePOReceivedInfo(poReceiveInfo, formName, deptName))
            {
                return Json(new { ID = primaryDAO.MaxID, Mode = primaryDAO.IUMode, Status = "Yes" });
            }
            else
            {
                return Json(new { Staus = "No" });
            }
        }
    }
}