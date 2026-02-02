using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Data.Entity.Validation;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class TFRDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly CommonMailer _mailer = new CommonMailer();

        public object GetAllProposalFromMFR()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

                var allProposalFromMfr = (from m in db.ManufacturerFeasibilityReports
                                          join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                          where !(from t in db.TfrMsts select t.ProposalNo).Contains(m.ProposalNo)
                                          && (from pu in db.VW_ProposalUnitCheck where pu.TotalProposalUnit == pu.TotalMfrUnit select pu.ProposalNo).Contains(m.ProposalNo)
                                          && (from tt in db.EmpProposalMappings where tt.EmployeeID == empId select tt.ProposalNo).Contains(m.ProposalNo)   // Added this line for employee mapping
                                          select new
                                          {
                                              m.ProposalNo,
                                              vp.GenericStrength,
                                              vp.DosageName,
                                              vp.Department
                                          }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                return allProposalFromMfr;
            }
        }

        public object GetTFRList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

                var allTfr = (from t in db.TfrMsts
                              join vp in db.VW_ProductProposal on t.ProposalNo equals vp.ProposalNo
                              where t.ApprovedStatus == null || t.ApprovedStatus != "Approved"
                              && (from tt in db.EmpProposalMappings where tt.EmployeeID == empId select tt.ProposalNo).Contains(t.ProposalNo)   // Added this line for employee mapping
                              orderby vp.ProposalNo descending
                              select new
                              {
                                  t.TfrMstID,
                                  t.ProposalNo,
                                  t.TfrDate,
                                  vp.GenericStrength,
                                  vp.DosageName,
                                  vp.Department,
                                  t.Status,
                                  t.CapabilityOfPlant,
                                  t.CommentsOfTSD,
                                  t.PreparedBy,
                                  t.PreparedDate,
                                  t.ApprovedBy,
                                  t.ApprovedStatus,
                                  t.ApprovedDate
                              }).ToList();
                return allTfr;
            }
        }

        public bool InsertOrUpdateTFRMST(TfrMst tfrMstDb, List<TfrDtl> tfrDtlDb, string formName, string deptName)
        {
            //return false;
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";

            if (tfrMstDb.TfrMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        tfrMstDb.TfrDate = DateTime.Today;
                        tfrMstDb.PreparedDate = DateTime.Today;
                        tfrMstDb.PreparedBy = userId.ToString();
                        obj.TfrMsts.Add(tfrMstDb);
                        obj.SaveChanges();
                        MaxID = tfrMstDb.TfrMstID.ToString();

                        _adt.InsertAudit("frmTFR", "TfrMst", IUMode, tfrMstDb.ProposalNo, userId);

                        // Start Activity Status Info
                        var minDate = obj.TfrMsts.Where(x => x.ProposalNo == tfrMstDb.ProposalNo).Min(s => s.TfrDate);
                        var maxDate = obj.TfrMsts.Where(x => x.ProposalNo == tfrMstDb.ProposalNo).Max(s => s.TfrDate);
                        //int status = obj.TfrMsts.Where(x => x.ProposalNo == tfrMstDb.ProposalNo).Count();
                        _adt.InsertActivityStatus("", tfrMstDb.ProposalNo, formName, deptName, minDate, maxDate, "Complete", userId.ToString(), tfrMstDb.TfrMstID);
                        //End Activity Status Info

                        //NotifyMail();

                        isTrue = true;
                    }
                    catch (DbEntityValidationException ex)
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
            }
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.TfrMsts.Attach(tfrMstDb);
                        var entry = db.Entry(tfrMstDb);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.CapabilityOfPlant).IsModified = true;
                        entry.Property(e => e.CommentsOfTSD).IsModified = true;
                        entry.Property(e => e.PreparedBy).IsModified = false;
                        entry.Property(e => e.PreparedDate).IsModified = false;
                        entry.Property(e => e.TfrDate).IsModified = false;
                        db.SaveChanges();
                        MaxID = tfrMstDb.TfrMstID.ToString();
                        _adt.InsertAudit("frmTFR", "TfrMst", IUMode, tfrMstDb.ProposalNo, userId);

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
            }

            if (isTrue)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in obj.TfrDtls
                                 where y.TfrMstID == tfrMstDb.TfrMstID
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            obj.TfrDtls.RemoveRange(x);
                            obj.SaveChanges();
                        }
                        if (tfrDtlDb != null)
                        {
                            foreach (var documents in tfrDtlDb)
                            {
                                documents.TfrMstID = tfrMstDb.TfrMstID;
                                //documents.FormName = "frmTSDProjectWiseVendorInformation";
                                obj.TfrDtls.Add(documents);
                                obj.SaveChanges();
                            }
                        }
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
            }

            return isTrue;
        }

        public object GetSRCIngrList(string tfrMstId)
        {
            int intTfrMstID = Convert.ToInt32(tfrMstId);
            using (PDMSEntities db = new PDMSEntities())
            {
                var allSrcIngr = (from t in db.TfrDtls
                                  join c in db.CountryInfoes on t.CountryCode equals c.CountryCode
                                  where t.TfrMstID == intTfrMstID
                                  select new
                                  {
                                      t.TfrDtlID,
                                      t.IngrdientName,
                                      t.CountryCode,
                                      c.CountryName,
                                      t.ManufacturerName,
                                      t.SupplierName,
                                      t.LocalAgentName,
                                      t.Price,
                                      t.Currency,
                                      t.MOQ
                                  }).ToList();
                return allSrcIngr;
            }
        }

        private void NotifyMail()
        {
            string subject = "Proposal Waiting for TFR Approval";
            string body = "Dear Sir," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "A new TFR has been initiated & waiting for your approval. Please login into system for more details." +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Regards," +
                          Environment.NewLine +
                          Environment.NewLine +
                          "PDMS Team" +
                          Environment.NewLine +
                          Environment.NewLine +
                          "Note: This is an automated Email. Do not reply.";

            _mailer.SendMail("zahid.khan@squaregroup.com; arif.h@squaregroup.com; maaz@squaregroup.com; liakat.ali@squaregroup.com; priyanka@squaregroup.com", subject, body);
        }

        public object GetTsdProjectWiseVendorInfoByProposalNo(string proposalNo)
        {
            try
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    var tsdProjectWiseVendorInfos =
                        (from p in db.TSDProjectWiseVendorInfoes
                         join itm in db.ItemTypeInfoes on p.ItemType equals itm.ItemTypeCode
                         join c in db.CountryInfoes on p.Country equals c.CountryCode
                         join ps in db.PackSizeInfoes on p.PackSize equals ps.PackSizeCode
                         where p.ProposalNo == proposalNo

                               //&& !(from t in db.TSDItemSourcingMsts
                               //     select t.VendorSelectID).Contains(p.VendorSelectID)
                         orderby p.ProposalNo descending
                         select new
                         {
                         // VendorSelectID = (int?)p.VendorSelectID,
                         p.VendorSelectID,
                             p.ProposalNo,
                             p.ProjectNo,
                         //cmp.GenericStrength,
                         //cmp.DosageName,
                         p.SelectDate,
                             itm.ItemTypeCode,
                             itm.ItemTypeName,
                         //p.ItemType,
                         IngrdientName = p.ItemDetails,
                             p.ItemSpecification,
                             PackSize = ps.PackSizeName,
                             p.Price,
                             p.MOQ,
                             p.Currency,
                             ManufacturerName = p.ManufacturerName ?? " ",
                             p.ManufacturereEmail,
                             SupplierName = p.SupplierName ?? " ",
                             p.SupplierEmail,
                             LocalAgentName = p.LocalAgentName ?? " ",
                             p.LocalAgentEmail,
                             p.VendorContactNo,
                             CountryCode=p.Country,
                             c.CountryName
                         }).Distinct().ToList();
                    return tsdProjectWiseVendorInfos;
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                throw;
            }
        }
    }
}