using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class RecipeShareController : Controller
    {
        private RecipeShareDAO primaryDAO = new RecipeShareDAO();

        // GET: FD/RecipeShare
        public ActionResult frmRecipeShare()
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
        public ActionResult InsertRecipeShare(FDRecipeShare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertRecipeShare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmRecipeShare");
            }
            catch
            {
                return View("frmRecipeShare");
            }
        }

        public ActionResult UpdateRecipeShare(FDRecipeShare master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateRecipeShare(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmRecipeShare");
            }
            catch
            {
                return View("frmRecipeShare");
            }
        }

        [HttpGet]
        public ActionResult GetRecipeShareList()
        {
            var data = primaryDAO.GetRecipeShareList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        public ActionResult frmRptRecipeApprovalSts()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectListForRecipeRpt()
        {
            var data = primaryDAO.GetProjectListForRecipeRpt();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetRecipeShareReport(string projNo)
        {
            var data = primaryDAO.GetRecipeShareReport(projNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}