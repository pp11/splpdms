using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class NewProposalApprovbySBUHeadDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        /*public object GetProposalInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //var proposalList = db.VW_ProductProposal.Where(x => x.ProposedBy.Length > 0 && (x.CheckedBy == null || x.CheckedBy.Length == 0)).Select(x => x).Distinct().OrderByDescending(x => x.ProposalNo).ToList().DefaultIfEmpty();
                var proposalList = db.Database.SqlQuery<VW_ProductProposal>("SELECT * FROM VW_ProductProposal t WHERE t.CheckedBy IS NOT NULL AND t.CheckedBy IN(SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')").ToList();
                return proposalList;
            }
        }*/

        public object GetProposalInfo(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string employeeCode = HttpContext.Current.Session["EmployeeCode"]?.ToString();

                var proposalList = db.Database.SqlQuery<VW_ProductProposal>(
                    "SELECT * FROM VW_ProductProposal t " +
                    "WHERE t.CheckedBy IS NOT NULL " +
                    "AND t.Department = @department " +
                    "AND t.CheckedBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = @employeeCode)",
                    new SqlParameter("@department", department),
                    new SqlParameter("@employeeCode", employeeCode)
                ).ToList();

                return proposalList;
            }
        }


        /*   public List<VW_ProductProposal> GetProposalApprovbySBUHeadList()
           {
               using (PDMSEntities db = new PDMSEntities())
               {
                   //var proposalList = db.VW_ProductProposal.Where(x => x.ProposedBy.Length > 0 && x.CheckedStatus.Length > 0 && (x.ApprovedStatus == "OnHold" || string.IsNullOrEmpty(x.ApprovedStatus))).Select(x => x).Distinct().OrderByDescending(x => x.ProposalNo).ToList();
                   var proposalList = db.Database.SqlQuery<VW_ProductProposal>("SELECT * FROM VW_ProductProposal t WHERE t.SBUApprvStatus IS NOT NULL AND (t.ApprovedStatus = 'OnHold' OR t.ApprovedStatus = '' OR t.ApprovedStatus IS NULL) AND t.CheckedBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')").ToList();
                   return proposalList;
               }
           }
   */
        public List<VW_ProductProposal> GetProposalApprovbySBUHeadList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = db.Database.SqlQuery<VW_ProductProposal>(
                    "SELECT * FROM VW_ProductProposal t " +
                    "WHERE t.SBUApprvStatus IS NOT NULL " +
                    "AND (t.ApprovedStatus = 'OnHold' OR t.ApprovedStatus = '' OR t.ApprovedStatus IS NULL) " +
                    "AND t.Department = '" + department + "' " +
                    "AND t.CheckedBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')"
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
                    proposalMst.SBUApprvBy = HttpContext.Current.Session["empID"].ToString();
                    var cols = db.ProposalMsts.Where(w => w.ProposalID == proposalMst.ProposalID);
                    foreach (var item in cols)
                    {
                        item.SBUApprvBy = proposalMst.SBUApprvBy;
                        item.SBUApprvDate = DateTime.Today;
                        item.SBUApprvComments = proposalMst.SBUApprvComments;
                        item.SBUApprvStatus = proposalMst.SBUApprvStatus;
                    }

                    db.SaveChanges();
                    _adt.InsertAudit("frmNewProposalApprovebySBUHead", "ProposalMst", IUMode, proposalMst.ProposalNo, proposalMst.ProposalID);

                    var status = proposalMst.CheckedStatus;

                    _adt.InsertActivityStatus("", proposalMst.ProposalNo, formName, deptName, startDate, startDate, status, proposalMst.CheckedBy, proposalMst.ProposalID);

                    NotifyMail(proposalMst.ProposalNo, proposalMst.NatureOfProduct);

                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        private void NotifyMail(string propNo, string prdNt)
        {
            string subject = "Proposal Authorization: Co-Ordinator Approval";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new proposal is waiting for your approval. Proposal No: " + propNo + " .Please check into the system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated e-mail. Do not reply.";

            //TODO: if PMD mail to pmd co-ordinator

            if (prdNt == "0001" || prdNt == "0002" || prdNt == "0099" || prdNt == "0110")
            {
                _mailer.SendMail("muntaseer@squaregroup.com;", subject, body);
            }
            else if (prdNt == "0100" || prdNt == "0102" || prdNt == "0103" || prdNt == "0106" || prdNt == "0107")
            {
                _mailer.SendMail("jayantadg@squaregroup.com", subject, body);
            }

            //TODO: for IMD mail to IMD co-ordinator
            //take mail address from employeeinfo
        }
    }
}