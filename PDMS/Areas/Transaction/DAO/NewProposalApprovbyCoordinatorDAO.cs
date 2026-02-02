using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class NewProposalApprovbyCoordinatorDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        /* public object GetProposalList()
         {
             using (PDMSEntities db = new PDMSEntities())
             {
                 var proposalList = db.Database.SqlQuery<VW_ProductProposal>("SELECT * FROM VW_ProductProposal t WHERE t.ProposedBy IS NOT NULL AND t.SBUApprvStatus = 'Approved' AND (t.ApprovedBy is null or t.ApprovedBy = '') AND t.SBUApprvBy IN(SELECT e.EmployeeID FROM EmployeeInfo AS e WHERE e.LM_Code = '" + HttpContext.Current.Session["EmployeeCode"].ToString() + "')").ToList();
                 return proposalList;
             }
         }*/

        public object GetProposalList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string employeeCode = HttpContext.Current.Session["EmployeeCode"].ToString();

                var proposalList = db.Database.SqlQuery<VW_ProductProposal>(
                    "SELECT * FROM VW_ProductProposal t " +
                    "WHERE t.ProposedBy IS NOT NULL " +
                    "AND t.SBUApprvStatus = 'Approved' " +
                    "AND (t.ApprovedBy IS NULL OR t.ApprovedBy = '') " +
                    "AND t.Department = @department " +
                    "AND t.SBUApprvBy IN (SELECT e.EmployeeID FROM EmployeeInfo AS e " +
                    "WHERE e.LM_Code = @employeeCode)",
                    new SqlParameter("@department", department),
                    new SqlParameter("@employeeCode", employeeCode)
                ).ToList();

                return proposalList;
            }
        }


        public List<VW_ProductProposal> GetProposalApprovbyCoordinatorList(string department)
        {
            string userId = Convert.ToInt32(HttpContext.Current.Session["empID"]).ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = db.VW_ProductProposal.Where(x => x.ApprovedBy != "NotApproved"
                && (x.ApprovedBy == userId)
                && (x.Department == department)
                && !db.ProposalUnitSelectionMsts.Any(y => y.ProposalNo == x.ProposalNo)).Select(x => x).Distinct().OrderByDescending(x => x.ProposalNo).ToList();
                return proposalList;
            }
        }

        public bool ApproveNewProductProposal(ProposalMst proposalMst, string formName, string deptName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    IUMode = "I";
                    proposalMst.ApprovedBy = HttpContext.Current.Session["empID"].ToString();
                    var cols = db.ProposalMsts.Where(w => w.ProposalID == proposalMst.ProposalID);

                    foreach (var item in cols)
                    {
                        item.ApprovedBy = proposalMst.ApprovedBy;
                        item.ApprovedDate = DateTime.Today;
                        item.ApprovedByComments = proposalMst.ApprovedByComments;
                        item.ApprovedStatus = proposalMst.ApprovedStatus;
                    }

                    db.SaveChanges();
                    _adt.InsertAudit("frmNewProposalApprovbyCoordinator", "ProposalMst", IUMode, proposalMst.ProposalNo, proposalMst.ProposalID);
                    DateTime? startDate = DateTime.Today;
                    var status = proposalMst.ApprovedStatus;

                    _adt.InsertActivityStatus("", proposalMst.ProposalNo, formName, deptName, startDate, startDate, status, proposalMst.ApprovedBy, proposalMst.ProposalID);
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