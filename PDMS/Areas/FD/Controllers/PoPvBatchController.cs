using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class PoPvBatchController : Controller
    {
        private PoPvBatchDAO primaryDAO = new PoPvBatchDAO();
        // GET: FD/PoPvBatch

        public ActionResult frmPoPvBatch()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertPoPvBatch(PoPvBatchDetail master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertPoPvBatch(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPoPvBatch");
            }
            catch
            {
                return View("frmPoPvBatch");
            }
        }

        public ActionResult UpdatePoPvBatch(PoPvBatchDetail master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdatePoPvBatch(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPoPvBatch");
            }
            catch
            {
                return View("frmPoPvBatch");
            }
        }

        [HttpGet]
        public ActionResult GetPoPvBatchList()
        {
            var data = primaryDAO.GetPoPvBatchList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}