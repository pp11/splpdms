using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class ProposalApprovalUnitSelectionDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);
        private readonly CommonMailer _mailer = new CommonMailer();
        public object GetNewProductProposalApprovalList(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposalFromMFR = (from m in db.MfrMsts
                                          join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                          join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                          where m.PmdApprovalStatus == "Approved" && m.MartketingApprovalStatus == "Approved" && m.HoMApprovalStatus == "Approved"
                                                && !(from p in db.ProjectApprovalMsts select p.ProposalNo).Contains(m.ProposalNo)
                                                && vp.Department == department
                                                && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                          orderby m.ProposalNo descending
                                          select new
                                          {
                                              m.ProposalNo,
                                              m.MfrStatus,
                                              vp.GenericStrength,
                                              vp.DosageName,
                                              vp.TherapeuticName,
                                              //ProposedBy=e.EmployeeName,
                                              vp.ProposedBy,
                                              vp.ProposalDate,
                                              vp.Indication,
                                              //vp.Username
                                              Username= e.EmployeeName
                                          }).ToList();
                return AllProposalFromMFR;
            }
        }

        public object GetExistingProjectApprovalList(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProjectApprovalList = (from pm in db.ProjectApprovalMsts
                                              join vp in db.VW_ProductProposal on pm.ProposalNo equals vp.ProposalNo
                                              join cm in db.CompanyInfoes on pm.CompanyCode equals cm.CompanyCode
                                              join cu in db.CompUnitInfoes on pm.CompUnitCode equals cu.CompUnitCode
                                              join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                              where pm.ApprovalStatus == null
                                              && vp.Department == department
                                              && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(pm.ProposalNo)
                                              orderby pm.ProposalNo descending
                                              select new
                                              {
                                                  pm.ProposalNo,
                                                  pm.ProjectNo,
                                                  pm.CompanyCode,
                                                  cm.CompanyName,
                                                  pm.CompUnitCode,
                                                  cu.CompUnitName,
                                                  pm.SelectionComments,
                                                  vp.GenericStrength,
                                                  vp.DosageName,
                                                  vp.TherapeuticName,
                                                  vp.ProposedBy,
                                                  vp.ProposalDate,
                                                  vp.Indication,
                                                  Username = e.EmployeeName
                                              }).ToList();
                return AllProjectApprovalList;
            }
        }

        public bool InsertOrUpdateProductProposalApproval(ProjectApprovalMst projectApprovalMst, string formName, string deptName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);
                string status;
                try
                {
                    //var existingProjectApprovalMst = (from y in db.ProjectApprovalMsts
                    //                                  where y.ProposalNo == projectApprovalMst.ProposalNo && y.CompanyCode == projectApprovalMst.CompanyCode && y.CompUnitCode == projectApprovalMst.CompUnitCode
                    //                                  select y).FirstOrDefault();
                    var existingProjectApprovalMst = (from y in db.ProjectApprovalMsts
                                                      where y.ProposalNo == projectApprovalMst.ProposalNo
                                                      select y).FirstOrDefault();
                    if (existingProjectApprovalMst == null)
                    {
                        //int mxId = db.ProjectApprovalMsts.Select(x => x.ProposalApprovalMstID).DefaultIfEmpty(0).Max();
                        string mxNo = db.ProjectApprovalMsts.Select(x => x.ProjectNo).Max();
                        if (mxNo == null)
                        {
                            mxNo = "0";
                        }
                        int mxId = Convert.ToInt32(mxNo);

                        projectApprovalMst.ProjectNo = (mxId + 1).ToString("0000");
                        projectApprovalMst.ApprovalDate = DateTime.Now;
                        db.ProjectApprovalMsts.Add(projectApprovalMst);
                        db.SaveChanges();
                        _adt.InsertAudit("frmProposalApprovalUnitSelection", "ProjectApprovalMst", IUMode, projectApprovalMst.ProposalNo, userID);
                        //projectApprovalDtl.ProposalApprovalMstID = projectApprovalMst.ProposalApprovalMstID;
                        MaxCode = projectApprovalMst.ProjectNo;
                        IUMode = "I";

                        var enteredBy = userID.ToString();
                        var enteredDate = DateTime.Now;

                        if (projectApprovalMst.CompanyCode != "")
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(projectApprovalMst.ProjectNo, projectApprovalMst.ProposalNo, formName, deptName, enteredDate, enteredDate, status, enteredBy, projectApprovalMst.ProposalApprovalMstID);
                        //--------------------temporary Only For Atiquzzaman---------------------------
                        var chk = (from t in db.VW_ProductProposal
                            where t.ProposalNo == projectApprovalMst.ProposalNo
                            select t).FirstOrDefault();
                        //NotifyMail(projectApprovalMst.ProposalNo, chk.NatureOfProduct, chk.ProductNatureName, chk.GenericStrength,chk.EmployeeName);
                        //----------------------------------------
                    }
                    else
                    {
                        IUMode = "U";
                        //projectApprovalDtl.ProposalApprovalMstID = existingProjectApprovalMst.ProposalApprovalMstID;
                        var entry = db.Entry(existingProjectApprovalMst);
                        existingProjectApprovalMst.CompanyCode = projectApprovalMst.CompanyCode;
                        existingProjectApprovalMst.CompUnitCode = projectApprovalMst.CompUnitCode;
                        existingProjectApprovalMst.SelectionComments = projectApprovalMst.SelectionComments;
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.CompanyCode).IsModified = true;
                        entry.Property(e => e.CompUnitCode).IsModified = true;
                        entry.Property(e => e.SelectionComments).IsModified = true;

                        db.SaveChanges();
                        _adt.InsertAudit("frmProposalApprovalUnitSelection", "ProjectApprovalMst", IUMode, projectApprovalMst.ProposalNo, userID);

                        var enteredBy = userID.ToString();
                        var enteredDate = DateTime.Now;

                        if (projectApprovalMst.CompanyCode != "")
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(projectApprovalMst.ProjectNo, projectApprovalMst.ProposalNo, formName, deptName, enteredDate, enteredDate, status, enteredBy, projectApprovalMst.ProposalApprovalMstID);
                        MaxCode = existingProjectApprovalMst.ProjectNo;
                       
                    }

                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }
        //private void NotifyMail(string propNo, string productNatureCode, string productNatureName, string genericStrength, string employeeName)
        //{
        //    string subject = "Generated From:  Proposal Approval Unit Selection";
        //    string body = "Dear Sir," +
        //                  Environment.NewLine +
        //                  Environment.NewLine +
        //                  "A new proposal is waiting for your approval.Please check into the system for more details." +
        //                  Environment.NewLine +
        //                  Environment.NewLine +
        //                  "Regards," +
        //                  Environment.NewLine +
        //                  Environment.NewLine +
        //                  "PDMS Team" +
        //                  Environment.NewLine +
        //                  Environment.NewLine +
        //                  "Note: This is an automated e-mail. Do not reply."
        //                  + Environment.NewLine
        //                  + Environment.NewLine + Environment.NewLine + "Proposal No: " + propNo
        //                  + Environment.NewLine + Environment.NewLine + "Product Nature: " + productNatureName
        //                  + Environment.NewLine + Environment.NewLine + "Generic & Strength: " + genericStrength
        //                  + Environment.NewLine + Environment.NewLine + "Raised by: " + employeeName
        //                  + Environment.NewLine + Environment.NewLine + "Mail Raised From: TFR Approval";


        //    if (productNatureCode == "0001" || productNatureCode == "0002" || productNatureCode == "0099")
        //    {
        //        //_mailer.SendMail("atiq@squaregroup.com", subject, body);
        //        //_mailer.SendMail("bimal@squaregroup.com", subject, body);
        //    }
        //    //else
        //    //{
        //    //    _mailer.SendMail("jayantadg@squaregroup.com", subject, body);
        //    //}
        //}
    }
}