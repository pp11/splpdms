using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;
using static System.String;

namespace PDMS.Areas.Transaction.DAO
{
    public class EmployeeInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetEmployeeInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var emList = (from em in db.EmployeeInfoes
                              join ds in db.DesignationInfoes on em.DesignationCode equals ds.DesignationCode
                              join dpt in db.DepartmentInfoes on em.DepartmentCode equals dpt.DepartmentCode into empGroup
                              from rt in empGroup.DefaultIfEmpty()
                              orderby em.EmployeeName
                              select new
                              {
                                  EmployeeID = (int?)em.EmployeeID,
                                  em.EmployeeCode,
                                  em.EmployeeName,
                                  em.DesignationCode,
                                  ds.DesignationName,
                                  em.DepartmentCode,
                                  rt.DepartmentName,
                                  em.PhoneNo, 
                                  em.LM_Code,
                                  em.Email,
                                  em.Status
                              }).ToList();

                return emList;
            }
        }

        public object GetActiveEmployeeInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var emList = (from em in db.EmployeeInfoes
                              join ds in db.DesignationInfoes on em.DesignationCode equals ds.DesignationCode
                              join dpt in db.DepartmentInfoes on em.DepartmentCode equals dpt.DepartmentCode into empGroup
                              where em.Status == "Active"
                              from rt in empGroup.DefaultIfEmpty()
                              orderby em.EmployeeName
                              select new
                              {
                                  EmployeeID = (int?)em.EmployeeID,
                                  em.EmployeeCode,
                                  em.EmployeeName,
                                  em.DesignationCode,
                                  ds.DesignationName,
                                  em.DepartmentCode,
                                  rt.DepartmentName,
                                  em.Status,
                              }).ToList();
                return emList;
            }
        }

        public object GetEmployeeByRoleList(int RoleID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var emList = (from em in db.EmployeeInfoes
                              join ds in db.DesignationInfoes on em.DesignationCode equals ds.DesignationCode
                              join dpt in db.DepartmentInfoes on em.DepartmentCode equals dpt.DepartmentCode into empGroup
                              from rl in db.RLConfs
                              where em.Status == "Active" && rl.Emp_ID == em.EmployeeID && rl.RL_ID == RoleID
                              from rt in empGroup.DefaultIfEmpty()
                              orderby em.EmployeeName
                              select new
                              {
                                  EmployeeID = (int?)em.EmployeeID,
                                  em.EmployeeCode,
                                  em.EmployeeName,
                                  em.DesignationCode,
                                  ds.DesignationName,
                                  em.DepartmentCode,
                                  rt.DepartmentName,
                                  em.Status,
                              }).ToList();
                return emList;
            }
        }

        public object GetEmployeeByDeptAndUnit(string unitCode)
        {
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (!IsNullOrEmpty(unitCode))
            {
                //unitCode = HttpContext.Current.Session["UnitCode"].ToString();//change by siam
                //unitCode = unitCode.Replace("\"", " ");//change by siam


                using (PDMSEntities db = new PDMSEntities())
                {
                    //string userUnitCode = HttpContext.Current.Session["UnitCode"].ToString();
                    var emList = db.Database.SqlQuery<VW_EmpInfo>("select distinct EmployeeID, EmployeeName, EmployeeCode, CompanyCode, UnitCode, UnitName," +
                                               "Email, DepartmentName, DepartmentCode, DesignationName, DesignationCode from VW_EmpInfo where " +
                                               "UnitCode in ( " + unitCode + " ) and DepartmentCode = " + dptCode + " ").ToList();

                    return emList;
                }
            }

            using (PDMSEntities db = new PDMSEntities())
            {
                unitCode = HttpContext.Current.Session["UnitCode"].ToString();//change by arman
                unitCode = unitCode.Replace("\"", " ");//change by arman
                var emList = db.Database.SqlQuery<VW_EmpInfo>("select distinct EmployeeID, EmployeeName, EmployeeCode, CompanyCode, UnitCode, UnitName, Email, DepartmentName, DepartmentCode, DesignationName, DesignationCode from VW_EmpInfo where UnitCode in ( " + unitCode + " ) and DepartmentCode = " + dptCode + " ").ToList();

                return emList;
            }
        }


        public object GetEmployeeByDept(string dptCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var emList = db.VW_EmpInfo.Where(x=> x.DepartmentCode == dptCode).GroupBy(x => x.EmployeeCode).Select(x => x.FirstOrDefault()).ToList();

                return emList;
            }
        }

        public bool InsertEmployeeInfo(EmployeeInfo master)
        {
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.EmployeeInfoes.Add(master);
                        obj.SaveChanges();

                        MaxCode = master.EmployeeCode;
                        MaxID = master.EmployeeID.ToString();

                        _adt.InsertAudit("frmEmployeeInfo", "EmployeeInfo", IUMode, "", master.EmployeeID);
                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }

            return false;
        }

        public bool UpdateEmployeeInfo(EmployeeInfo master)
        {
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.EmployeeInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.EmployeeName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.DepartmentCode).IsModified = true;
                        entry.Property(e => e.DesignationCode).IsModified = true;
                        entry.Property(e => e.Email).IsModified = true;
                        entry.Property(e => e.PhoneNo).IsModified = true;
                        entry.Property(e => e.LM_Code).IsModified = true;

                        db.SaveChanges();

                        MaxCode = master.EmployeeCode;
                        MaxID = master.EmployeeID.ToString();

                        _adt.InsertAudit("frmEmployeeInfo", "EmployeeInfo", IUMode, "", master.EmployeeID);
                        return true;
                    }
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return true;
                    }
                }
            }
            return false;
        }

        public object IsLogInInfoExist(string employeeId)
        {
            using (PDMSSecurityEntities db = new PDMSSecurityEntities())
            {
                int intEmployeeId = Convert.ToInt32(employeeId);
                var emList = (from u in db.UserLogins
                              where u.EmployeeID == intEmployeeId
                              select new
                              {
                                  u.LogID
                              }).ToList();

                return emList;
            }
        }
    }
}