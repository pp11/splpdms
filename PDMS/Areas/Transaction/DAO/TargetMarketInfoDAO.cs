using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.Transaction.DAO
{
    public class TargetMarketInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public bool InsertTargetMarketInfo(TargetMarketInfo market)
        {
            bool isTrue = false;
            IUMode = "I";

            if (market != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.CompanyInfoes.Select(x => x.CompanyID).Count();
                        var mxCode = obj.TargetMarketInfoes.Max(s => s.TargetMarketCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        market.TargetMarketCode = (mxId + 1).ToString("0000");
                        obj.TargetMarketInfoes.Add(market);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = market.TargetMarketCode;
                        MaxID = market.TargetMarketId.ToString();

                        _adt.InsertAudit("frmTargetMarketInfo", "TargetMarketInfo", IUMode, "", market.TargetMarketId);
                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public bool UpdateTargetMarketInfo(TargetMarketInfo market)
        {
            bool isTrue = false;
            IUMode = "U";
            if (market != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.TargetMarketInfoes.Attach(market);

                        var entry = db.Entry(market);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.TargetMarketName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = market.TargetMarketCode;
                        MaxID = market.TargetMarketId.ToString();

                        _adt.InsertAudit("frmTargetMarketInfo", "TargetMarketInfo", IUMode, "", market.TargetMarketId);
                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public object GetTargetMarketList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //var a = (from p in db.VW_RequisitionDetails
                //         where p.ProjectNo == "0002"
                //         group p by p.ProjectNo
                //    into g
                //         select new
                //         {
                //             prno = g.Key,
                //             count = g.Count()
                //         }).DefaultIfEmpty().ToList();

                //var b = a[0] == null ? 0 : a[0].count;
                try
                {
                    var marketList = db.TargetMarketInfoes.Select(x => x).OrderBy(x => x.TargetMarketName).ToList();
                    return marketList;
                }
                catch (Exception e)
                {
                    Console.WriteLine(e);
                    throw;
                }
            }
        }

        public object GetOtherTargetMarketInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var otherTargetMarketList = db.PharmaCompanyInfoes.Select(x => x).OrderBy(x => x.CompanyName).ToList();
                return otherTargetMarketList;
            }
        }

        public object GetActiveTargetMarketInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var marketList = db.TargetMarketInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.TargetMarketName).ToList();
                return marketList;
            }
        }

        public object GetActiveTargetMarketInfoByProposalNo(string ProposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //var isProposalExist = (from ms in db.ProjectApprovalMsts select ms.ProposalNo).Contains(ProposalNo);

                //if (isProposalExist)
                //{
                //    var ActiveCompanyInfoFromPUS = (from m in db.ProjectApprovalMsts
                //                                    join c in db.CompanyInfoes on m.CompanyCode equals c.CompanyCode
                //                                    join cu in db.CompUnitInfoes on m.CompUnitCode equals cu.CompUnitCode into CompUnit
                //                                    from cu in CompUnit.DefaultIfEmpty()
                //                                    where m.ProposalNo == ProposalNo && c.Status == "Active" && cu.Status == "Active"
                //                                    orderby c.CompanyName
                //                                    select new
                //                                    {
                //                                        c.CompanyCode,
                //                                        c.CompanyID,
                //                                        c.CompanyName,
                //                                        cu.CompUnitCode,
                //                                        cu.CompUnitName

                //                                    }).ToList();
                //    return ActiveCompanyInfoFromPUS;
                //}
                //else
                //{
                var ActiveTargetMarketInfoFromPUS = (from pm in db.ProposalUnitSelectionMsts
                                                join pu in db.ProposalUnitSelectionDtls on pm.UnitSelectMstID equals pu.UnitSelectMstID
                                                join c in db.CompanyInfoes on pu.CompanyCode equals c.CompanyCode
                                                join cu in db.CompUnitInfoes on pu.CompUnitCode equals cu.CompUnitCode
                                                //from cu in CompUnit.DefaultIfEmpty()
                                                where pm.ProposalNo == ProposalNo && c.Status == "Active" && cu.Status == "Active"
                                                orderby c.CompanyName
                                                select new
                                                {
                                                    c.CompanyCode,
                                                    c.CompanyID,
                                                    c.CompanyName,
                                                    cu.CompUnitCode,
                                                    cu.CompUnitName
                                                }).ToList();
                return ActiveTargetMarketInfoFromPUS;
                //}
            }
        }
    }
}