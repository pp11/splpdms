using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class TherapeuticInfoController : Controller
    {
        private TherapeuticInfoDAO primaryDAO = new TherapeuticInfoDAO();

        //
        // GET: /Transaction/TherapeuticInfo/
        public ActionResult frmTherapeuticInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GeTherapeuticInfoList()
        {
            var data = primaryDAO.GeTherapeuticInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveTherapeuticClassList()
        {
            var data = primaryDAO.GetActiveTherapeuticClassList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertTherapeutic(TherapeuticInfo master)
        {
            try
            {
                if (primaryDAO.InsertTherapeutic(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmTherapeuticInfo");
            }
            catch (Exception)
            {
                return View("frmTherapeuticInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateTherapeutic(TherapeuticInfo master)
        {
            try
            {
                if (primaryDAO.UpdateTherapeutic(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmTherapeuticInfo");
            }
            catch (Exception)
            {
                return View("frmTherapeuticInfo");
            }
        }
    }
}