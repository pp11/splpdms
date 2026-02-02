using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class FDInformController : Controller
    {
        private readonly FDInformDAO _primaryDao = new FDInformDAO();

        // GET: FD/FDInform
        public ActionResult frmFDInform()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetPDInformList()
        {
            var data = _primaryDao.GetPDInformList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetPDDetailsList(string mstId)
        {
            var data = _primaryDao.GetPDDetailsList(Convert.ToInt32(mstId));
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult IsRequisitionExist(string ProjectNo)
        {
            var data = _primaryDao.IsRequisitionExist(ProjectNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult SaveFDInform(FDInformProjectItemMst mst, List<FDInformProjectItemDtl> dtls, string formName, string deptName)
        {
            try
            {
                if (_primaryDao.SaveFDInform(mst, dtls, formName, deptName))
                {
                    return Json(new { ID = _primaryDao.MaxID, Code = _primaryDao.MaxCode, Mode = _primaryDao.IUMode, Status = "Yes" });
                }
                return View("frmFDInform");
            }
            catch
            {
                return View("frmFDInform");
            }
        }
    }
}