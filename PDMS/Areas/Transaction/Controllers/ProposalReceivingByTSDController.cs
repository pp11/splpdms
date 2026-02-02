using PDMS.Areas.Transaction.DAO;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    public class ProposalReceivingByTSDController : Controller
    {
        private ProposalReceivingByTSDDAO primaryDAO = new ProposalReceivingByTSDDAO();

        public ActionResult frmProposalReceivingByTSD()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetApprovedProposalList()
        {
            var data = primaryDAO.GetApprovedProposalList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}