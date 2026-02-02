using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class ProductNatureController : Controller
    {
        private ProductNatureDAO primaryDAO = new ProductNatureDAO();

        public ActionResult frmProductNature()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetProductNatureList()
        {
            var data = primaryDAO.GetProductNatureList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveNatureOfProductList()
        {
            var data = primaryDAO.GetActiveNatureOfProductList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertProductNature(ProductNature master)
        {
            try
            {
                if (primaryDAO.InsertProductNature(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmProductNature");
            }
            catch
            {
                return View("frmProductNature");
            }
        }

        [HttpPost]
        public ActionResult UpdateProductNature(ProductNature master)
        {
            try
            {
                if (primaryDAO.UpdateProductNature(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmProductNature");
            }
            catch
            {
                return View("frmProductNature");
            }
        }
    }
}