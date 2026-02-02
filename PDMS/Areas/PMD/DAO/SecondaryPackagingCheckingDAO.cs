using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class SecondaryPackagingCheckingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.SecondaryPackagings
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from gd in db.SecondaryPackagingCheckDtls where gd.DepartmentCode == dptCode select gd.SecondaryPackagingID).Contains(a.SecondaryPackagingID)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.SecondaryPackagingID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertData(SecondaryPackagingCheckDtl data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            string status = "";

            string empID = HttpContext.Current.Session["empID"].ToString();
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var spclRl = obj.FrmSpclRoles.FirstOrDefault(x => x.DepartmentCode == dptCode);
                        data.AssignRole = spclRl.RoleName;
                        data.Slno = spclRl.SlNo;
                        data.EmployeeID = empID;
                        data.DepartmentCode = dptCode;
                        obj.SecondaryPackagingCheckDtls.Add(data);
                        obj.SaveChanges();
                        MaxID = data.SecondaryPackagingCheckDtlID.ToString();
                        isTrue = true;
                        _adt.InsertAudit("frmSecondaryPackagingChecking", "SecondaryPackagingCheckDtl", IUMode, data.ProjectNo, data.SecondaryPackagingCheckDtlID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        var DepShortName = (from a in obj.DepartmentInfoes
                                            where a.DepartmentCode == dptCode
                                            select new { a.ShortName }).FirstOrDefault();
                        String depName = DepShortName.ShortName;

                        var minDate = obj.SecondaryPackagingCheckDtls.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.CheckDate);
                        var maxDate = obj.SecondaryPackagingCheckDtls.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.CheckDate);

                        if (data.CheckDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertProjectDeptActivityStatus(data.ProjectNo, "", formName, depName, minDate, maxDate, status, enteredBy, data.SecondaryPackagingCheckDtlID);

                        return isTrue;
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
            return isTrue;
        }

        public bool UpdateData(SecondaryPackagingCheckDtl data, string formName, string deptName)
        {
            string empID = HttpContext.Current.Session["empID"].ToString();
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            bool isTrue = false;
            IUMode = "U";
            string status = "";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        data.EmployeeID = empID;
                        data.DepartmentCode = dptCode;
                        db.SecondaryPackagingCheckDtls.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.CheckStatus).IsModified = true;
                        entry.Property(e => e.CheckDate).IsModified = true;
                        entry.Property(e => e.Comments).IsModified = true;

                        db.SaveChanges();
                        MaxID = data.SecondaryPackagingCheckDtlID.ToString();
                        isTrue = true;

                        _adt.InsertAudit("frmSecondaryPackagingChecking", "SecondaryPackagingCheckDtl", IUMode, data.ProjectNo, data.SecondaryPackagingCheckDtlID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        var DepShortName = (from a in db.DepartmentInfoes
                                            where a.DepartmentCode == dptCode
                                            select new { a.ShortName }).FirstOrDefault();
                        String depName = DepShortName.ShortName;

                        var minDate = db.SecondaryPackagingCheckDtls.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.CheckDate);
                        var maxDate = db.SecondaryPackagingCheckDtls.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.CheckDate);

                        if (data.CheckDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertProjectDeptActivityStatus(data.ProjectNo, "", formName, depName, minDate, maxDate, status, enteredBy, data.SecondaryPackagingCheckDtlID);

                        return isTrue;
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
            return isTrue;
        }

        public object SearchData()
        {
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.SecondaryPackagingCheckDtls
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join x in db.SecondaryPackagingApprovalDtls on new { a.ProjectNo, a.DepartmentCode } equals new { x.ProjectNo, x.DepartmentCode } into leftOuterJoin
                            from x in leftOuterJoin.DefaultIfEmpty()
                            where e.EmployeeID == empId
                            && a.DepartmentCode == dptCode
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.CheckStatus,
                                a.CheckDate,
                                a.Comments,
                                a.EmployeeID,
                                a.AssignRole,
                                a.Slno,
                                a.SecondaryPackagingCheckDtlID,
                                a.SecondaryPackagingID,
                                x.ApprovalStatus
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}