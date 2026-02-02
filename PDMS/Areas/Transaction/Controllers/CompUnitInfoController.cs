using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class CompUnitInfoController : Controller
    {
        private CompUnitInfoDAO primaryDAO = new CompUnitInfoDAO();

        public ActionResult frmCompUnitInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetCompUnitInfoList()
        {
            var data = primaryDAO.GetCompUnitInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetCompUnitInfoActiveList()
        {
            var data = primaryDAO.GetCompUnitInfoActiveList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveCompUnitInfoList()
        {
            var data = primaryDAO.GetActiveCompUnitInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public object GetUnitByCompanyProposalNo(string CompanyCode, string ProposalNo)
        {
            var data = primaryDAO.GetUnitByCompanyProposalNo(CompanyCode, ProposalNo);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetUnitByCompany(string CompCode)
        {
            var data = primaryDAO.GetUnitByCompany(CompCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertCompUnitInfo(CompUnitInfo master)
        {
            try
            {
                if (primaryDAO.InsertCompUnitInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmCompUnitInfo");
            }
            catch (Exception)
            {
                return View("frmCompUnitInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateCompUnitInfo(CompUnitInfo master)
        {
            try
            {
                if (primaryDAO.UpdateCompUnitInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmCompUnitInfo");
            }
            catch (Exception)
            {
                return View("frmCompUnitInfo");
            }
        }
    }
}