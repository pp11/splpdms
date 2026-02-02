using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class PackSizeInfoController : Controller
    {
        private PackSizeInfoDAO primaryDAO = new PackSizeInfoDAO();

        public ActionResult frmPackSizeInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetPackSizeInfoList()
        {
            var data = primaryDAO.GetPackSizeInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActivePackSizeList()
        {
            var data = primaryDAO.GetActivePackSizeList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertPackSizeInfo(PackSizeInfo master)
        {
            try
            {
                if (primaryDAO.InsertPackSizeInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPackSizeInfo");
            }
            catch
            {
                return View("frmPackSizeInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdatePackSizeInfo(PackSizeInfo master)
        {
            try
            {
                if (primaryDAO.UpdatePackSizeInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPackSizeInfo");
            }
            catch
            {
                return View("frmPackSizeInfo");
            }
        }
    }
}