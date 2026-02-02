using System;
using System.Web.Mvc;
using PDMS.Areas.Security.DAO;
using PDMS.Common;
using PDMS.Models;

namespace PDMS.Areas.Security.Controllers
{
    [LoginChecker]
    public class MLConfController : Controller
    {
        private readonly MLConfDAO _dao = new MLConfDAO();

        // GET: Security/MLConf
        public ActionResult frmMailConfig()
        {
            return View();
        }


        [AcceptVerbs(HttpVerbs.Get)]
        public ActionResult GetMlList()
        {
            var data = _dao.GetMlList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetMlListBySubDeptUser(string smID, string deptCode)
        {
            var data = _dao.GetMlListBySubDeptUser(Convert.ToInt32(smID), deptCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public JsonResult InsertMlConf(MLConf mlConf)
        {
            if (_dao.InsertMlConf(mlConf))
            {
                return Json(new { Code = _dao.MaxCode, ID = _dao.MaxID, Mode = _dao.IUMode, Status = "Yes" });
            }

            return Json(new {Status = "No"});
        }

        [HttpPost]
        public JsonResult UpdateMlConf(MLConf mlConf)
        {
            if (_dao.UpdateMlConf(mlConf))
            {
                return Json(new { Code = _dao.MaxCode, ID = _dao.MaxID, Mode = _dao.IUMode, Status = "Yes" });
            }

            return Json(new { Status = "No" });
        }

        [HttpPost]
        public JsonResult DeleteMlConf(int id)
        {
            if (_dao.DeleteMlConf(id))
            {
                return Json(new { Code = _dao.MaxCode, ID = _dao.MaxID, Mode = _dao.IUMode, Status = "Yes" });
            }

            return Json(new { Status = "No" });
        }
    }
}