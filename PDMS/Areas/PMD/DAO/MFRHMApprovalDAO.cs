using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class MFRHMApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();
        public object GetProposalListForHMApproval(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {

                var AllProposal = (from m in db.MfrMsts
                    join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                    join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                    where m.MfrStatus == "Active" && m.PmdApprovalStatus == "Approved" && m.MartketingApprovalStatus == "Approved"
                     && m.HoMApprovalStatus == null
                     && vp.Department == department
                     && !(from p in db.ProjectApprovalMsts select p.ProposalNo).Contains(m.ProposalNo)
                     orderby m.ProposalNo descending
                    select new
                    {
                        m.ProposalNo,
                        vp.GenericStrength,
                        vp.DosageName,
                        m.MfrStatus,
                        m.MfrNo,
                        m.MfrID,
                        //PreparedBy = vp.Username,
                        PreparedBy = e.EmployeeName,
                        m.PreparedDate,
                        m.Remarks,

                    }).ToList();
                return AllProposal;
            }
        }

        public object GetMFRHMApprovalList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposal = (from m in db.MfrMsts
                                   join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                   join e in  db.EmployeeInfoes on vp.Username equals  e.EmployeeCode
                                   where m.PreparedBy != null && m.MfrStatus == "Active" && m.MartketingApprovalStatus == "Approved"
                                   && m.HoMApprovalStatus != null
                                   && vp.Department == department
                                   && !(from p in db.ProjectApprovalMsts select p.ProposalNo).Contains(m.ProposalNo)
                                   orderby m.ProposalNo descending
                                   select new
                                   {
                                       m.ProposalNo,
                                       vp.GenericStrength,
                                       vp.DosageName,
                                       m.MfrStatus,
                                       m.MfrNo,
                                       m.MfrID,
                                       //PreparedBy = vp.Username,
                                       PreparedBy = e.EmployeeName,
                                       m.PreparedDate,
                                       m.Remarks,
                                       m.HoMApprovalStatus,
                                       m.HoMComments,
                                       m.HoMApporvedDate,
                                       m.HoMApprovedBy
                                   }).ToList();
                return AllProposal;
            }
        }

        public bool InsertOrUpdateMFRMST(MfrMst mfrMstDb, string formName, string deptName)
        {
            string userId = (HttpContext.Current.Session["empID"]).ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    IUMode = "I";
                    var updt = (from t in db.MfrMsts
                                where t.MfrID == mfrMstDb.MfrID
                                select t).FirstOrDefault();

                    // if (department=="PMD")
                    //{
                    updt.HoMApprovedBy = userId;
                    updt.HoMApporvedDate = DateTime.Now;
                    updt.HoMApprovalStatus = mfrMstDb.HoMApprovalStatus;
                    updt.HoMComments = mfrMstDb.HoMComments;

                    //mfrMstDb.PmdApprovedBy = userId;
                    //mfrMstDb.PmdApprovedDate=DateTime.Today;
                    //db.MfrMsts.Attach(mfrMstDb);
                    //var entry = db.Entry(mfrMstDb);
                    //entry.State = EntityState.Modified;
                    ////entry.Property(e => e.MfrNo).IsModified = false;
                    ////entry.Property(e => e.ProposalNo).IsModified = false;
                    ////entry.Property(e => e.PreparedDate).IsModified = false;
                    //entry.Property(e => e.MfrDate).IsModified = false;
                    ////entry.Property(e => e.MfrDate).IsModified = entry.OriginalValues.
                    //entry.Property(e => e.PmdApprovedBy).IsModified = true;
                    //entry.Property(e => e.PmdApprovedDate).IsModified = true;
                    //entry.Property(e => e.PmdApprovalStatus).IsModified = true;
                    //entry.Property(e => e.PmdComments).IsModified = true;

                    //}
                    //else if (department == "Marketing")
                    //{
                    //mfrMstDb.MarketingApprovedBy = userId;
                    //mfrMstDb.MarketingApprovedDate = DateTime.Today;
                    //mfrMstDb.MartketingApprovalStatus = mfrMstDb.PmdApprovalStatus;
                    //mfrMstDb.MarketingComments = mfrMstDb.PmdComments;
                    //db.MfrMsts.Attach(mfrMstDb);
                    //var entry = db.Entry(mfrMstDb);
                    //entry.State = EntityState.Modified;
                    ////entry.Property(e => e.MfrNo).IsModified = false;
                    ////entry.Property(e => e.ProposalNo).IsModified = false;
                    ////entry.Property(e => e.PreparedDate).IsModified = false;
                    ////entry.Property(e => e.MfrDate).IsModified = false;
                    //entry.Property(e => e.MarketingApprovedBy).IsModified = true;
                    //entry.Property(e => e.MarketingApprovedDate).IsModified = true;
                    //entry.Property(e => e.MartketingApprovalStatus).IsModified = true;
                    //entry.Property(e => e.MarketingComments).IsModified = true;

                    //    updt.MarketingApprovedBy = userId;
                    //    updt.MarketingApprovedDate = DateTime.Now;
                    //    updt.MartketingApprovalStatus = mfrMstDb.PmdApprovalStatus;
                    //    updt.MarketingComments = mfrMstDb.PmdComments;
                    //}
                    //else
                    //{
                    //    return false;
                    //}

                    db.SaveChanges();
                    _adt.InsertAudit("frmMFRHMApproval", "MfrMst", IUMode, mfrMstDb.ProposalNo, Convert.ToInt32(userId));
                    //--------------------temporary Only For Atiquzzaman---------------------------
                    var chk = (from t in db.VW_ProductProposal
                               where t.ProposalNo == mfrMstDb.ProposalNo
                               select t).FirstOrDefault();
                    //NotifyMail(mfrMstDb.ProposalNo, chk.NatureOfProduct, chk.ProductNatureName, chk.GenericStrength,chk.EmployeeName);
                    //----------------------------------------
                    //var preparedBy = userId;
                    //var status = mfrMstDb.MartketingApprovalStatus;
                    //var approvalDate = DateTime.Now;
                    //_adt.InsertActivityStatus("", mfrMstDb.ProposalNo, formName, deptName, approvalDate, approvalDate, status, preparedBy, mfrMstDb.MfrID);

                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }
        private void NotifyMail(string propNo, string productNatureCode, string productNatureName, string genericStrength, string employeeName)
        {
            string subject = "Generated From:  MFR Director / GM Approval";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new proposal is waiting for your approval.Please check into the system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated e-mail. Do not reply."
                          + Environment.NewLine
                          + Environment.NewLine + Environment.NewLine + "Proposal No: " + propNo
                          + Environment.NewLine + Environment.NewLine + "Product Nature: " + productNatureName
                          + Environment.NewLine + Environment.NewLine + "Generic & Strength: " + genericStrength
                          + Environment.NewLine + Environment.NewLine + "Raised by: " + employeeName
                          + Environment.NewLine + Environment.NewLine + "Mail Raised From: TFR Approval";


            if (productNatureCode == "0001" || productNatureCode == "0002" || productNatureCode == "0099")
            {
                //_mailer.SendMail("atiq@squaregroup.com", subject, body);
                //_mailer.SendMail("bimal@squaregroup.com", subject, body);
            }
            //else
            //{
            //    _mailer.SendMail("jayantadg@squaregroup.com", subject, body);
            //}
        }
    }
}