using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class SecondaryPackagingApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.SecondaryPackagingCheckDtls
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from gd in db.SecondaryPackagingApprovalDtls where gd.DepartmentCode == dptCode select gd.SecondaryPackagingID).Contains(a.SecondaryPackagingID)
                            && c.EmployeeID == empId
                            && a.CheckStatus == "Approved"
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

        public bool InsertData(SecondaryPackagingApprovalDtl data, string formName, string deptName)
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
                        obj.SecondaryPackagingApprovalDtls.Add(data);
                        obj.SaveChanges();
                        MaxID = data.SecondaryPkgApprovalDtlID.ToString();
                        isTrue = true;
                        _adt.InsertAudit("frmSecondaryPackagingChecking", "SecondaryPackagingCheckDtl", IUMode, data.ProjectNo, data.SecondaryPkgApprovalDtlID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        var DepShortName = (from a in obj.DepartmentInfoes
                                            where a.DepartmentCode == dptCode
                                            select new { a.ShortName }).FirstOrDefault();
                        String depName = DepShortName.ShortName;

                        var minDate = obj.SecondaryPackagingApprovalDtls.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.ApprovalDate);
                        var maxDate = obj.SecondaryPackagingApprovalDtls.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.ApprovalDate);

                        if (data.ApprovalDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertProjectDeptActivityStatus(data.ProjectNo, "", formName, depName, minDate, maxDate, status, enteredBy, data.SecondaryPkgApprovalDtlID);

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

        public bool UpdateData(SecondaryPackagingApprovalDtl data, string formName, string deptName)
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
                        db.SecondaryPackagingApprovalDtls.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ApprovalStatus).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        entry.Property(e => e.Comments).IsModified = true;

                        db.SaveChanges();
                        MaxID = data.SecondaryPkgApprovalDtlID.ToString();
                        isTrue = true;

                        _adt.InsertAudit("frmSecondaryPackagingChecking", "SecondaryPackagingCheckDtl", IUMode, data.ProjectNo, data.SecondaryPkgApprovalDtlID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        var DepShortName = (from a in db.DepartmentInfoes
                                            where a.DepartmentCode == dptCode
                                            select new { a.ShortName }).FirstOrDefault();
                        String depName = DepShortName.ShortName;

                        var minDate = db.SecondaryPackagingApprovalDtls.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.ApprovalDate);
                        var maxDate = db.SecondaryPackagingApprovalDtls.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.ApprovalDate);

                        if (data.ApprovalDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertProjectDeptActivityStatus(data.ProjectNo, "", formName, depName, minDate, maxDate, status, enteredBy, data.SecondaryPkgApprovalDtlID);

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

                var list = (from a in db.SecondaryPackagingApprovalDtls
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            where e.EmployeeID == empId
                             && a.DepartmentCode == dptCode
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.ApprovalStatus,
                                a.ApprovalDate,
                                a.Comments,
                                a.EmployeeID,
                                a.AssignRole,
                                a.Slno,
                                a.SecondaryPkgApprovalDtlID,
                                a.SecondaryPackagingID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}