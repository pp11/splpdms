using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;
using System.Web.UI.WebControls;

namespace PDMS.Areas.Transaction.DAO
{
    public class NewProductProposalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public bool InsertOrUpdateNewProductProposal(ProposalMst proposalMst, List<ProposalMarketBdDtl> proposalMarketBdDtl, List<ProposalReferenceDtl> proposalReferenceDtl, string formName, string deptName)
        {

            bool isTrue = false;
            IUMode = "I";
            if (proposalMst.ProposalID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var mxCode = obj.ProposalMsts.Max(s => s.ProposalNo);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        proposalMst.ProposalNo = (mxId + 1).ToString("0000");
                        proposalMst.ProposalDate = DateTime.Today;
                        isTrue = true;
                        MaxCode = proposalMst.ProposalNo;
                        proposalMst.ProposalType = "0001";
                        proposalMst.ProposedBy = HttpContext.Current.Session["empID"].ToString();
                        proposalMst.ProposedDate = DateTime.Today;
                        //proposalMst.Department = "PMD";
                        obj.ProposalMsts.Add(proposalMst);
                        obj.SaveChanges();
                        MaxID = proposalMst.ProposalID.ToString();
                        _adt.InsertAudit("frmNewProductProposal", "ProposalMst", IUMode, proposalMst.ProposalNo, proposalMst.ProposalID);

                        NotifyMail(proposalMst.ProposalNo);

                        DateTime startDate = DateTime.Now;
                        _adt.InsertActivityStatus("", proposalMst.ProposalNo, formName, deptName, startDate, startDate, "Complete", proposalMst.ProposedBy, proposalMst.ProposalID);
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException != null && ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                        return false;
                    }
                }
            }
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.ProposalMsts.Attach(proposalMst);
                        var entry = db.Entry(proposalMst);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ProposalDate).IsModified = false;
                        entry.Property(e => e.ProposedBy).IsModified = false;
                        entry.Property(e => e.ProposalType).IsModified = false;
                        entry.Property(e => e.ProposedDate).IsModified = false;
                        entry.Property(e => e.NatureOfProduct).IsModified = true;
                        entry.Property(e => e.GenericStrength).IsModified = true;
                        entry.Property(e => e.TherapeuticClass).IsModified = true;
                        entry.Property(e => e.Indication).IsModified = true;
                        entry.Property(e => e.DosageForm).IsModified = true;
                        entry.Property(e => e.PackSize).IsModified = true;
                        entry.Property(e => e.RouteOfAdministration).IsModified = true;
                        entry.Property(e => e.ModeOfPackaging).IsModified = true;
                        entry.Property(e => e.TentativePriceRange).IsModified = true;
                        entry.Property(e => e.Reference).IsModified = true;
                        entry.Property(e => e.UnitSalesMonth).IsModified = true;
                        entry.Property(e => e.UnitSalesYear).IsModified = true;
                        entry.Property(e => e.ValueSalesYear).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.CheckedBy).IsModified = false;
                        entry.Property(e => e.CheckedByComments).IsModified = false;
                        entry.Property(e => e.CheckedDate).IsModified = false;
                        entry.Property(e => e.CheckedStatus).IsModified = false;
                        entry.Property(e => e.ApprovedStatus).IsModified = false;
                        entry.Property(e => e.ApprovedBy).IsModified = false;
                        entry.Property(e => e.ApprovedByComments).IsModified = false;
                        entry.Property(e => e.ApprovedDate).IsModified = false;
                        entry.Property(e => e.TargetMarketCode).IsModified = true;
                        db.SaveChanges();

                        isTrue = true;
                        MaxCode = proposalMst.ProposalNo;
                        MaxID = proposalMst.ProposalID.ToString();
                        _adt.InsertAudit("frmNewProductProposal", "ProposalMst", IUMode, proposalMst.ProposalNo, proposalMst.ProposalID);
                        //return isTrue;

                        //DateTime startDate = DateTime.Now;
                        //_adt.InsertActivityStatus("", proposalMst.ProposalNo, formName, deptName, startDate, startDate, "Complete", proposalMst.ProposedBy, proposalMst.ProposalID);
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException != null && ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                    }
                }
            }
            if (isTrue)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in db.ProposalMarketBdDtls
                                 where y.ProposalNo == proposalMst.ProposalNo
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            //x.RemoveAll(y=>y.ProposalNo == proposalMst.ProposalNo);
                            db.ProposalMarketBdDtls.RemoveRange(x);
                            db.SaveChanges();

                            //db.ProposalMarketBdDtls.Remove(x);
                        }

                        if (proposalMarketBdDtl != null)
                        {
                            foreach (var proposalMarketBdDtls in proposalMarketBdDtl)
                            {
                                proposalMarketBdDtls.ProposalNo = MaxCode;
                                //if (proposalMarketBdDtls.ProposalMarBdDtlID == 0)
                                //{
                                db.ProposalMarketBdDtls.Add(proposalMarketBdDtls);
                                //}
                                //else
                                //{
                                //    var entry = db.Entry(proposalMarketBdDtls);
                                //    entry.State = EntityState.Modified;

                                //    entry.Property(e => e.ProductName).IsModified = true;
                                //    entry.Property(e => e.StrengthCode).IsModified = true;
                                //    entry.Property(e => e.PackSizeCode).IsModified = true;
                                //    entry.Property(e => e.CompanyCode).IsModified = true;
                                //    entry.Property(e => e.Price).IsModified = true;
                                //}

                                db.SaveChanges();
                                _adt.InsertAudit("frmNewProductProposal", "ProposalMst", IUMode, proposalMst.ProposalNo,
                                    proposalMst.ProposalID);
                            }
                        }
                    }
                    catch (Exception)
                    {
                        isTrue = false;
                    }
                    try
                    {
                        var x = (from y in db.ProposalReferenceDtls
                                 where y.ProposalNo == proposalMst.ProposalNo
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            //db.ProposalReferenceDtls.Remove(x);
                            //x.RemoveAll(y => y.ProposalNo == proposalMst.ProposalNo);
                            db.ProposalReferenceDtls.RemoveRange(x);
                            db.SaveChanges();
                        }

                        if (proposalReferenceDtl != null)
                        {
                            foreach (var proposalReferenceDtls in proposalReferenceDtl)
                            {
                                proposalReferenceDtls.ProposalNo = MaxCode;
                                //if (proposalReferenceDtls.ProposalRefProdID == 0)
                                //{
                                db.ProposalReferenceDtls.Add(proposalReferenceDtls);
                                // }
                                // else
                                //{
                                //    var entry = db.Entry(proposalReferenceDtls);
                                //    entry.State = EntityState.Modified;

                                //    entry.Property(e => e.ProductName).IsModified = true;
                                //    entry.Property(e => e.StrengthCode).IsModified = true;
                                //    entry.Property(e => e.PackSizeCode).IsModified = true;
                                //    entry.Property(e => e.CompanyCode).IsModified = true;
                                //    entry.Property(e => e.Presentation).IsModified = true;
                                //    entry.Property(e => e.StorageCondition).IsModified = true;
                                //}

                                db.SaveChanges();
                                _adt.InsertAudit("frmNewProductProposal", "ProposalMst", IUMode,
                                    proposalMst.ProposalNo, proposalMst.ProposalID);
                            }
                        }
                    }
                    catch (Exception)
                    {
                        isTrue = false;
                    }
                }

                return isTrue;
            }

            return false;
        }

        internal object GetAllProductProposalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    //var proposalList = db.VW_ProductProposal.Where(x => (x.CheckedBy == null || x.CheckedBy.Length == 0 || x.CheckedStatus == "OnHold")).Select(x => x).DefaultIfEmpty().ToList();
                    var proposalList = db.VW_ProductProposal.Select(x => x).Distinct().OrderByDescending(x => x.ProposalNo).ToList();
                    return proposalList;
                }
                catch (Exception e)
                {
                    return e.InnerException.InnerException.Message;
                }
            }
        }

        public object GetNewProductProposalList(string department)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    //var proposalList = db.VW_ProductProposal.Where(x =>( x.CheckedBy== null || x.CheckedBy.Length == 0) && (x.ApprovedBy == null || x.ApprovedBy.Length == 0)).Select(x => x).DefaultIfEmpty().ToList();
                    var proposalList = db.VW_ProductProposal.Where(x => (x.CheckedBy == null || x.CheckedBy.Length == 0 || x.CheckedStatus == "OnHold") && x.ProposedBy == empId && x.Department==department).OrderByDescending(x => x.ProposalNo).Select(x => x).ToList().Distinct().DefaultIfEmpty();
                    return proposalList;
                }
                catch (Exception e)
                {
                    return e.InnerException.InnerException.Message;
                }
            }
        }

        public object GetExistingProductList(string proposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalMarketBdDtList = (from p in db.ProposalMarketBdDtls
                                              join cmp in db.PharmaCompanyInfoes on p.CompanyCode equals cmp.CompanyCode
                                              join s in db.PackSizeInfoes on p.PackSizeCode equals s.PackSizeCode
                                              join st in db.StrengthInfoes on p.StrengthCode equals st.StrengthCode
                                              where p.ProposalNo == proposalNo
                                              orderby p.ProposalNo descending
                                              select new
                                              {
                                                  ProposalMarBdDtlID = (int?)p.ProposalMarBdDtlID,
                                                  p.ProposalNo,
                                                  p.ProductName,
                                                  p.StrengthCode,
                                                  st.StrengthName,
                                                  p.PackSizeCode,
                                                  s.PackSizeName,
                                                  p.CompanyCode,
                                                  cmp.CompanyName,
                                                  p.Price
                                              }).ToList();
                return proposalMarketBdDtList;
            }
        }

        public object GetReferenceProductList(string proposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalReferenceDtList = (from p in db.ProposalReferenceDtls
                                                   //join cmp in db.PharmaCompanyInfoes on p.CompanyCode equals cmp.CompanyCode
                                               join s in db.PackSizeInfoes on p.PackSizeCode equals s.PackSizeCode
                                               join st in db.StrengthInfoes on p.StrengthCode equals st.StrengthCode
                                               where p.ProposalNo == proposalNo
                                               orderby p.ProposalNo descending
                                               select new
                                               {
                                                   ProposalRefProdID = (int?)p.ProposalRefProdID,
                                                   p.ProposalNo,
                                                   p.ProductName,
                                                   p.StrengthCode,
                                                   st.StrengthName,
                                                   p.PackSizeCode,
                                                   s.PackSizeName,
                                                   //p.CompanyCode,
                                                   p.CompanyName,
                                                   p.Presentation,
                                                   p.StorageCondition
                                               }).ToList();
                return proposalReferenceDtList;
            }
        }

        public bool DeleteExistingProduct(string proposalMarBdDtlId)
        {
            int intProposalMarBdDtlId = Convert.ToInt32(proposalMarBdDtlId);
            using (PDMSEntities obj = new PDMSEntities())
            {
                try
                {
                    IUMode = "D";
                    var x = (from y in obj.ProposalMarketBdDtls
                             where y.ProposalMarBdDtlID == intProposalMarBdDtlId
                             select y).FirstOrDefault();

                    if (x != null)
                    {
                        _adt.InsertAudit("frmNewProductProposal", "ProposalMst", IUMode, x.ProposalNo, x.ProposalMarBdDtlID);
                        obj.ProposalMarketBdDtls.Remove(x);
                        obj.SaveChanges();
                        return true;
                    }

                    return false;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public bool DeleteReferenceProduct(string proposalRefProdId)
        {
            IUMode = "D";
            int intProposalRefProdId = Convert.ToInt32(proposalRefProdId);
            using (PDMSEntities obj = new PDMSEntities())
            {
                try
                {
                    var x = (from y in obj.ProposalReferenceDtls
                             where y.ProposalRefProdID == intProposalRefProdId
                             select y).FirstOrDefault();

                    if (x != null)
                    {
                        _adt.InsertAudit("frmNewProductProposal", "ProposalMst", IUMode, x.ProposalNo, x.ProposalRefProdID);
                        obj.ProposalReferenceDtls.Remove(x);
                        obj.SaveChanges();
                        return true;
                    }

                    return false;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from u in db.VW_DeptWiseProjectActivity
                            join vp in db.VW_ProductProposal on u.ProposalNo equals vp.ProposalNo
                            join pa in db.ProjectApprovalMsts on vp.ProposalNo equals pa.ProposalNo into projectApprGrp
                            from pa in projectApprGrp.DefaultIfEmpty()
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode into compApprGrp
                            from co in compApprGrp.DefaultIfEmpty()
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode into comUnitApprGrp
                            from cu in comUnitApprGrp.DefaultIfEmpty()
                            select new
                            {
                                ProjectNo = pa.ProjectNo == null ? "" : pa.ProjectNo,
                                u.ProposalNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.Department,
                                vp.TherapeuticName,
                                co.CompanyName,
                                cu.CompUnitName
                            }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return list;
            }
        }

        public object DptCompleteActivityForReport(string proposalNo, string dptShortName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                if (dptShortName == null || dptShortName == "")
                {
                    var pList = (from vr in db.VW_RPT_DptCompleteActivity
                                 where vr.ProposalNo == proposalNo
                                 select new
                                 {
                                     vr.ProjectNo,
                                     vr.GenericStrength,
                                     vr.DosageName,
                                     vr.TherapeuticName,
                                     vr.CompanyName,
                                     vr.CompUnitName,
                                     vr.ActivityName,
                                     vr.ActivityStatus,
                                     vr.StartDate,
                                     vr.EndDate,
                                     vr.DepartmentShortName,
                                     vr.Sequence
                                 }).Distinct().ToList().OrderBy(x => x.StartDate);

                    return pList;
                }
                else
                {
                    var pList = (from vr in db.VW_RPT_DptCompleteActivity
                                 where vr.ProposalNo == proposalNo && vr.DepartmentShortName == dptShortName
                                 select new
                                 {
                                     vr.ProjectNo,
                                     vr.GenericStrength,
                                     vr.DosageName,
                                     vr.TherapeuticName,
                                     vr.CompanyName,
                                     vr.CompUnitName,
                                     vr.ActivityName,
                                     vr.ActivityStatus,
                                     vr.StartDate,
                                     vr.EndDate,
                                     vr.DepartmentShortName,
                                     vr.Sequence
                                 }).Distinct().ToList().OrderBy(x => x.Sequence);

                    return pList;
                }
            }
        }

        private void NotifyMail(string propNo)
        {
            string subject = "New Proposal Generated From: Product Proposal";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new proposal has been created. Proposal No: "+ propNo +" .Please check into the system for more details." +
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



            //_mailer.SendMail("zahid.khan@squaregroup.com; arif.h@squaregroup.com; maaz@squaregroup.com; liakat.ali@squaregroup.com; priyanka@squaregroup.com", subject, body);
        }
    }
}