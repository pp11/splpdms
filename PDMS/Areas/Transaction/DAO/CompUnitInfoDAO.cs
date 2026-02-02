using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class CompUnitInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetCompUnitInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var compUnitList = (from compUnit in db.CompUnitInfoes
                                    join comp in db.CompanyInfoes on compUnit.CompanyCode equals comp.CompanyCode
                                        into compGroup
                                    from rt in compGroup.DefaultIfEmpty()
                                    orderby compUnit.CompUnitName
                                    select new
                                    {
                                        CompUnitID = (int?)compUnit.CompUnitID,
                                        compUnit.CompUnitCode,
                                        compUnit.CompUnitName,
                                        compUnit.CompanyCode,
                                        rt.CompanyName,
                                        compUnit.Status,
                                    }).ToList();
                return compUnitList;
            }
        }

        public object GetCompUnitInfoActiveList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var compUnitList = (from compUnit in db.CompUnitInfoes
                                    join comp in db.CompanyInfoes on compUnit.CompanyCode equals comp.CompanyCode
                                        into compGroup
                                    from rt in compGroup.DefaultIfEmpty()
                                    where compUnit.Status == "Active"
                                    orderby compUnit.CompUnitName
                                    select new
                                    {
                                        CompUnitID = (int?)compUnit.CompUnitID,
                                        compUnit.CompUnitCode,
                                        compUnit.CompUnitName,
                                        compUnit.CompanyCode,
                                        rt.CompanyName,
                                        compUnit.Status,
                                    }).ToList();
                return compUnitList;
            }
        }

        public object GetUnitByCompany(string CompCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var unitList = db.CompUnitInfoes.Where(f => f.CompanyCode == CompCode && f.Status == "Active").Select(x => x).OrderBy(x => x.CompUnitName).ToList();
                return unitList;
            }
        }

        public bool InsertCompUnitInfo(CompUnitInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    // int mxId = obj.CompUnitInfoes.Select(x => x.CompUnitID).Count();
                    var mxCode = obj.CompUnitInfoes.Max(s => s.CompUnitCode);
                    int mxId = Convert.ToInt32(mxCode ?? "0");
                    master.CompUnitCode = (mxId + 1).ToString("0000");

                    try
                    {
                        obj.CompUnitInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.CompUnitCode;
                        MaxID = master.CompUnitID.ToString();

                        _adt.InsertAudit("frmCompUnitInfo", "CompUnitInfo", IUMode, "", master.CompUnitID);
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

            return false;
        }

        public bool UpdateCompUnitInfo(CompUnitInfo master)
        {
            {
                bool isTrue = false;
                IUMode = "U";

                if (master != null)
                {
                    try
                    {
                        using (PDMSEntities db = new PDMSEntities())
                        {
                            db.CompUnitInfoes.Attach(master);

                            var entry = db.Entry(master);
                            entry.State = EntityState.Modified;

                            entry.Property(e => e.CompUnitName).IsModified = true;
                            entry.Property(e => e.Status).IsModified = true;
                            entry.Property(e => e.CompanyCode).IsModified = true;

                            db.SaveChanges();

                            isTrue = true;
                            MaxCode = master.CompUnitCode;
                            MaxID = master.CompUnitID.ToString();

                            _adt.InsertAudit("frmCompUnitInfo", "CompUnitInfo", IUMode, "", master.CompUnitID);
                            return isTrue;
                        }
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
                return false;
            }
        }

        public object GetActiveCompUnitInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var cpmpList = db.CompUnitInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.CompUnitName).ToList();
                return cpmpList;
            }
        }

        public object GetUnitByCompanyProposalNo(string CompanyCode, string ProposalNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var ActiveCompUnitInfoFromPUS = (from pm in db.ProposalUnitSelectionMsts
                                                 join pu in db.ProposalUnitSelectionDtls on pm.UnitSelectMstID equals pu.UnitSelectMstID
                                                 join c in db.CompUnitInfoes on pu.CompUnitCode equals c.CompUnitCode
                                                 where pm.ProposalNo == ProposalNo && pu.CompanyCode == CompanyCode && c.Status == "Active"
                                                 orderby c.CompUnitName
                                                 select new
                                                 {
                                                     c.CompUnitCode,
                                                     c.CompUnitName,
                                                     c.CompUnitID
                                                 }).ToList();
                return ActiveCompUnitInfoFromPUS;
            }
        }
    }
}