using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class TSDItemSourcingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetItemTypeListByProposalNo(string ProposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var ItemTypeList = db.TSDItemSourcingMsts.Where(f => f.ProposalNo == "ProposalNo").DefaultIfEmpty().Select(x => x).OrderByDescending(f => f.ProposalNo).ToList();
                return ItemTypeList;
            }
        }

        public bool InsertOrUpdateTSDItemSourcingMST(TSDItemSourcingMst tSdItemSourcingMstDb, List<TSDItemSourcingDtl> tSDItemSourcingDtlDb, string formName, string deptName)
        {
            //return false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            bool isTrue = false;
            IUMode = "I";

            if (tSdItemSourcingMstDb.SourcingMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.TSDItemSourcingMsts.Add(tSdItemSourcingMstDb);
                        obj.SaveChanges();

                        MaxID = tSdItemSourcingMstDb.SourcingMstID.ToString();

                        _adt.InsertAudit("frmTSDProjectWiseVendorInformation", "TSDItemSourcingMst", IUMode, tSdItemSourcingMstDb.ProposalNo, userId);

                        // Start Activity Status Info
                        var minDate = obj.TSDItemSourcingMsts.Where(x => x.ProposalNo == tSdItemSourcingMstDb.ProposalNo).Min(s => s.SourcingStartDate);
                        var maxDate = obj.TSDItemSourcingMsts.Where(x => x.ProposalNo == tSdItemSourcingMstDb.ProposalNo).Max(s => s.SourcingEndDate);
                        int status = obj.TSDItemSourcingMsts.Where(x => x.ProposalNo == tSdItemSourcingMstDb.ProposalNo).Count();
                        _adt.InsertActivityStatus("", tSdItemSourcingMstDb.ProposalNo, formName, deptName, minDate, maxDate, "No. of Source : " + status, userId.ToString(), tSdItemSourcingMstDb.SourcingMstID);
                        //End Activity Status Info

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
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.TSDItemSourcingMsts.Attach(tSdItemSourcingMstDb);

                        var entry = db.Entry(tSdItemSourcingMstDb);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ItemType).IsModified = false;
                        entry.Property(e => e.VendorSelectID).IsModified = false;
                        entry.Property(e => e.ItemDetails).IsModified = true;
                        entry.Property(e => e.ItemSpecification).IsModified = true;
                        entry.Property(e => e.PackSize).IsModified = true;
                        entry.Property(e => e.MOQ).IsModified = true;
                        entry.Property(e => e.SourcingStartDate).IsModified = true;
                        entry.Property(e => e.SourcingEndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        //MaxCode = tSDProjectWiseVendorInfo.ProposalNo;
                        MaxID = tSdItemSourcingMstDb.SourcingMstID.ToString();
                        _adt.InsertAudit("frmTSDProjectWiseVendorInformation", "TSDItemSourcingMst", IUMode,
                            tSdItemSourcingMstDb.ProposalNo, userId);

                        // Start Activity Status Info
                        var minDate = db.TSDItemSourcingMsts.Where(x => x.ProposalNo == tSdItemSourcingMstDb.ProposalNo).Min(s => s.SourcingStartDate);
                        var maxDate = db.TSDItemSourcingMsts.Where(x => x.ProposalNo == tSdItemSourcingMstDb.ProposalNo).Max(s => s.SourcingEndDate);
                        int status = db.TSDItemSourcingMsts.Where(x => x.ProposalNo == tSdItemSourcingMstDb.ProposalNo).Count();
                        _adt.InsertActivityStatus("", tSdItemSourcingMstDb.ProposalNo, formName, deptName, minDate, maxDate, "No. of Source : " + status, userId.ToString(), tSdItemSourcingMstDb.SourcingMstID);
                        //End Activity Status Info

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
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in db.TSDItemSourcingDtls
                                 where y.SourcingMstID == tSdItemSourcingMstDb.SourcingMstID
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            //x.RemoveAll(y=>y.ProposalNo == proposalMst.ProposalNo);
                            db.TSDItemSourcingDtls.RemoveRange(x);
                            db.SaveChanges();

                            //db.ProposalMarketBdDtls.Remove(x);
                        }

                        if (tSDItemSourcingDtlDb != null)
                        {
                            foreach (var document in tSDItemSourcingDtlDb)
                            {
                                document.SourcingMstID = tSdItemSourcingMstDb.SourcingMstID;

                                db.TSDItemSourcingDtls.Add(document);

                                db.SaveChanges();
                                _adt.InsertAudit("frmTSDProjectWiseVendorInformation", "TSDItemSourcingDtl",
                                    IUMode, tSdItemSourcingMstDb.ProposalNo, userId);
                            }
                            isTrue = true;
                        }
                    }
                    catch (Exception)
                    {
                        isTrue = false;
                    }
                }
            }
            return isTrue;
        }

        public object GetTSDItemSourcingList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var TSDProjectWiseVendorInfoes =
                    (from p in db.TSDItemSourcingMsts
                     join cmp in db.VW_ProductProposal on p.ProposalNo equals cmp.ProposalNo
                     join itm in db.ItemTypeInfoes on p.ItemType equals itm.ItemTypeCode
                     join v in db.TSDProjectWiseVendorInfoes on p.ProposalNo equals v.ProposalNo
                     join c in db.CountryInfoes on v.Country equals c.CountryCode
                     where p.ItemType == v.ItemType && p.ItemDetails == v.ItemDetails && p.VendorSelectID == v.VendorSelectID
                     orderby p.ProposalNo descending
                     select new
                     {
                         SourcingMstID = (int?)p.SourcingMstID,
                         p.ProposalNo,
                         //p.ProjectNo,
                         cmp.GenericStrength,
                         cmp.TherapeuticName,
                         cmp.DosageName,
                         cmp.Department,
                         itm.ItemTypeCode,
                         itm.ItemTypeName,
                         //p.ItemType,
                         p.ItemDetails,
                         p.ItemSpecification,
                         PackSize = cmp.PackSizeName,
                         //p.Price,
                         p.MOQ,
                         p.SourcingStartDate,
                         p.SourcingEndDate,
                         p.Remarks,
                         v.ManufacturerName,
                         v.ManufacturereEmail,
                         v.SupplierName,
                         v.SupplierEmail,
                         v.LocalAgentName,
                         v.LocalAgentEmail,
                         v.VendorContactNo,
                         v.Country,
                         c.CountryName,
                         v.SelectDate
                     }).Distinct().ToList().OrderByDescending(x=>x.ProposalNo);
                return TSDProjectWiseVendorInfoes;
            }
        }

        public object GetFeedbackAndResponse(string sourcingMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intSourcingMstId = Convert.ToInt32(sourcingMstId);
                var TSDItemSourcingDtlData =
                    (from t in db.TSDItemSourcingDtls
                     where t.SourcingMstID == intSourcingMstId
                     select new
                     {
                         t.FactoryFeedback,
                         t.FactoryFeedbackDate,
                         t.TsdResponse,
                         t.TsdResponseDate
                     }).ToList();
                return TSDItemSourcingDtlData;
            }
        }

        public object GetProductProposalListForSourcing()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allProposalFromMfr = (from vp in db.VW_ProductProposal
                                          where (from t in db.TSDProjectWiseVendorInfoes select t.ProposalNo).Contains(vp.ProposalNo)
                                          orderby vp.ProposalNo descending
                                          select new
                                          {
                                              vp.ProposalNo,
                                              vp.ProposalDate,
                                              vp.GenericStrength,
                                              vp.DosageName,
                                              vp.TherapeuticName,
                                              vp.Department
                                          }).ToList();
                return allProposalFromMfr;
            }
        }
    }
}