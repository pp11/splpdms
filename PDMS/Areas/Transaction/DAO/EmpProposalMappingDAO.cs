using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class EmpProposalMappingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProposalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                if (HttpContext.Current.Session["DPTShortName"].ToString() == "FD")
                {
                    string cmp = string.IsNullOrEmpty(HttpContext.Current.Session["CompanyCode"] as string) ? "" : HttpContext.Current.Session["CompanyCode"].ToString();
                    string unt = string.IsNullOrEmpty(HttpContext.Current.Session["UnitCode"] as string) ? "" : HttpContext.Current.Session["UnitCode"].ToString();

                    var list = (from t in db.VW_ProductProposal
                                join unm in db.ProposalUnitSelectionMsts on t.ProposalNo equals unm.ProposalNo
                                join und in db.ProposalUnitSelectionDtls on unm.UnitSelectMstID equals und.UnitSelectMstID
                                where t.Status == "Active" &&
                                      !(from u in db.ProjectApprovalMsts select u.ProposalNo).Contains(t.ProposalNo) &&
                                      cmp.Contains(und.CompanyCode) && unt.Contains(und.CompUnitCode)
                                orderby t.ProposalNo descending
                                select new
                                {
                                    t.ProposalNo,
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.ProposalDate,
                                    t.ProductNatureName,
                                    t.PackSizeName,
                                    t.ProposedBy,
                                    t.Department
                                }).ToList();

                    return list;
                }

                if (HttpContext.Current.Session["DPTShortName"].ToString() == "TSD" || HttpContext.Current.Session["DPTShortName"].ToString() == "PMD")
                {
                    var list = (from t in db.VW_ProductProposal
                                join unm in db.ProposalUnitSelectionMsts on t.ProposalNo equals unm.ProposalNo
                                join und in db.ProposalUnitSelectionDtls on unm.UnitSelectMstID equals und.UnitSelectMstID
                                where t.Status == "Active" &&
                                      !(from u in db.ProjectApprovalMsts select u.ProposalNo).Contains(t.ProposalNo)
                                select new
                                {
                                    t.ProposalNo,
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.ProposalDate,
                                    t.ProductNatureName,
                                    t.PackSizeName,
                                    t.EmployeeName,
                                    t.Department
                                }).Distinct().OrderByDescending(t=> t.ProposalNo).ToList();

                    return list;
                }

                return null;
            }
        }

        public object EmpProposalMapMaster(string unitCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                // Split unitCode into a list if multiple values exist
                var unitCodeList = unitCode.Split(',').Select(u => u.Trim()).ToList();

                var mpList = (from t in db.EmpProposalMappings
                              join u in db.VW_ProductProposal on t.ProposalNo equals u.ProposalNo
                              where !(from dd in db.ProjectApprovalMsts select dd.ProposalNo).Contains(t.ProposalNo)
                             && unitCodeList.Contains(t.DeptCode)
                              orderby u.ProposalNo descending
                              select new
                              {
                                  u.ProposalNo,
                                  u.GenericStrength,
                                  u.DosageName,
                                  u.ProposalDate,
                                  t.DeptCode,
                                  u.Department
                              }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return mpList;
            }
        }

        public bool InsertUpdateEmpProposalMap(List<EmpProposalMapping> masterList, string formName, string deptName)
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

                        foreach (EmpProposalMapping emp in masterList)
                        {
                            var check = obj.EmpProposalMappings.Where(x =>
                                x.ProposalNo == emp.ProposalNo && x.EmployeeID == emp.EmployeeID);

                            if (!check.Any())
                            {
                                var empDtls = obj.EmployeeInfoes.Where(x => x.EmployeeID == emp.EmployeeID)
                                    .FirstOrDefault();

                                emp.DeptCode = deptCode;
                                emp.AssignedBy = assignBy;
                                emp.AssignedDate = DateTime.Now;
                                obj.EmpProposalMappings.Add(emp);
                                obj.SaveChanges();

                                NotifyMail(empDtls.Email, emp.ProposalNo);

                                //var minDate = (from a in obj.EmpProposalMappings where a.ProposalNo == emp.ProposalNo && a.DepartmentCode == deptCode select a.AssignDate).Min();

                                //var maxDate = (from a in obj.EmpProposalMappings where a.ProposalNo == emp.ProposalNo && a.DepartmentCode == deptCode select a.AssignDate).Max();

                                //int AssignedEmployee = (from a in obj.EmpProposalMappings where a.ProposalNo == emp.ProposalNo && a.DepartmentCode == deptCode select a.EmployeeID).Count();

                                //var DepShortName = (from a in obj.DepartmentInfoes where a.DepartmentCode == deptCode select new { a.ShortName }).FirstOrDefault();

                                //String depName = DepShortName.ShortName;

                                //var status = " No. of Assigned Employee : " + AssignedEmployee;

                                //_adt.InsertProposalDeptActivityStatus(emp.ProposalNo, "", formName, depName, minDate, maxDate, status, assignBy.ToString(), emp.EmpProposalMappingID);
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

        public bool DeleteEmployeeMap(int empMapId, string proposalNo, string formName)
        {
            try
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    IUMode = "U";

                    var deltEmpMap = db.EmpProposalMappings.FirstOrDefault(x => x.MappingID == empMapId);

                    db.EmpProposalMappings.Remove(deltEmpMap ?? throw new InvalidOperationException());
                    db.SaveChanges();

                    //var minDate = (from a in db.EmpProposalMappings where a.ProposalNo == ProposalNo && a.DepartmentCode == deptCode select a.AssignDate).Min();

                    //var maxDate = (from a in db.EmpProposalMappings where a.ProposalNo == ProposalNo && a.DepartmentCode == deptCode select a.AssignDate).Max();

                    //int AssignedEmployee = (from a in db.EmpProposalMappings where a.ProposalNo == ProposalNo && a.DepartmentCode == deptCode select a.EmployeeID).Count();

                    //var DepShortName = (from a in db.DepartmentInfoes where a.DepartmentCode == deptCode select new { a.ShortName }).FirstOrDefault();

                    //String depName = DepShortName.ShortName;

                    //var status = " No. of Assigned Employee : " + AssignedEmployee;

                    //_adt.InsertProposalDeptActivityStatus(ProposalNo, "", formName, depName, minDate, maxDate, status, assignBy.ToString(), 1);

                    return true;
                }
            }
            catch
            {
                return false;
            }
        }


        public object EmpProposalMapDetails(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

                var mpList = (from t in db.EmpProposalMappings
                              join e in db.VW_EmpInfo on t.EmployeeID equals e.EmployeeID
                              where t.ProposalNo == projNo && t.DeptCode == dptCode
                              select new
                              {
                                  t.MappingID,
                                  t.ProposalNo,
                                  t.EmployeeID,
                                  t.AssignedDate,
                                  e.EmployeeCode,
                                  e.EmployeeName,
                                  e.DepartmentName,
                                  e.DesignationName,
                              }).Distinct().ToList();

                return mpList;
            }
        }

        private void NotifyMail(string email, string propNo)
        {
            string subject = "You have been assigned : A New Proposal (Proposal #" + propNo + ")";
            string body = "You have been assigned for the Proposal No: " + propNo + ". Please login into the system for further details.";

            _mailer.SendMail(email, subject, body);
        }
    }
}