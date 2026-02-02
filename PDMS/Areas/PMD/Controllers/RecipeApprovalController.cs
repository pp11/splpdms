using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class RecipeApprovalController : Controller
    {
        private readonly RecipeApprovalDAO _primaryDao = new RecipeApprovalDAO();

        // GET: PMD/RecipeApproval
        public ActionResult frmRecipeApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertRecipeApproval(PMDRecipeApproval master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.InsertRecipeApproval(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmRecipeApproval");
            }
            catch
            {
                return View("frmRecipeApproval");
            }
        }

        public ActionResult UpdateRecipeApproval(PMDRecipeApproval master, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.UpdateRecipeApproval(master, formName, deptName))
                {
                    return Json(new { Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmRecipeApproval");
            }
            catch
            {
                return View("frmRecipeApproval");
            }
        }

        [HttpGet]
        public ActionResult GetRecipeApprovalList()
        {
            var data = _primaryDao.GetRecipeApprovalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}