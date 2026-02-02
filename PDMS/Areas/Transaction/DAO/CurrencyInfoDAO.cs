using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class CurrencyInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetCurrencyList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var CurrencyList = db.CurrencyInfoes.Select(x => x).OrderBy(x => x.CurrencyName).ToList();
                return CurrencyList;
            }
        }

        public bool InsertCurrencyInfo(CurrencyInfo master)
        {
            bool isTrue = false;
            IUMode = "I";
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.CurrencyInfoes.Select(t => t.CurrencyID).Count();
                        var mxCode = obj.CurrencyInfoes.Max(s => s.CurrencyCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.CurrencyCode = (mxId + 1).ToString("0000");
                        obj.CurrencyInfoes.Add(master);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = master.CurrencyCode;
                        MaxID = master.CurrencyID.ToString();

                        _adt.InsertAudit("frmCurrencyInfo", "CurrencyInfo", IUMode, "", master.CurrencyID);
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

        public object GetActiveCurrencyList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var CurrencyList = db.CurrencyInfoes.Where(f => f.Status == "Active").DefaultIfEmpty().Select(x => x).OrderBy(x => x.CurrencyName).ToList();

                return CurrencyList;
            }
        }

        public bool UpdateCurrencyInfo(CurrencyInfo master)
        {
            bool isTrue = false;
            IUMode = "U";
            if (master != null)
            {
                //int mxId = _db.CountryInfoes.Max(x => x == null ? 0 : x.CountryID);

                //Country.CountryCode = (mxId + 1).ToString("0000");

                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.CurrencyInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.CurrencyName).IsModified = true;
                        entry.Property(e => e.ShortName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = master.CurrencyCode;
                        MaxID = master.CurrencyID.ToString();

                        _adt.InsertAudit("frmCurrencyInfo", "CurrencyInfo", IUMode, "", master.CurrencyID);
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
    }
}