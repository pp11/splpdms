using PDMS.Areas.Transaction.DAO;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Web.Mvc;

namespace PDMS.Areas.Transaction.Controllers
{
    [LoginChecker]
    public class EmployeeInfoController : Controller
    {
        private EmployeeInfoDAO primaryDAO = new EmployeeInfoDAO();

        public ActionResult frmEmployeeInfo()
        {
            return View();
        }

        [HttpGet]
        public ActionResult GetEmployeeInfoList()
        {
            var data = primaryDAO.GetEmployeeInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public ActionResult GetActiveEmployeeInfoList()
        {
            var data = primaryDAO.GetActiveEmployeeInfoList();
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetEmployeeByRoleList(string roleId)
        {
            var data = primaryDAO.GetEmployeeByRoleList(Convert.ToInt32(roleId));
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetEmployeeByDeptAndUnit(string unitCode)
        {
            //unitCode = HttpContext.Session["UnitCode"].ToString();
            var data = primaryDAO.GetEmployeeByDeptAndUnit(unitCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult GetEmployeeByDept(string dptCode)
        {
            var data = primaryDAO.GetEmployeeByDept(dptCode);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult IsLogInInfoExist(string employeeId)
        {
            var data = primaryDAO.IsLogInInfoExist(employeeId);
            return Json(data, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public ActionResult InsertEmployeeInfo(EmployeeInfo master)
        {
            try
            {
                if (primaryDAO.InsertEmployeeInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmEmployeeInfo");
            }
            catch (Exception)
            {
                return View("frmEmployeeInfo");
            }
        }

        [HttpPost]
        public ActionResult UpdateEmployeeInfo(EmployeeInfo master)
        {
            try
            {
                if (primaryDAO.UpdateEmployeeInfo(master))
                {
                    return Json(new { Code = primaryDAO.MaxCode, Mode = primaryDAO.IUMode, Status = "Yes", ID = primaryDAO.MaxID });
                }
                return View("frmEmployeeInfo");
            }
            catch (Exception)
            {
                return View("frmEmployeeInfo");
            }
        }
    }
}