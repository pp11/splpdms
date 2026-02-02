using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class QtppController : Controller
    {
        private QtppDAO primaryDAO = new QtppDAO();

        // GET: FD/Qtpp
        public ActionResult frmQtpp()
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
        public ActionResult InsertQtpp(FDQtpp master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertQtpp(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmQtpp");
            }
            catch
            {
                return View("frmQtpp");
            }
        }

        public ActionResult UpdateQtpp(FDQtpp master, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.UpdateQtpp(master, formName, deptName))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmQtpp");
            }
            catch
            {
                return View("frmQtpp");
            }
        }

        [HttpGet]
        public ActionResult GetQtppList()
        {
            var data = primaryDAO.GetQtppList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}