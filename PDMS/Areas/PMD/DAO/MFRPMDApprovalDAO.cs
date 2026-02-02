using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class MFRPMDApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProposalListForMFR(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);
                string empCode = HttpContext.Current.Session["EmployeeCode"].ToString();

                var LMItems = (from em in db.EmployeeInfoes.AsEnumerable()
                               where em.LM_Code == empCode
                               select new
                               {
                                   em.EmployeeID,
                               });

                var result = string.Join(";", LMItems);

                var AllProposal = (from m in db.MfrMsts
                                   join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                   join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                   where m.MfrStatus == "Active" && m.PmdApprovalStatus == null
                                   && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                   && vp.Department == department
                                   && result.Contains(m.PreparedBy)
                                   orderby m.ProposalNo descending
                                   select new
                                   {
                                       m.ProposalNo,
                                       vp.GenericStrength,
                                       vp.DosageName,
                                       m.MfrStatus,
                                       m.MfrNo,
                                       m.MfrID,
                                       PreparedBy = e.EmployeeName,
                                       m.PreparedDate,
                                       m.Remarks,
                                       m.PmdApprovalStatus,
                                       m.PmdComments,
                                       m.PmdApprovedBy,
                                       m.PmdApprovedDate
                                   }).ToList();
                return AllProposal;
            }
        }

        public object GetMFRApprovalList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string userID = HttpContext.Current.Session["empID"].ToString();
                int uID = Convert.ToInt32(userID);

                var AllProposal = (from m in db.MfrMsts
                                   join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                   join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                   where m.MfrStatus == "Active" && m.PmdApprovalStatus != null && m.SBHApprovalStatus == null
                                   && (from u in db.EmpProposalMappings where u.EmployeeID == uID select u.ProposalNo).Contains(m.ProposalNo)
                                    && m.PmdApprovedBy == userID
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
                                       PreparedBy = e.EmployeeName,
                                       m.PreparedDate,
                                       m.Remarks,
                                       m.PmdApprovalStatus,
                                       m.PmdComments,
                                       m.PmdApprovedBy,
                                       m.PmdApprovedDate
                                   }).ToList();

                return AllProposal;
            }
        }

        public bool InsertOrUpdateMFRMST(MfrMst mfrMstDb, string formName, string deptName)
        {
            string userId = (HttpContext.Current.Session["empID"]).ToString();
            string department = (HttpContext.Current.Session["Department"]).ToString();
            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var updt = (from t in db.MfrMsts
                                where t.MfrID == mfrMstDb.MfrID
                                select t).FirstOrDefault();

                    updt.PmdApprovedBy = userId;
                    updt.PmdApprovedDate = DateTime.Now;
                    updt.PmdApprovalStatus = mfrMstDb.PmdApprovalStatus;
                    updt.PmdComments = mfrMstDb.PmdComments;

                    db.SaveChanges();
                    _adt.InsertAudit("fmrMFRPMDApproval", "MfrMst", IUMode, mfrMstDb.ProposalNo,
                        Convert.ToInt32(userId));

                    var preparedBy = userId;
                    var status = mfrMstDb.PmdApprovalStatus;
                    var approvalDate = DateTime.Now;
                    _adt.InsertActivityStatus("", mfrMstDb.ProposalNo, formName, deptName, approvalDate, approvalDate,
                        status, preparedBy, mfrMstDb.MfrID);
                    //--------------------temporary Only For Atiquzzaman---------------------------
                    //var chk = (from t in db.VW_ProductProposal
                    //           where t.ProposalNo == mfrMstDb.ProposalNo
                    //           select t).FirstOrDefault();
                    //NotifyMail(mfrMstDb.ProposalNo, chk.NatureOfProduct, chk.ProductNatureName, chk.GenericStrength,chk.EmployeeName);
                    //----------------------------------------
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
