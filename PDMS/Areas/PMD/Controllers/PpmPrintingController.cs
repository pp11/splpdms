using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class PpmPrintingController : Controller
    {
        private PpmPrintingDAO primaryDAO = new PpmPrintingDAO();

        public ActionResult frmPpmPrinting(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = primaryDAO.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertPpmPrinting(PMDPpmPrinting master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertPpmPrinting(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPpmPrinting");
            }
            catch
            {
                return View("frmPpmPrinting");
            }
        }

        public ActionResult UpdatePpmPrinting(PMDPpmPrinting master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdatePpmPrinting(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmPpmPrinting");
            }
            catch
            {
                return View("frmPpmPrinting");
            }
        }

        [HttpGet]
        public ActionResult GetPpmPrintingList()
        {
            var data = primaryDAO.GetPpmPrintingList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}