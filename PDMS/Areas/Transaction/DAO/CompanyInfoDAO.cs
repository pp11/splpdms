using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class CompanyInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public bool InsertCompanyInfo(CompanyInfo company)
        {
            bool isTrue = false;
            IUMode = "I";

            if (company != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.CompanyInfoes.Select(x => x.CompanyID).Count();
                        var mxCode = obj.CompanyInfoes.Max(s => s.CompanyCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        company.CompanyCode = (mxId + 1).ToString("0000");
                        obj.CompanyInfoes.Add(company);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = company.CompanyCode;
                        MaxID = company.CompanyID.ToString();

                        _adt.InsertAudit("frmCompanyInfo", "CompanyInfo", IUMode, "", company.CompanyID);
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

        public bool UpdateCompanyInfo(CompanyInfo company)
        {
            bool isTrue = false;
            IUMode = "U";
            if (company != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.CompanyInfoes.Attach(company);

                        var entry = db.Entry(company);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.CompanyName).IsModified = true;
                        entry.Property(e => e.Address).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = company.CompanyCode;
                        MaxID = company.CompanyID.ToString();

                        _adt.InsertAudit("frmCompanyInfo", "CompanyInfo", IUMode, "", company.CompanyID);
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

        public object GetCompanyList()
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
                    var companyList = db.CompanyInfoes.Select(x => x).OrderBy(x => x.CompanyName).ToList();
                    return companyList;
                }
                catch (Exception e)
                {
                    Console.WriteLine(e);
                    throw;
                }
            }
        }

        public object GetOtherCompanyInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var otherCompanyList = db.PharmaCompanyInfoes.Select(x => x).OrderBy(x => x.CompanyName).ToList();
                return otherCompanyList;
            }
        }

        public object GetActiveCompanyInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var cpmpList = db.CompanyInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.CompanyName).ToList();
                return cpmpList;
            }
        }

        public object GetActiveCompanyInfoByProposalNo(string ProposalNo)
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
                var ActiveCompanyInfoFromPUS = (from pm in db.ProposalUnitSelectionMsts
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
                return ActiveCompanyInfoFromPUS;
                //}
            }
        }
    }
}