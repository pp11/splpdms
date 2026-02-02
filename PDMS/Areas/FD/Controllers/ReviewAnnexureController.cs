using PDMS.Areas.FD.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.FD.Controllers
{
    [LoginChecker]
    public class ReviewAnnexureController : Controller
    {
        private readonly ReviewAnnexureDAO _primaryDao = new ReviewAnnexureDAO();

        // GET:FD/eviewAnnexur
        public ActionResult frmReviewAnnexure()
        {
            return View();
        }

        [HttpPost]
        public ActionResult InsertData(ReviewAnnexure master)
        {
            try
            {
                if (_primaryDao.InserData(master))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmReviewAnnexure");
            }
            catch
            {
                return View("frmReviewAnnexure");
            }
        }

        [HttpPost]
        public ActionResult UpdateData(ReviewAnnexure master)
        {
            try
            {
                if (_primaryDao.UpdateData(master))
                {
                    return Json(new { Mode = _primaryDao.IUMode, Status = "Yes", ID = _primaryDao.MaxID });
                }
                return View("frmReviewAnnexure");
            }
            catch
            {
                return View("frmReviewAnnexure");
            }
        }

        [HttpGet]
        public ActionResult GetProjectList()
        {
            var data = _primaryDao.GetProjectList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult SearchData()
        {
            var data = _primaryDao.SearchData();
            return Json(data, JsonRequestBehavior.AllowGet);
        }
    }
}