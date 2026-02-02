using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class MRFMRKTApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProposalListForMFR(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {

                var AllProposal = (from m in db.MfrMsts
                                   join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                   join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                   //where m.MfrStatus == "Active" && m.PmdApprovalStatus == "Approved" && m.MartketingApprovalStatus == null
                                   where m.MfrStatus == "Active" && m.SBHApprovalStatus == "Approved" && m.MartketingApprovalStatus == null
                                  && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                  && vp.Department == department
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

        public object GetMFRApprovalList(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposal = (from m in db.MfrMsts
                    join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                    join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                   where m.MfrStatus == "Active" && m.SBHApprovalStatus == "Approved" && m.MartketingApprovalStatus != null
                          && m.HoMApprovalStatus == null
                          && vp.Department == department
                          && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                   //!(from p in db.ProjectApprovalMsts select p.ProposalNo).Contains(m.ProposalNo)
                                   orderby m.ProposalNo descending
                    select new
                    {
                        m.ProposalNo,
                        vp.GenericStrength,
                        vp.DosageName,
                        m.MfrStatus,
                        m.MfrNo,
                        m.MfrID,
                        //m.PreparedBy,
                        //PreparedBy = vp.Username,
                        PreparedBy = e.EmployeeName,
                        m.PreparedDate,
                        m.Remarks,
                        m.MartketingApprovalStatus,
                        m.MarketingComments,
                        m.MarketingApprovedBy,
                        m.MarketingApprovedDate
                    }).ToList();
                return AllProposal;

            }
        }

        public bool InsertOrUpdateMFRMST(MfrMst mfrMstDb, string formName, string deptName)
        {
            bool isTrue = false;
            string userId = (HttpContext.Current.Session["empID"]).ToString();

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var updt = (from t in db.MfrMsts
                                where t.MfrID == mfrMstDb.MfrID
                                select t).FirstOrDefault();

                    updt.MarketingApprovedBy = userId;
                    updt.MarketingApprovedDate = DateTime.Now;
                    updt.MartketingApprovalStatus = mfrMstDb.MartketingApprovalStatus;
                    updt.MarketingComments = mfrMstDb.MarketingComments;
                    
                    db.SaveChanges();
                    _adt.InsertAudit("MFRMRKTApproval", "MfrMst", IUMode, mfrMstDb.ProposalNo, Convert.ToInt32(userId));

                    var preparedBy = userId;
                    var status = mfrMstDb.MartketingApprovalStatus;
                    var approvalDate = DateTime.Now;
                    _adt.InsertActivityStatus("", mfrMstDb.ProposalNo, formName, deptName, approvalDate, approvalDate, status, preparedBy, mfrMstDb.MfrID);
                   
                    isTrue = true;
                }
                catch (Exception)
                {
                    isTrue = false;
                }
            }

            return isTrue;
        }
        private void NotifyMail(string propNo, string productNatureCode, string productNatureName, string genericStrength, string employeeName)
        {
            string subject = "Generated From:  MFR Marketing Approval";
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