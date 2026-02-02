using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class MaterialRequisitionController : Controller
    {
        private MaterialRequisitionDAO primaryDAO = new MaterialRequisitionDAO();

        public ActionResult frmMaterialRequisition(string id)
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
        public ActionResult InsertMaterialRequisition(PMDMaterialRequisition master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertMaterialRequisition(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmMaterialRequisition");
            }
            catch
            {
                return View("frmMaterialRequisition");
            }
        }

        public ActionResult UpdateMaterialRequisition(PMDMaterialRequisition master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateMaterialRequisition(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmMaterialRequisition");
            }
            catch
            {
                return View("frmMaterialRequisition");
            }
        }

        [HttpGet]
        public ActionResult GetMaterialRequisitionList()
        {
            var data = primaryDAO.GetMaterialRequisitionList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}