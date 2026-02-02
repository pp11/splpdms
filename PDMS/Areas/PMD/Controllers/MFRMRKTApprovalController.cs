using PDMS.Areas.PMD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.PMD.Controllers
{
    [LoginChecker]
    public class MFRMRKTApprovalController : Controller
    {
        private MRFMRKTApprovalDAO primaryDAO = new MRFMRKTApprovalDAO();

        public ActionResult MFRMRKTApproval(string id)
        {
            ViewData["Department"] = id;
            return View();
        }

        [HttpGet]
        public ActionResult GetProposalListForMFR(string department)
        {
            var data = primaryDAO.GetProposalListForMFR(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetMFRApprovalList(string department)
        {
            var data = primaryDAO.GetMFRApprovalList(department);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertOrUpdateMFRMST(MfrMst MfrMstDb, string formName, string deptName)
        {
            try
            {
                if (primaryDAO.InsertOrUpdateMFRMST(MfrMstDb, formName, deptName))
                {
                    return Json(new { ID = primaryDAO.MaxID, Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes" });
                }
                return View("MFRMRKTApproval");
            }
            catch
            {
                return View("MFRMRKTApproval");
            }
        }
    }
}