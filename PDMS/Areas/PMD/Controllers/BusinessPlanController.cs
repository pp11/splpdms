using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class BusinessPlanController : Controller
    {
        private BusinessPlanDAO primaryDAO = new BusinessPlanDAO();

        public ActionResult frmBusinessPlan(string id)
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
        public ActionResult InsertBusinessPlan(PMDBusinessPlan master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertBusinessPlan(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmBusinessPlan");
            }
            catch
            {
                return View("frmBusinessPlan");
            }
        }

        public ActionResult UpdateBusinessPlan(PMDBusinessPlan master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateBusinessPlan(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmBusinessPlan");
            }
            catch
            {
                return View("frmBusinessPlan");
            }
        }

        [HttpGet]
        public ActionResult GetBusinessPlanList()
        {
            var data = primaryDAO.GetBusinessPlanList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}