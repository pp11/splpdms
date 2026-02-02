using PDMS.Areas.FD.DAO;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    public class FormulaOptimizationBatchTrialController : Controller
    {
        private readonly FormulaOptimizationBatchTrialDAO _primaryDao = new FormulaOptimizationBatchTrialDAO();

        // GET: FD/FormulaOptimizationBatchTrial
        public ActionResult frmFormulaOptimizationTrial()
        {
            return View();
        }
    }
}