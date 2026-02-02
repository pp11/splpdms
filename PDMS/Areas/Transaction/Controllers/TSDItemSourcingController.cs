using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Collections.Generic;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class TSDItemSourcingController : Controller
    {
        private FileChecker fileChecker = new FileChecker();
        private TSDItemSourcingDAO primaryDAO = new TSDItemSourcingDAO();

        public ActionResult frmTSDItemSourcing()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProductProposalListForSourcing()
        {
            var data = primaryDAO.GetProductProposalListForSourcing();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetTSDItemSourcingList()
        {
            var data = primaryDAO.GetTSDItemSourcingList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetFeedbackAndResponse(string SourcingMstID)
        {
            var data = primaryDAO.GetFeedbackAndResponse(SourcingMstID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateTSDItemSourcingMST(TSDItemSourcingMst tSDItemSourcingMSTDb, List<TSDItemSourcingDtl> tSDItemSourcingDtlDb, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateTSDItemSourcingMST(tSDItemSourcingMSTDb, tSDItemSourcingDtlDb, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("frmTSDItemSourcing");
            }
            catch
            {
                return View("frmTSDItemSourcing");
            }
        }
    }
}