using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class ProposalTypeInfoController : Controller
    {
        private ProposalTypeInfoDAO primaryDAO = new ProposalTypeInfoDAO();

        //
        // GET: /Transaction/ProposalTypeInfo/
        public ActionResult frmProposalTypeInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalTypeInfoList()
        {
            var data = primaryDAO.GetProposalTypeInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertProposalType(ProposalTypeInfo master)
        {
            try
            {
                if (primaryDAO.InsertProposalType(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmProposalTypeInfo");
            }
            catch (Exception)
            {
                return View("frmProposalTypeInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateProposalType(ProposalTypeInfo master)
        {
            try
            {
                if (primaryDAO.UpdateProposalType(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmProposalTypeInfo");
            }
            catch (Exception)
            {
                return View("frmProposalTypeInfo");
            }
        }
    }
}