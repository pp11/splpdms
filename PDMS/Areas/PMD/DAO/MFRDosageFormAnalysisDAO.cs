using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class MFRDosageFormAnalysisDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private FileChecker fileChecker = new FileChecker();

        public object GetAllProposalFromMFR(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposalFromMFR = (from m in db.TfrMsts
                                          join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                          where !(from ms in db.MfrMsts select ms.ProposalNo).Contains(m.ProposalNo)
                                          && m.ApprovedStatus == "Approved"
                                          && vp.Department == department
                                           && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                          orderby m.ProposalNo descending
                                          select new
                                          {
                                              m.ProposalNo,
                                              vp.GenericStrength,
                                              //vp.TherapeuticName,
                                              vp.DosageName,
                                          }).ToList();
                return AllProposalFromMFR;
            }
        }

        public object GetMFRDosageFormAnalysisList(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposalFromMFR = (from m in db.MfrMsts
                                          join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                          where (m.PmdApprovalStatus == null || m.PmdApprovalStatus != "Approved") && (m.MartketingApprovalStatus == null || m.MartketingApprovalStatus != "Approved")
                                          && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                          && vp.Department == department
                                          orderby m.ProposalNo descending
                                          select new
                                          {
                                              m.MfrID,
                                              m.MfrNo,
                                              m.ProposalNo,
                                              vp.GenericStrength,
                                              vp.DosageName,
                                              m.MfrStatus,
                                              m.ImpactOnExistingProduct,
                                              m.ClinicalAdvantage,
                                              m.PreparedByComments,
                                              m.Remarks,
                                              m.SplAvailableDosage,
                                              m.RecommandedDosage
                                          }).ToList();
                return AllProposalFromMFR;
            }
        }

        public bool InsertOrUpdateMFRMST(MfrMst mfrMstDb, List<MfrAvailableDoseDtl> mfrAvailableDoseDtlDb,
            List<MfrDoseStrategyDtl> mfrDoseStrategyDtlDb, List<DocUpInfo> docUpInfo, string TrackNo, string formName, string deptName)
        {
            //return false;
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mfrMstDb.MfrID == 0)
                    {
                        var mxCode = db.MfrMsts.Max(s => s.MfrNo);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        mfrMstDb.MfrNo = (mxId + 1).ToString("0000");
                        mfrMstDb.MfrDate = DateTime.Today;
                        db.MfrMsts.Add(mfrMstDb);
                        db.SaveChanges();
                        //"c"
                        var preparedBy = userId.ToString();
                        _adt.InsertActivityStatus("", mfrMstDb.ProposalNo, formName, deptName, mfrMstDb.MfrDate, mfrMstDb.MfrDate, "Complete", preparedBy, mfrMstDb.MfrID);
                    }
                    else
                    {
                        IUMode = "U";
                        var cols = db.MfrMsts.Where(w => w.MfrID == mfrMstDb.MfrID);
                        foreach (var item in cols)
                        {
                            item.MfrStatus = mfrMstDb.MfrStatus;
                            item.SplAvailableDosage = mfrMstDb.SplAvailableDosage;
                            item.RecommandedDosage = mfrMstDb.RecommandedDosage;
                            item.ImpactOnExistingProduct = mfrMstDb.ImpactOnExistingProduct;
                            item.ClinicalAdvantage = mfrMstDb.ClinicalAdvantage;
                            item.PreparedByComments = mfrMstDb.PreparedByComments;
                            item.Remarks = mfrMstDb.Remarks;
                        }

                        db.SaveChanges();
                    }

                    //MaxCode = tSDProjectWiseVendorInfo.ProposalNo;
                    MaxID = mfrMstDb.MfrID.ToString();
                    MaxCode = mfrMstDb.MfrNo;
                    _adt.InsertAudit("frmMFRDosageFormAnalysis", "MfrMst", IUMode, mfrMstDb.ProposalNo, mfrMstDb.MfrID);

                    isTrue = true;
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        isTrue = true;
                    }
                    else
                    {
                        isTrue = false;
                    }
                }
            }

            if (isTrue)
            {
                try
                {
                    using (PDMSEntities obj = new PDMSEntities())
                    {
                        var x = (from y in obj.MfrAvailableDoseDtls
                                 where y.MfrNo == mfrMstDb.MfrNo
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            obj.MfrAvailableDoseDtls.RemoveRange(x);
                            obj.SaveChanges();
                        }
                        if (mfrAvailableDoseDtlDb != null)
                        {
                            foreach (var documents in mfrAvailableDoseDtlDb)
                            {
                                documents.MfrNo = mfrMstDb.MfrNo;
                                //documents.FormName = "frmTSDProjectWiseVendorInformation";
                                obj.MfrAvailableDoseDtls.Add(documents);
                                obj.SaveChanges();
                            }
                        }

                        var a = (from y in obj.MfrDoseStrategyDtls
                                 where y.MfrNo == mfrMstDb.MfrNo
                                 select y).ToList();
                        if (a.Count > 0)
                        {
                            obj.MfrDoseStrategyDtls.RemoveRange(a);
                            obj.SaveChanges();
                        }
                        if (mfrDoseStrategyDtlDb != null)
                        {
                            foreach (var documents in mfrDoseStrategyDtlDb)
                            {
                                documents.MfrNo = mfrMstDb.MfrNo;
                                //documents.FormName = "frmTSDProjectWiseVendorInformation";
                                obj.MfrDoseStrategyDtls.Add(documents);
                                obj.SaveChanges();
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    isTrue = false;
                }
            }

            return isTrue;
        }

        public object GetMfrAvailableDose(string mfrNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMfrAvailableDose = (from m in db.MfrAvailableDoseDtls
                                           join d in db.DosageFormInfoes on m.DosageCode equals d.DosageCode
                                           where m.MfrNo == mfrNo
                                           select new
                                           {
                                               d.DosageCode,
                                               d.DosageName,
                                               m.StrengthInDomestic,
                                               m.StrengthInWorld
                                           }).ToList();
                return AllMfrAvailableDose;
            }
        }

        public object GetMfrDoseStrategy(string mfrNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMfrDoseStrategy = (from m in db.MfrDoseStrategyDtls
                                          join t in db.TherapeuticInfoes on m.TherapeuticCode equals t.TherapeuticCode
                                          where m.MfrNo == mfrNo
                                          select new
                                          {
                                              m.TherapeuticCode,
                                              t.TherapeuticName,
                                              m.DosageForm,
                                              m.Strength,
                                              m.Comments
                                          }).ToList();
                return AllMfrDoseStrategy;
            }
        }
    }
}