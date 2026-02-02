using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Data.Entity.Validation;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class TSDProjectWiseVendorInformationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private FileChecker fileChecker = new FileChecker();

        public bool InsertOrUpdateTSDProjectWiseVendorInfo(TSDProjectWiseVendorInfo tSDProjectWiseVendorInfo, string formName, string deptName)
        {
            //return false;
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";

            if (tSDProjectWiseVendorInfo.VendorSelectID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        MaxID = (obj.TSDProjectWiseVendorInfoes.Select(x => x.VendorSelectID).DefaultIfEmpty(0).Max() +
                                 1).ToString();
                        //tSDProjectWiseVendorInfo.ProposalNo = (mxId + 1).ToString("0000");
                        tSDProjectWiseVendorInfo.SelectDate = DateTime.Today;
                        //isTrue = true;
                        //MaxCode = tSDProjectWiseVendorInfo.ProposalNo;

                        //proposalMst.ProposedDate = DateTime.Today;

                        obj.TSDProjectWiseVendorInfoes.Add(tSDProjectWiseVendorInfo);
                        obj.SaveChanges();

                        //MaxID = proposalMst.ProposalID.ToString();

                        _adt.InsertAudit("frmTSDProjectWiseVendorInformation", "TSDProjectWiseVendorInfo", IUMode, tSDProjectWiseVendorInfo.ProposalNo, userId);

                        // Start Activity Status Info
                        var minDate = obj.TSDProjectWiseVendorInfoes.Where(x => x.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo).Min(s => s.SelectDate);
                        var maxDate = obj.TSDProjectWiseVendorInfoes.Where(x => x.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo).Max(s => s.SelectDate);
                        int status = obj.TSDProjectWiseVendorInfoes.Where(x => x.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo).Count();
                        _adt.InsertActivityStatus("", tSDProjectWiseVendorInfo.ProposalNo, formName, deptName, minDate, maxDate, "No. of Vendor : " + status, userId.ToString(), tSDProjectWiseVendorInfo.VendorSelectID);
                        //End Activity Status Info

                        isTrue = true;
                    }
                    catch (DbEntityValidationException ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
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
                        db.TSDProjectWiseVendorInfoes.Attach(tSDProjectWiseVendorInfo);

                        var entry = db.Entry(tSDProjectWiseVendorInfo);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ItemType).IsModified = true;
                        entry.Property(e => e.SelectDate).IsModified = false;
                        entry.Property(e => e.ItemDetails).IsModified = true;
                        entry.Property(e => e.ItemSpecification).IsModified = true;
                        entry.Property(e => e.PackSize).IsModified = true;
                        entry.Property(e => e.MOQ).IsModified = true;

                        entry.Property(e => e.Price).IsModified = true;
                        entry.Property(e => e.PackSize).IsModified = true;
                        entry.Property(e => e.Currency).IsModified = true;

                        entry.Property(e => e.ManufacturerName).IsModified = true;
                        entry.Property(e => e.ManufacturereEmail).IsModified = true;
                        entry.Property(e => e.SupplierName).IsModified = true;
                        entry.Property(e => e.SupplierEmail).IsModified = true;

                        entry.Property(e => e.LocalAgentName).IsModified = true;
                        entry.Property(e => e.LocalAgentEmail).IsModified = true;
                        entry.Property(e => e.VendorContactNo).IsModified = true;
                        entry.Property(e => e.Country).IsModified = true;

                        db.SaveChanges();

                        //MaxCode = tSDProjectWiseVendorInfo.ProposalNo;
                        MaxID = tSDProjectWiseVendorInfo.VendorSelectID.ToString();
                        _adt.InsertAudit("frmTSDProjectWiseVendorInformation", "TSDProjectWiseVendorInfo", IUMode, tSDProjectWiseVendorInfo.ProposalNo, userId);

                        // Start Activity Status Info
                        var minDate = db.TSDProjectWiseVendorInfoes.Where(x => x.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo).Min(s => s.SelectDate);
                        var maxDate = db.TSDProjectWiseVendorInfoes.Where(x => x.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo).Max(s => s.SelectDate);
                        int status = db.TSDProjectWiseVendorInfoes.Where(x => x.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo).Count();
                        _adt.InsertActivityStatus("", tSDProjectWiseVendorInfo.ProposalNo, formName, deptName, minDate, maxDate, "No. of Vendor : " + status, userId.ToString(), tSDProjectWiseVendorInfo.VendorSelectID);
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

            //if (isTrue)
            //{
            //if (fileChecker.InsertOrUpdateDoc(docUpInfo, tSDProjectWiseVendorInfo.ProposalNo,
            //    "frmTSDProjectWiseVendorInformation", tSDProjectWiseVendorInfo.VendorSelectID.ToString(),TrackNo))
            //{
            //    isTrue = true;
            //}

            //else
            //{
            //    isTrue = false;
            //}
            //try
            //{
            //    using (PDMSEntities obj = new PDMSEntities())
            //    {
            //        if (docUpInfo!=null)
            //        {
            //        var x = (from y in obj.DocUpInfoes
            //            where y.ProposalNo == tSDProjectWiseVendorInfo.ProposalNo
            //            select y).FirstOrDefault();
            //        if (x != null)
            //        {
            //            obj.DocUpInfoes.Remove(x);
            //            obj.SaveChanges();
            //        }
            //        foreach (var documents in docUpInfo)
            //        {
            //            documents.ProposalNo = tSDProjectWiseVendorInfo.ProposalNo;
            //            documents.FormName = "frmTSDProjectWiseVendorInformation";
            //            obj.DocUpInfoes.Add(documents);
            //            obj.SaveChanges();

            //        }

            //        isTrue = true;
            //        }
            //        else
            //        {
            //            isTrue = false;
            //        }
            //    }
            //}
            //catch (Exception)
            //{
            //    isTrue = false;
            //}
            //}
            // else
            //{
            //    isTrue = false;
            // }

            return isTrue;
        }

        public object GetTSDProjectWiseVendorInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //var proposalList = obj.TSDProjectWiseVendorInfoes.Select(x => x).DefaultIfEmpty().ToList();
                //return proposalList;

                var TSDProjectWiseVendorInfoes = (from p in db.TSDProjectWiseVendorInfoes
                                                  join vp in db.VW_ProductProposal on p.ProposalNo equals vp.ProposalNo
                                                  join i in db.ItemTypeInfoes on p.ItemType equals i.ItemTypeCode
                                                  join pi in db.PackSizeInfoes on p.PackSize equals pi.PackSizeCode into packSizeGroup
                                                  from pi in packSizeGroup.DefaultIfEmpty() //Left join
                                                  join cn in db.CountryInfoes on p.Country equals cn.CountryCode into countryGroup
                                                  from cn in countryGroup.DefaultIfEmpty()
                                                  join u in db.UnitInfoes on p.UnitID equals u.UnitID into unitGroup
                                                  from u in unitGroup.DefaultIfEmpty() // Left join
                                                  join c in db.CurrencyInfoes on p.Currency equals c.CurrencyCode into currencyGroup
                                                  from c in currencyGroup.DefaultIfEmpty() // Left join
                                                  //orderby p.ProposalNo descending
                                                  select new
                                                  {
                                                      VendorSelectID = (int?)p.VendorSelectID,
                                                      p.ProposalNo,
                                                      p.ProjectNo,
                                                      vp.GenericStrength,
                                                      vp.DosageName,
                                                      vp.TherapeuticName,
                                                      vp.Department,
                                                      p.SelectDate,
                                                      p.ItemType,
                                                      i.ItemTypeName,
                                                      p.ItemDetails,
                                                      p.ItemSpecification,
                                                      p.PackSize,
                                                      pi.PackSizeName,
                                                      p.Price,
                                                      p.MOQ,
                                                      p.Currency,
                                                      c.CurrencyName,
                                                      u.UnitName,
                                                      p.ManufacturerName,
                                                      p.ManufacturereEmail,
                                                      p.SupplierName,
                                                      p.SupplierEmail,
                                                      p.LocalAgentName,
                                                      p.LocalAgentEmail,
                                                      p.VendorContactNo,
                                                      p.Country,
                                                      cn.CountryName
                                                  }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                return TSDProjectWiseVendorInfoes;
            }
        }

        public object GetTSDProjectWiseVendorInfoByItemTypeCode(string ItemTypeCode, string ProposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(ItemTypeCode);

                var TSDProjectWiseVendorInfoes =
                    (from p in db.TSDProjectWiseVendorInfoes
                         //join cmp in db.VW_ProductProposal on p.ProposalNo equals cmp.ProposalNo
                     join itm in db.ItemTypeInfoes on p.ItemType equals itm.ItemTypeCode
                     join c in db.CountryInfoes on p.Country equals c.CountryCode
                     join ps in db.PackSizeInfoes on p.PackSize equals ps.PackSizeCode
                     where p.ItemType == intItemTypeCode && p.ProposalNo == ProposalNo
                           //                              &&
                           //!(from t in db.TSDItemSourcingMsts
                           //  where t.ProposalNo == ProposalNo && t.ItemType == intItemTypeCode
                           //  select t.ItemDetails).Contains(p.ItemDetails)
                           && !(from t in db.TSDItemSourcingMsts
                                select t.VendorSelectID).Contains(p.VendorSelectID)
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
                         p.ItemDetails,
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
                         p.Country,
                         c.CountryName
                     }).Distinct().ToList();
                return TSDProjectWiseVendorInfoes;
            }
        }

        public object GetTSDProjectWiseItemInfoByProposalNo(string proposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var TSDProjectWiseVendorInfoes =
                    (from p in db.TSDProjectWiseVendorInfoes
                     join itm in db.ItemTypeInfoes on p.ItemType equals itm.ItemTypeCode
                     where p.ProposalNo == proposalNo
                     orderby p.ProposalNo descending
                     select new
                     {
                         //VendorSelectID = (int?)p.VendorSelectID,
                         p.ProposalNo,
                         itm.ItemTypeCode,
                         itm.ItemTypeName,
                     }).Distinct().ToList();
                return TSDProjectWiseVendorInfoes;
            }
        }

        //public object GetDocInfo(string proposalNo)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        var x = (from y in db.DocUpInfoes
        //                 where y.ProposalNo == proposalNo
        //                 select y).ToList();
        //        return x;
        //    }
        //}
        public object GetProductProposalListForVendorInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = db.VW_ProductProposal.Where(x => (x.ApprovedStatus == "Approved")).Select(x => x).OrderByDescending(m => m.ProposalNo)
                    .ToList();
                return proposalList;
            }
        }

        //public object GetVendorInfoByItemDetails(string ItemTypeCode, string ProposalNo, string ItemDetails)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        int intItemTypeCode = Convert.ToInt32(ItemTypeCode);

        //        var TSDProjectWiseVendorInfoes =
        //            (from p in db.TSDProjectWiseVendorInfoes
        //             join cmp in db.VW_ProductProposal on p.ProposalNo equals cmp.ProposalNo
        //             join itm in db.ItemTypeInfoes on p.ItemType equals itm.ItemTypeCode
        //             join c in db.CountryInfoes on p.Country equals c.CountryCode
        //             where p.ItemType == intItemTypeCode && p.ProposalNo == ProposalNo && p.ItemDetails == ItemDetails &&
        //                   !(from t in db.TSDItemSourcingMsts where t.ProposalNo == ProposalNo && t.ItemType == intItemTypeCode select t.ItemDetails).Contains(p.ItemDetails)

        //             select new
        //             {
        //VendorSelectID = (int?)p.VendorSelectID,
        //p.ProposalNo,
        // p.ProjectNo,
        //cmp.GenericStrength,
        //cmp.DosageName,
        // p.SelectDate,
        //itm.ItemTypeCode,
        //itm.ItemTypeName,
        //p.ItemType,
        // p.ItemDetails,
        //p.ItemSpecification,
        // p.PackSize,
        //p.Price,
        //p.MOQ,
        // p.Currency,
        //                 p.ManufacturerName,
        //                 p.ManufacturereEmail,
        //                 p.SupplierName,
        //                 p.SupplierEmail,
        //                 p.LocalAgentName,
        //                 p.LocalAgentEmail,
        //                 p.VendorContactNo,
        //                 p.Country,
        //                 c.CountryName
        //             }).ToList();
        //        return TSDProjectWiseVendorInfoes;
        //    }
    }
}