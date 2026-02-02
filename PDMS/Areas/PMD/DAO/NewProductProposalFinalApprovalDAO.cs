using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class NewProductProposalFinalApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetNewProductProposalFinalApprovalList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProjectApprovalList = (from pm in db.ProjectApprovalMsts
                                                  //join pd in db.ProjectApprovalDtls on pm.ProposalApprovalMstID equals pd.ProposalApprovalMstID
                                              join vp in db.VW_ProductProposal on pm.ProposalNo equals vp.ProposalNo
                                                  join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                              //join cm in db.CompanyInfoes on pm.CompanyCode equals cm.CompanyCode
                                              //join cu in db.CompUnitInfoes on pm.CompUnitCode equals cu.CompUnitCode
                                              where pm.ApprovalStatus == null
                                              && vp.Department == department
                                              orderby pm.ProposalNo descending
                                              select new
                                              {
                                                  pm.ProposalApprovalMstID,
                                                  pm.ProposalNo,
                                                  pm.ProjectNo,
                                                  //pm.CompanyCode,
                                                  //cm.CompanyName,
                                                  //pm.CompUnitCode,
                                                  //cu.CompUnitName,
                                                  // pd.ApprovalStatus,
                                                  //pd.RecommedDate,
                                                  // pd.Comments,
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

        public object GetNewProductProposalRecommendList(string proposalApprovalMstId)
        {
            int intProposalApprovalMstID = Convert.ToInt32(proposalApprovalMstId);
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProjectRecommendList = (from pd in db.ProjectApprovalDtls
                                                   //join vp in db.VW_ProductProposal on pm.ProposalNo equals vp.ProposalNo
                                               join d in db.DepartmentInfoes on pd.DepartmentCode equals d.DepartmentCode
                                               join vu in db.VW_EmpInfo on pd.EmployeeID equals vu.EmployeeID
                                               //join cm in db.CompanyInfoes on pm.CompanyCode equals cm.CompanyCode
                                               //join cu in db.CompUnitInfoes on pm.CompUnitCode equals cu.CompUnitCode
                                               //where pm.ApprovalStatus == null && pd.ProposalApprovalMstID == intProposalApprovalMstID
                                               where pd.ProposalApprovalMstID == intProposalApprovalMstID
                                               //orderby pd.ProposalNo descending

                                               select new
                                               {
                                                   //pd.ProposalApprovalMstID,
                                                   //pm.ProposalNo,
                                                   //pm.ProjectNo,
                                                   //pm.CompanyCode,
                                                   //cm.CompanyName,
                                                   //pm.CompUnitCode,
                                                   //cu.CompUnitName,
                                                   // pd.ApprovalStatus,
                                                   pd.RecommedDate,
                                                   pd.Comments,
                                                   Username = vu.EmployeeName,
                                                   //vp.GenericStrength,
                                                   //vp.DosageName,
                                                   //vp.TherapeuticName,
                                                   //vp.ProposedBy,
                                                   //vp.ProposalDate,
                                                   //vp.Indication,
                                                   //vp.Username,
                                                   d.DepartmentName
                                               }).Distinct().ToList();
                return AllProjectRecommendList;
            }
        }

        public bool InsertOrUpdateProductProposalFinalApproval(ProjectApprovalMst projectApprovalMst, string formName, string deptName, string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
             {
                try
                {
                    IUMode = "I";
                    //projectApprovalMst.ApprovedBy = HttpContext.Current.Session["empID"].ToString();
                    var cols = db.ProjectApprovalMsts.Where(w => w.ProposalApprovalMstID == projectApprovalMst.ProposalApprovalMstID);
                    foreach (var item in cols)
                    {
                        //item.ApprovedBy = projectApprovalMst.ApprovedBy;
                        item.ApprovalDate = DateTime.Today;
                        item.Remarks = projectApprovalMst.Remarks;
                        item.ApprovalStatus = projectApprovalMst.ApprovalStatus;
                    }

                    db.SaveChanges();
                    _adt.InsertAudit("frmNewProposalApprovbyCoordinator", "ProposalMst", "A", projectApprovalMst.ProposalNo, projectApprovalMst.ProposalApprovalMstID);
                    int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
                    var approvedBy = userId.ToString();
                    DateTime approvalDate = DateTime.Now;
                    _adt.InsertActivityStatus(projectNo, "", formName, deptName, approvalDate, approvalDate, projectApprovalMst.ApprovalStatus, approvedBy, projectApprovalMst.ProposalApprovalMstID);

                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public object GetExistingProductProposalFinalApprovalList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProjectApprovalList = (from pm in db.ProjectApprovalMsts
                                                  //join pd in db.ProjectApprovalDtls on pm.ProposalApprovalMstID equals pd.ProposalApprovalMstID
                                              join vp in db.VW_ProductProposal on pm.ProposalNo equals vp.ProposalNo
                                                  join e in db.EmployeeInfoes on vp.Username equals e.EmployeeCode
                                              //join cm in db.CompanyInfoes on pm.CompanyCode equals cm.CompanyCode
                                              //join cu in db.CompUnitInfoes on pm.CompUnitCode equals cu.CompUnitCode
                                              where pm.ApprovalStatus != null
                                                    && vp.Department == department
                                                    && !(from pb in db.ProductBriefs select pb.ProjectNo).Contains(pm.ProjectNo)
                                              orderby pm.ProposalNo descending
                                              select new
                                              {
                                                  pm.ProposalApprovalMstID,
                                                  pm.ProposalNo,
                                                  pm.ProjectNo,
                                                  pm.ApprovalStatus,
                                                  pm.ApprovalDate,
                                                  pm.Remarks,
                                                  //pm.CompanyCode,
                                                  //cm.CompanyName,
                                                  //pm.CompUnitCode,
                                                  //cu.CompUnitName,
                                                  // pd.ApprovalStatus,
                                                  //pd.RecommedDate,
                                                  // pd.Comments,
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
    }
}