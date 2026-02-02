using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class NewProposalApprovbySupervisorDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        /* public object GetProposalInfo()
         {
             using (PDMSEntities db = new PDMSEntities())
             {
                 //var proposalList = db.VW_ProductProposal.Where(x => x.ProposedBy.Length > 0 && (x.CheckedBy == null || x.CheckedBy.Length == 0)).Select(x => x).Distinct().OrderByDescending(x => x.ProposalNo).ToList().DefaultIfEmpty();
                 var proposalList = db.Database.SqlQuery<VW_ProductProposal>("SELECT * FROM VW_ProductProposal t WHERE t.ProposedBy IS NOT NULL AND (t.CheckedBy is NULL OR t.CheckedBy = '') AND t.ProposedBy IN(SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')").ToList();
                 return proposalList;
             }
         }*/

        public object GetProposalInfo(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string employeeCode = HttpContext.Current.Session["EmployeeCode"].ToString();

                var proposalList = db.Database.SqlQuery<VW_ProductProposal>(
                    "SELECT * FROM VW_ProductProposal t " +
                    "WHERE t.ProposedBy IS NOT NULL " +
                    "AND (t.CheckedBy is NULL OR t.CheckedBy = '') " +
                    "AND t.Department = @department " +
                    "AND t.ProposedBy IN(SELECT e.EmployeeID FROM EmployeeInfo AS e " +
                    "WHERE e.LM_Code = @employeeCode)",
                    new SqlParameter("@department", department),
                    new SqlParameter("@employeeCode", employeeCode)
                ).ToList();

                return proposalList;
            }
        }

        /* public List<VW_ProductProposal> GetProposalApprovbySupervisorList(string department)
         {
             using (PDMSEntities db = new PDMSEntities())
             {
                 //var proposalList = db.VW_ProductProposal.Where(x => x.ProposedBy.Length > 0 && x.CheckedStatus.Length > 0 && (x.ApprovedStatus == "OnHold" || string.IsNullOrEmpty(x.ApprovedStatus))).Select(x => x).Distinct().OrderByDescending(x => x.ProposalNo).ToList();
                 //Before SBU Head Concept
                 //var proposalList = db.Database.SqlQuery<VW_ProductProposal>("SELECT * FROM VW_ProductProposal t WHERE t.CheckedStatus IS NOT NULL AND (t.ApprovedStatus = 'OnHold' OR t.ApprovedStatus = '' OR t.ApprovedStatus IS NULL) AND t.ProposedBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')").ToList();

                 var proposalList = db.Database.SqlQuery<VW_ProductProposal>("SELECT * FROM VW_ProductProposal t WHERE t.CheckedStatus IS NOT NULL AND (t.SBUApprvStatus = 'OnHold' OR t.SBUApprvStatus = '' OR t.SBUApprvStatus IS NULL) AND t.ProposedBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')").ToList();
                 return proposalList;
             }
         }
 */

        public List<VW_ProductProposal> GetProposalApprovbySupervisorList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = db.Database.SqlQuery<VW_ProductProposal>(
                    "SELECT * FROM VW_ProductProposal t WHERE t.CheckedStatus IS NOT NULL AND " +
                    "(t.SBUApprvStatus = 'OnHold' OR t.SBUApprvStatus = '' OR t.SBUApprvStatus IS NULL) " +
                    "AND t.Department = '" + department + "' " +
                    "AND t.ProposedBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')"
                ).ToList();

                return proposalList;
            }
        }


        public bool CheckNewProductProposal(ProposalMst proposalMst, string formName, string deptName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                DateTime? startDate = DateTime.Today;
                try
                {
                    IUMode = "I";
                    proposalMst.CheckedBy = HttpContext.Current.Session["empID"].ToString();
                    var cols = db.ProposalMsts.Where(w => w.ProposalID == proposalMst.ProposalID);
                    foreach (var item in cols)
                    {
                        item.CheckedBy = proposalMst.CheckedBy;
                        item.CheckedDate = DateTime.Today;
                        item.CheckedByComments = proposalMst.CheckedByComments;
                        item.CheckedStatus = proposalMst.CheckedStatus;
                    }

                    db.SaveChanges();
                    _adt.InsertAudit("frmNewProposalApprovbySupervisor", "ProposalMst", IUMode, proposalMst.ProposalNo, proposalMst.ProposalID);

                    var status = proposalMst.CheckedStatus;

                    _adt.InsertActivityStatus("", proposalMst.ProposalNo, formName, deptName, startDate, startDate, status, proposalMst.CheckedBy, proposalMst.ProposalID);

                    NotifyMail(proposalMst.ProposalNo);

                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }


        private void NotifyMail(string propNo)
        {
            string subject = "New Proposal Generated From: Product Proposal";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new proposal has been created. Proposal No: " + propNo + " .Please check into the system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated e-mail. Do not reply.";

            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var emp = (from t in db.EmployeeInfoes
                           where (from x in db.EmployeeInfoes
                                  where x.EmployeeID == empId
                                  select x.LM_Code).Contains(t.EmployeeCode)
                           select t).FirstOrDefault();


                if (emp != null)
                {
                    string email = emp.Email;
                    _mailer.SendMail(email, subject, body);
                }
            }
        }

    }
}