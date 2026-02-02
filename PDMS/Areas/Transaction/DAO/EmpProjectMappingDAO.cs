using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class EmpProjectMappingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int str = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from t in db.ProjectApprovalMsts
                            join u in db.VW_ProductProposal on t.ProposalNo equals u.ProposalNo
                            join cm in db.CompanyInfoes on t.CompanyCode equals cm.CompanyCode
                            join cu in db.CompUnitInfoes on t.CompUnitCode equals cu.CompUnitCode
                            where (from x in db.EmpUnitMappings where x.EmpID == str select x.UnitCode).Contains(t.CompUnitCode)
                            && t.ApprovalStatus == "Approved"
                            orderby t.ProposalNo descending
                            select new
                            {
                                u.ProposalNo,
                                t.ProjectNo,
                                u.GenericStrength,
                                u.DosageName,
                                u.ProposalDate,
                                u.Department,
                                cm.CompanyName,
                                t.CompanyCode,
                                t.CompUnitCode,
                                cu.CompUnitName
                            }).ToList();

                return list;
            }
        }

        public bool InsertUpdateEmpProjectMap(List<EmpProjectMapping> masterList, string formName, string deptName)
        {
            IUMode = "I";
            if (masterList.Count > 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int assignBy = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                        string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

                        foreach (EmpProjectMapping emp in masterList)
                        {
                            var chck = obj.EmpProjectMappings.Where(x =>
                                x.ProjectNo == emp.ProjectNo && x.EmployeeID == emp.EmployeeID);

                            if (!chck.Any())
                            {
                                var empDtls = obj.EmployeeInfoes.Where(x => x.EmployeeID == emp.EmployeeID)
                                    .FirstOrDefault();

                                emp.DepartmentCode = deptCode;
                                emp.AssignBy = assignBy;
                                emp.AssignDate = DateTime.Now;
                                obj.EmpProjectMappings.Add(emp);
                                obj.SaveChanges();

                                var minDate = (from a in obj.EmpProjectMappings where a.ProjectNo == emp.ProjectNo && a.DepartmentCode == deptCode select a.AssignDate).Min();

                                var maxDate = (from a in obj.EmpProjectMappings where a.ProjectNo == emp.ProjectNo && a.DepartmentCode == deptCode select a.AssignDate).Max();

                                int AssignedEmployee = (from a in obj.EmpProjectMappings where a.ProjectNo == emp.ProjectNo && a.DepartmentCode == deptCode select a.EmployeeID).Count();

                                var DepShortName = (from a in obj.DepartmentInfoes where a.DepartmentCode == deptCode select new { a.ShortName }).FirstOrDefault();

                                var status = " No. of Assigned Employee : " + AssignedEmployee;

                                _adt.InsertProjectDeptActivityStatus(emp.ProjectNo, "", formName, DepShortName.ShortName, minDate, maxDate, status, assignBy.ToString(), emp.EmpProjectMappingID);

                                NotifyMail(empDtls.Email, emp.ProjectNo);
                            }
                        }

                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException != null && ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }

                        return false;
                    }
                }
            }
            return false;
        }

        public bool DeleteEmployeeMap(int empMapID, string projectNo, string formName)
        {
            int assignBy = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            try
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    IUMode = "U";

                    var deltEmpMap = db.EmpProjectMappings.FirstOrDefault(x => x.EmpProjectMappingID == empMapID);

                    db.EmpProjectMappings.Remove(deltEmpMap ?? throw new InvalidOperationException());
                    db.SaveChanges();

                    var minDate = (from a in db.EmpProjectMappings where a.ProjectNo == projectNo && a.DepartmentCode == deptCode select a.AssignDate).Min();

                    var maxDate = (from a in db.EmpProjectMappings where a.ProjectNo == projectNo && a.DepartmentCode == deptCode select a.AssignDate).Max();

                    int AssignedEmployee = (from a in db.EmpProjectMappings where a.ProjectNo == projectNo && a.DepartmentCode == deptCode select a.EmployeeID).Count();

                    var DepShortName = (from a in db.DepartmentInfoes where a.DepartmentCode == deptCode select new { a.ShortName }).FirstOrDefault();

                    string depName = DepShortName.ShortName;

                    var status = " No. of Assigned Employee : " + AssignedEmployee;

                    _adt.InsertProjectDeptActivityStatus(projectNo, "", formName, depName, minDate, maxDate, status, assignBy.ToString(), 1);

                    return true;
                }
            }
            catch
            {
                return false;
            }
        }

        public object EmpProjectMapMaster(string unitCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var unitCodeList = unitCode.Split(',').Select(u => u.Trim()).ToList();

                int str = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var mpList = (from t in db.EmpProjectMappings
                              from tx in db.ProjectApprovalMsts
                              join u in db.VW_ProductProposal on tx.ProposalNo equals u.ProposalNo
                              join cm in db.CompanyInfoes on t.CompanyCode equals cm.CompanyCode
                              join cu in db.CompUnitInfoes on tx.CompUnitCode equals cu.CompUnitCode
                              where (from x in db.EmpUnitMappings where x.EmpID == str select x.UnitCode).Contains(
                                  tx.CompUnitCode)
                                  && tx.ProjectNo == t.ProjectNo
                                  && unitCodeList.Contains(t.UnitCode)
                              orderby u.ProposalNo descending
                              select new
                              {
                                  u.ProposalNo,
                                  t.ProjectNo,
                                  u.GenericStrength,
                                  u.DosageName,
                                  u.ProposalDate,
                                  cm.CompanyName,
                                  t.CompanyCode,
                                  u.Department,
                                  tx.CompUnitCode,
                                  cu.CompUnitName
                              }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return mpList;
            }
        }

        public object EmpProjectMapDetails(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                string unitCode = HttpContext.Current.Session["UnitCode"].ToString();
                var mpList = (from t in db.EmpProjectMappings
                              join e in db.VW_EmpInfo on t.EmployeeID equals e.EmployeeID
                              where t.ProjectNo == projNo && t.CompanyCode == e.CompanyCode && t.UnitCode == e.UnitCode && t.DepartmentCode == dptCode
                              select new
                              {
                                  t.EmpProjectMappingID,
                                  t.ProjectNo,
                                  t.EmployeeID,
                                  t.AssignDate,
                                  e.EmployeeCode,
                                  e.CompanyCode,
                                  e.EmployeeName,
                                  e.DepartmentName,
                                  e.DesignationName,
                                  e.UnitCode,
                              }).Distinct().ToList();

                return mpList;
            }
        }

        ///report

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from t in db.VW_ProductInfo
                            join u in db.EmpProjectMappings on t.ProjectNo equals u.ProjectNo
                            select new
                            {
                                t.ProjectNo,
                                t.GenericStrength,
                                t.DosageName,
                                t.TherapeuticName
                            }).Distinct().ToList();

                return list;
            }
        }

        public object EmpProjectMapDetailsForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                string unitCode = HttpContext.Current.Session["UnitCode"].ToString();
                var mpList = (from t in db.EmpProjectMappings
                              join e in db.VW_EmpInfo on t.EmployeeID equals e.EmployeeID
                              join ei in db.EmployeeInfoes on t.AssignBy equals ei.EmployeeID
                              join d in db.DesignationInfoes on ei.DesignationCode equals d.DesignationCode
                              where t.ProjectNo == projNo && t.CompanyCode == e.CompanyCode && t.UnitCode == e.UnitCode && t.DepartmentCode == e.DepartmentCode
                              select new
                              {
                                  t.EmpProjectMappingID,
                                  t.ProjectNo,
                                  t.EmployeeID,
                                  t.AssignDate,
                                  e.EmployeeCode,
                                  e.CompanyCode,
                                  e.EmployeeName,
                                  e.DepartmentName,
                                  e.DesignationName,
                                  e.UnitCode,
                                  AssignByDesignationName = d.DesignationName,
                                  AssignBy = ei.EmployeeName
                              }).Distinct().ToList();

                return mpList;
            }
        }

        private void NotifyMail(string email, string propNo)
        {
            string subject = "You have been assigned : A New Project (Project #" + propNo + ")";
            string body = "You have been assigned for the Project No: " + propNo + ". Please login into the system for further details.";

            _mailer.SendMail(email, subject, body);
        }
    }
}