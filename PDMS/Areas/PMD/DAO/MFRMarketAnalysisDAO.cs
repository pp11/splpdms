using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Transactions;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class MFRMarketAnalysisDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetProposalInfo(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposal = (from m in db.MfrMsts
                                   join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                   where m.PreparedBy == null && (m.DataSourcePeriod == null || m.DataSourcePeriod.Length == 0)
                                                              && (m.MarketDataSource == null || m.MarketDataSource.Length == 0)
                                                              && m.MfrStatus == "Active"
                                                              && vp.Department == department
                                                              && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                   orderby m.ProposalNo descending
                                   select new
                                   {
                                       m.ProposalNo,
                                       vp.GenericStrength,
                                       vp.DosageName,
                                       m.MfrStatus,
                                       m.MfrNo,
                                       m.MfrID,
                                       m.PreparedBy
                                   }).ToList();
                return AllProposal;
            }
        }

        public object GetMFRMarketAnalysisList(string department)
        {
            int userID = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMFRMarketAnalysis = (from m in db.MfrMsts
                                            join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                            where (m.PmdApprovalStatus == null || m.PmdApprovalStatus == "OnHold") 
                                            && (m.MartketingApprovalStatus == null || m.MartketingApprovalStatus == "OnHold") 
                                            && m.PreparedBy != null
                                                  && m.DataSourcePeriod != null
                                                  && vp.Department == department
                                                  && m.MarketDataSource != null
                                                  && (from u in db.EmpProposalMappings where u.EmployeeID == userID select u.ProposalNo).Contains(m.ProposalNo)
                                            orderby m.ProposalNo descending
                                            select new
                                            {
                                                m.ProposalNo,
                                                vp.GenericStrength,
                                                vp.DosageName,
                                                m.MfrStatus,
                                                m.MfrNo,
                                                m.MfrID,
                                                m.PreparedBy,
                                                m.DataSourcePeriod,
                                                m.MarketDataSource
                                            }).ToList();
                return AllMFRMarketAnalysis;
            }
        }

        public bool InsertOrUpdateMFRMST(MfrMst mfrMstDb, List<MfrMarketAnalysisDtl> mfrMarketAnalysisDtlDb,
            List<MfrDirectCompititorDtl> mfrDirectCompititorDtlDb,
            List<MfrIndirectCompititorDtl> mfrIndirectCompititorDtlDb,
            List<MfrLeadingBrandPriceDtl> mfrLeadingBrandPriceDtlDb,
            string formName, string deptName)
        {
            bool isTrue = false;
            string userId = Convert.ToInt32(HttpContext.Current.Session["empID"]).ToString();

            IUMode = "U";

                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        mfrMstDb.PreparedBy = userId;
                        mfrMstDb.PreparedDate = DateTime.Today;
                        var cols = db.MfrMsts.Where(w => w.MfrID == mfrMstDb.MfrID);
                        foreach (var item in cols)
                        {
                            item.MarketDataSource = mfrMstDb.MarketDataSource;
                            item.DataSourcePeriod = mfrMstDb.DataSourcePeriod;
                            item.PreparedBy = mfrMstDb.PreparedBy;
                            item.PreparedDate = mfrMstDb.PreparedDate;
                        }

                        db.SaveChanges();

                        MaxID = mfrMstDb.MfrID.ToString();
                        _adt.InsertAudit("frmMFRMarketAnalysis", "MfrMst", IUMode,
                            mfrMstDb.ProposalNo, Convert.ToInt32(userId));

                    var preparedBy = userId;
                    _adt.InsertActivityStatus("", mfrMstDb.ProposalNo, formName, deptName, mfrMstDb.PreparedDate, mfrMstDb.PreparedDate, "Complete", preparedBy, mfrMstDb.MfrID);

                        //isTrue = true;

                        #region table name

                    var x = (from y in db.MfrMarketAnalysisDtls
                             where y.MfrNo == mfrMstDb.MfrNo
                             select y).ToList();
                    if (x.Count > 0)
                    {
                        db.MfrMarketAnalysisDtls.RemoveRange(x);
                        db.SaveChanges();
                    }
                    if (mfrMarketAnalysisDtlDb != null)
                    {
                        foreach (var documents in mfrMarketAnalysisDtlDb)
                        {
                            documents.MfrNo = mfrMstDb.MfrNo;
                            //documents.FormName = "frmTSDProjectWiseVendorInformation";
                            db.MfrMarketAnalysisDtls.Add(documents);
                            db.SaveChanges();
                        }
                        _adt.InsertActivityStatus("", mfrMstDb.ProposalNo, formName, deptName, mfrMstDb.PreparedDate, mfrMstDb.PreparedDate, "Complete", preparedBy, mfrMstDb.MfrID);
                    }

                        #endregion table name

                        //***********DirectCompititor****************

                    var c = (from y in db.MfrDirectCompititorDtls
                             where y.MfrNo == mfrMstDb.MfrNo
                             select y).ToList();
                    if (c.Count > 0)
                    {
                        db.MfrDirectCompititorDtls.RemoveRange(c);
                        db.SaveChanges();
                    }
                    if (mfrDirectCompititorDtlDb != null)
                    {
                        foreach (var documents in mfrDirectCompititorDtlDb)
                        {
                            documents.MfrNo = mfrMstDb.MfrNo;
                            //documents.FormName = "frmTSDProjectWiseVendorInformation";
                            db.MfrDirectCompititorDtls.Add(documents);
                            db.SaveChanges();
                        }
                    }

                        //***********IndirectCompititor****************

                    var a = (from y in db.MfrIndirectCompititorDtls
                             where y.MfrNo == mfrMstDb.MfrNo
                             select y).ToList();
                    if (a.Count > 0)
                    {
                        db.MfrIndirectCompititorDtls.RemoveRange(a);
                        db.SaveChanges();
                    }

                    if (mfrIndirectCompititorDtlDb != null)
                    {
                        foreach (var documents in mfrIndirectCompititorDtlDb)
                        {
                            documents.MfrNo = mfrMstDb.MfrNo;
                            //documents.FormName = "frmTSDProjectWiseVendorInformation";
                            db.MfrIndirectCompititorDtls.Add(documents);
                            db.SaveChanges();
                        }
                    }

                        //***********LeadingBrandPrice****************

                    var b = (from y in db.MfrLeadingBrandPriceDtls
                             where y.MfrNo == mfrMstDb.MfrNo
                             select y).ToList();
                    if (b.Count > 0)
                    {
                        db.MfrLeadingBrandPriceDtls.RemoveRange(b);
                        db.SaveChanges();
                    }
                    if (mfrLeadingBrandPriceDtlDb != null)
                    {
                        foreach (var documents in mfrLeadingBrandPriceDtlDb)
                        {
                            documents.MfrNo = mfrMstDb.MfrNo;
                            //documents.FormName = "frmTSDProjectWiseVendorInformation";
                            db.MfrLeadingBrandPriceDtls.Add(documents);
                            db.SaveChanges();
                        }
                    }
                }
                    catch (Exception ex)
                    {
                        string s = System.Transactions.Transaction.Current.TransactionInformation.Status.ToString();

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

                //tx.Complete();
                isTrue = true;
            //}

            return isTrue;
        }

        public object GetMfrMarketAnalysisDt(string mfrNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMfrMarketAnalysis = (from m in db.MfrMarketAnalysisDtls
                                            join t in db.TherapeuticInfoes on m.TherapeuticCode equals t.TherapeuticCode
                                            where m.MfrNo == mfrNo

                                            select new
                                            {
                                                t.TherapeuticCode,
                                                t.TherapeuticName,
                                                m.MarketSizeInTk,
                                                m.Growth,
                                                m.Evolution
                                            }).ToList();
                return AllMfrMarketAnalysis;
            }
        }

        public object GetMfrDirectCompititorDtl(string mfrNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMfrDirectCompititor = (from m in db.MfrDirectCompititorDtls
                                              join t in db.TherapeuticInfoes on m.TherapeuticCode equals t.TherapeuticCode
                                              join pc in db.PharmaCompanyInfoes on m.CompanyCode equals pc.CompanyCode
                                              where m.MfrNo == mfrNo
                                              select new
                                              {
                                                  t.TherapeuticCode,
                                                  t.TherapeuticName,
                                                  m.Brand,
                                                  m.CompanyCode,
                                                  pc.CompanyName,
                                                  m.MatValueInCr,
                                                  m.MatShare,
                                                  m.Growth
                                              }).ToList();
                return AllMfrDirectCompititor;
            }
        }

        public object GetMfrIndirectCompititorDtl(string mfrNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMfrIndirectCompititor = (from m in db.MfrIndirectCompititorDtls
                                                join t in db.TherapeuticInfoes on m.TherapeuticCode equals t.TherapeuticCode
                                                join pc in db.PharmaCompanyInfoes on m.CompanyCode equals pc.CompanyCode
                                                where m.MfrNo == mfrNo
                                                select new
                                                {
                                                    t.TherapeuticCode,
                                                    t.TherapeuticName,
                                                    m.Brand,
                                                    m.CompanyCode,
                                                    pc.CompanyName,
                                                    m.MatValueInCr,
                                                    m.MatShare,
                                                    m.Growth
                                                }).ToList();
                return AllMfrIndirectCompititor;
            }
        }

        public object GetMfrLeadingBrandPriceDtl(string mfrNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMfrLeadingBrandPrice = (from m in db.MfrLeadingBrandPriceDtls
                                               join t in db.TherapeuticInfoes on m.TherapeuticCode equals t.TherapeuticCode
                                               join p in db.PackSizeInfoes on m.PackSizeCode equals p.PackSizeCode
                                               where m.MfrNo == mfrNo
                                               select new
                                               {
                                                   t.TherapeuticCode,
                                                   t.TherapeuticName,
                                                   m.Brand,
                                                   m.PackSizeCode,
                                                   p.PackSizeName,
                                                   m.PricePerPack,
                                                   m.PricePerUnit
                                               }).ToList();
                return AllMfrLeadingBrandPrice;
            }
        }

        private void NotifyMail(string propNo)
        {
            string subject = "Waiting for Proposal Approval From: MFR Market Analysis";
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