using PDMS.Areas.MicroBiology.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.MicroBiology.Controllers
{
    [LoginChecker]
    public class FpMethodFinalizeController : Controller
    {
        private FpMethodFinalizeDAO primaryDAO = new FpMethodFinalizeDAO();

        public ActionResult frmFpMethodFinalize()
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
        public ActionResult InsertFpMethodFinalize(MicroFpMethodFinalize master, string formName, string deptName)
        {
            string empName = HttpContext.Session["empName"].ToString();
            string date = DateTime.Now.ToString("dd/mm/yyyy");

            try
            {
                if (primaryDAO.InsertFpMethodFinalize(master, formName, deptName))
                {
                    return Json(new { Code = empName, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID, AppDate = date });
                }
                return View("frmFpMethodFinalize");
            }
            catch
            {
                return View("frmFpMethodFinalize");
            }
        }

        public ActionResult UpdateFpMethodFinalize(MicroFpMethodFinalize master, string formName, string deptName)
        {
            string empName = HttpContext.Session["empName"].ToString();
            string date = DateTime.Now.ToString("dd/mm/yyyy");

            try
            {
                if (primaryDAO.UpdateFpMethodFinalize(master, formName, deptName))
                {
                    return Json(new { Code = empName, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID, AppDate = date });
                }
                return View("frmFpMethodFinalize");
            }
            catch
            {
                return View("frmFpMethodFinalize");
            }
        }

        [HttpGet]
        public ActionResult GetFpMethodFinalizeList()
        {
            var data = primaryDAO.GetFpMethodFinalizeList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}