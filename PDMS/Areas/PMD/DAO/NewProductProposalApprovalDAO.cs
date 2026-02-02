using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class NewProductProposalApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();


        public object GetNewProductProposalApprovalList(string department)
        {
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposalFromMFR = (from p in db.ProjectApprovalMsts                                              
                                          join vp in db.VW_ProductProposal on p.ProposalNo equals vp.ProposalNo
                                          join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                          where p.ApprovalStatus == null                     
                    && !(from pd in db.ProjectApprovalDtls where pd.DepartmentCode == departmentCode select pd.ProposalApprovalMstID).Contains(p.ProposalApprovalMstID)
                    && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(p.ProposalNo)
                    && vp.Department == department
                                          orderby p.ProposalNo descending
                                          select new
                                          {
                                              p.ProposalApprovalMstID,
                                              p.ProposalNo,
                                              p.ProjectNo,
                                              vp.GenericStrength,
                                              vp.DosageName,
                                              vp.TherapeuticName,
                                              vp.ProposedBy,
                                              vp.ProposalDate,
                                              vp.Indication,
                                              //vp.Username
                                              Username = e.EmployeeName
                                          }).ToList();
                return AllProposalFromMFR;
            }
        }

        public object GetExistingProjectApprovalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

                var AllProjectApprovalList = (from pm in db.ProjectApprovalMsts
                                              join pd in db.ProjectApprovalDtls on pm.ProposalApprovalMstID equals pd.ProposalApprovalMstID
                                              join vp in db.VW_ProductProposal on pm.ProposalNo equals vp.ProposalNo
                                              join cm in db.CompanyInfoes on pm.CompanyCode equals cm.CompanyCode
                                              join cu in db.CompUnitInfoes on pm.CompUnitCode equals cu.CompUnitCode
                                              join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                              where (pm.ApprovalStatus == "OnHold" || pm.ApprovalStatus == null) && pd.DepartmentCode == departmentCode
                                              && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(pm.ProposalNo)
                                              orderby pm.ProposalNo descending
                                              select new
                                              {
                                                  pm.ProposalApprovalMstID,
                                                  pm.ProposalNo,
                                                  pm.ProjectNo,
                                                  pm.CompanyCode,
                                                  cm.CompanyName,
                                                  pm.CompUnitCode,
                                                  cu.CompUnitName,
                                                  pd.ApprovalStatus,
                                                  pd.RecommedDate,
                                                  pd.Comments,
                                                  vp.GenericStrength,
                                                  vp.DosageName,
                                                  vp.TherapeuticName,
                                                  vp.ProposedBy,
                                                  vp.ProposalDate,
                                                  vp.Indication,
                                                  //vp.Username
                                                  Username = e.EmployeeName
                                              }).ToList();
                return AllProjectApprovalList;
            }
        }

        public bool InsertOrUpdateProductProposalApproval(ProjectApprovalDtl projectApprovalDtl, string formName, string deptName, string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);
                string status = "";
                string ApprovalStatus = "";
                try
                {
                    //var existingProjectApprovalMst = (from y in db.ProjectApprovalMsts
                    //                                  where y.ProposalNo == projectApprovalMst.ProposalNo && y.CompanyCode == projectApprovalMst.CompanyCode && y.CompUnitCode == projectApprovalMst.CompUnitCode
                    //                                  select y).FirstOrDefault();
                    //if (existingProjectApprovalMst == null)
                    //{
                    //    int mxId = db.ProjectApprovalMsts.Select(x => x.ProposalApprovalMstID).DefaultIfEmpty(0).Count();
                    //    projectApprovalMst.ProjectNo = (mxId + 1).ToString("0000");
                    //    db.ProjectApprovalMsts.Add(projectApprovalMst);
                    //    db.SaveChanges();
                    //    _adt.InsertAudit("frmNewProductProposalApproval", "TfrMst", IUMode, projectApprovalMst.ProposalNo, userID);
                    //    projectApprovalDtl.ProposalApprovalMstID = projectApprovalMst.ProposalApprovalMstID;
                    //    MaxCode = projectApprovalMst.ProjectNo;
                    //}
                    //else
                    //{
                    //projectApprovalDtl.ProposalApprovalMstID = projectApprovalMst.ProposalApprovalMstID;
                    // MaxCode = projectApprovalMst.ProjectNo;

                    //}

                    IUMode = "I";

                    projectApprovalDtl.EmployeeID = userID;
                    projectApprovalDtl.DepartmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                    var existingFrmSpclRoles = db.FrmSpclRoles.Where(f => f.DepartmentCode == projectApprovalDtl.DepartmentCode).FirstOrDefault();
                    projectApprovalDtl.AssignRole = existingFrmSpclRoles.RoleName;
                    projectApprovalDtl.SlNo = existingFrmSpclRoles.SlNo;
                    projectApprovalDtl.RecommedDate = DateTime.Today;

                    var existingProjectApprovalDtl = (from y in db.ProjectApprovalDtls
                                                      where y.ProposalApprovalMstID == projectApprovalDtl.ProposalApprovalMstID && y.EmployeeID == projectApprovalDtl.EmployeeID
                                                      select y).FirstOrDefault();
                    if (existingProjectApprovalDtl == null)
                    {
                        db.ProjectApprovalDtls.Add(projectApprovalDtl);
                        db.SaveChanges();
                    }
                    else
                    {
                        projectApprovalDtl.ProposalApprovalDtlID = existingProjectApprovalDtl.ProposalApprovalDtlID;
                        //db.existingProjectApprovalDtl.Attach(projectApprovalDtl);
                        existingProjectApprovalDtl.ApprovalStatus = projectApprovalDtl.ApprovalStatus;
                        existingProjectApprovalDtl.Comments = projectApprovalDtl.Comments;
                        var entry = db.Entry(existingProjectApprovalDtl);

                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ApprovalStatus).IsModified = true;
                        entry.Property(e => e.Comments).IsModified = true;

                        db.SaveChanges();
                        _adt.InsertAudit("frmNewProductProposalApproval", "ProjectApprovalDtl", IUMode, projectApprovalDtl.ProposalApprovalDtlID.ToString(), userID);
                    }

                    var empList = (from a in db.ProjectApprovalMsts
                                   join b in db.ProjectApprovalDtls on a.ProposalApprovalMstID equals b.ProposalApprovalMstID
                                   join c in db.VW_EmpInfo on b.EmployeeID equals c.EmployeeID
                                   join d in db.DepartmentInfoes on c.DepartmentCode equals d.DepartmentCode
                                   where a.ProjectNo == projectNo && b.ApprovalStatus == "Approved"
                                   select new
                                   {
                                       b.EmployeeID,
                                       c.EmployeeName,
                                       b.DepartmentCode,
                                       c.DepartmentName,
                                       d.ShortName,
                                       c.DesignationName,
                                       b.AssignRole
                                   }).ToList().Distinct();

                    if (empList.Count() > 0)
                    {
                        foreach (var item in empList)
                        {
                            //var text = "Approved By";
                            //status = status + ',' + item.EmployeeName + " " + item.DepartmentName + " " + item.DesignationName;

                            if (status == "")
                            {
                                status = item.ShortName;
                            }
                            else
                            {
                                status = status + ',' + item.ShortName;
                            }
                        }

                        ApprovalStatus = "Approved by" + " " + status;
                    }
                    else
                    {
                        ApprovalStatus = "Not Approved";
                    }

                    var enteredBy = userID.ToString();
                    var enteredDate = DateTime.Now;

                    _adt.InsertActivityStatus(projectNo, "", formName, deptName, enteredDate, enteredDate, ApprovalStatus, enteredBy, 1);

                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }
    }
}