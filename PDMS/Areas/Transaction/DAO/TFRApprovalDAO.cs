using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class TFRApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();
        public object GetNotApprovedTFRList()
        {
            try
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    var allTfr = (from t in db.TfrMsts
                        join vp in db.VW_ProductProposal on t.ProposalNo equals vp.ProposalNo
                        where t.ApprovedStatus == null && t.ApprovedBy == null && t.Status == "Active"
                        orderby t.ProposalNo descending
                        select new
                        {
                            t.TfrMstID,
                            t.ProposalNo,
                            //t.TfrDate,
                            vp.GenericStrength,
                            vp.DosageName,
                            vp.TherapeuticName,
                            vp.Department,
                            //t.Status,
                            //t.CapabilityOfPlant,
                            //t.CommentsOfTSD,
                            //t.PreparedBy,
                            //t.PreparedDate,
                            //t.ApprovedBy,
                            // t.ApprovedStatus,
                            // t.ApprovedDate
                        }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                    return allTfr;
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                throw;
            }          
        }

        public bool InsertOrUpdateTFRApprovalMST(TfrMst tfrApprovalMstDb, string formName, string deptName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    IUMode = "I";
                    tfrApprovalMstDb.ApprovedBy = HttpContext.Current.Session["empID"].ToString();

                    var cols = db.TfrMsts.Where(w => w.TfrMstID == tfrApprovalMstDb.TfrMstID);
                    foreach (var item in cols)
                    {
                        item.ApprovedBy = tfrApprovalMstDb.ApprovedBy;
                        item.ApprovedDate = DateTime.Today;
                        item.ApprovedStatus = tfrApprovalMstDb.ApprovedStatus;
                        item.Remarks = tfrApprovalMstDb.Remarks;
                    }
                    db.SaveChanges();
                    _adt.InsertAudit("frmTFRApproval", "TfrMst", IUMode, tfrApprovalMstDb.ProposalNo, tfrApprovalMstDb.TfrMstID);

                    // Start Activity Status Info
                    var minDate = db.TfrMsts.Where(x => x.ProposalNo == tfrApprovalMstDb.ProposalNo).Min(s => s.ApprovedDate);
                    var maxDate = db.TfrMsts.Where(x => x.ProposalNo == tfrApprovalMstDb.ProposalNo).Max(s => s.ApprovedDate);


                    //--------------------temporary Only For Atiquzzaman---------------------------
                    var chk = (from t in db.VW_ProductProposal
                        where t.ProposalNo == tfrApprovalMstDb.ProposalNo
                               select t).FirstOrDefault();
                    //NotifyMail(tfrApprovalMstDb.ProposalNo, chk.NatureOfProduct,chk.ProductNatureName,chk.GenericStrength, chk.EmployeeName);
                    
                    //----------------------------------------

                    int status = db.TfrMsts.Where(x => x.ProposalNo == tfrApprovalMstDb.ProposalNo).Count();
                    _adt.InsertActivityStatus("", tfrApprovalMstDb.ProposalNo, formName, deptName, minDate, maxDate, tfrApprovalMstDb.ApprovedStatus, tfrApprovalMstDb.ApprovedBy, tfrApprovalMstDb.TfrMstID);
                   
                    //End Activity Status Info
                   
                    return true;
                }
                catch (Exception e)
                {
                    return false;
                }
            }
        }

        public object GetApprovedTFRList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllTFR = (from t in db.TfrMsts
                              join vp in db.VW_ProductProposal on t.ProposalNo equals vp.ProposalNo
                              where t.ApprovedStatus != null && t.ApprovedBy != null && t.Status == "Active"
                              orderby t.ProposalNo descending
                              select new
                              {
                                  t.TfrMstID,
                                  t.ProposalNo,
                                  vp.GenericStrength,
                                  vp.DosageName,
                                  vp.TherapeuticName,
                                  vp.Department,
                                  t.ApprovedBy,
                                  t.ApprovedStatus,
                                  t.ApprovedDate,
                                  t.Remarks
                              }).ToList();
                return AllTFR;
            }
        }
    }
}