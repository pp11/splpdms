using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class EmpUnitMappingController : Controller
    {
        private EmpUnitMappingDAO primaryDao = new EmpUnitMappingDAO();

        // GET: Transaction/EmpUnitMapping
        public ActionResult frmEmpUnitMap()
        {
            return View();
        }

        [HttpPost]
        public ActionResult GetMappingListByEmpID(int ID)
        {
            var data = primaryDao.GetEmpMappingList(ID);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertEmpUnitMapping(EmpUnitMapping master)
        {
            if (primaryDao.InsertEmpUnitMapping(master))
            {
                return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
            }
            return View("frmEmpUnitMap");
        }

        [HttpPost]
        public ActionResult DeleteEmpUnitMapping(int Id)
        {
            if (primaryDao.DeleteEmpUnitMapping(Id))
            {
                return Json(new { Code = primaryDao.MaxCode, Mode = primaryDao.IUMode, Status = "Yes", ID = primaryDao.MaxID });
            }
            return View("frmEmpUnitMap");
        }
    }
}