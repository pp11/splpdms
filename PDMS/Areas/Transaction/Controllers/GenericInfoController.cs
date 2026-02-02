using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class GenericInfoController : Controller
    {
        private GenericInfoDAO primaryDAO = new GenericInfoDAO();

        // GET: /Transaction/GenericInfo/
        public ActionResult frmGenericInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetGenericInfoList()
        {
            var data = primaryDAO.GetGenericInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
        [HttpGet]
        public ActionResult GetActiveGenericInfoList()
        {
            var data = primaryDAO.GetActiveGenericInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertGeneric(GenericInfo master)
        {
            try
            {
                if (primaryDAO.InsertGeneric(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmGenericInfo");
            }
            catch (Exception)
            {
                return View("frmGenericInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateGeneric(GenericInfo master)
        {
            try
            {
                if (primaryDAO.UpdateGeneric(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmGenericInfo");
            }
            catch (Exception)
            {
                return View("frmGenericInfo");
            }
        }
    }
}