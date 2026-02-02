using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class CountryInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public bool InsertCountryInfo(CountryInfo master)
        {
            bool isTrue = false;
            IUMode = "I";
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var mxCode = obj.CountryInfoes.Max(s => s.CountryCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.CountryCode = (mxId + 1).ToString("0000");
                        obj.CountryInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.CountryCode;
                        MaxID = master.CountryID.ToString();

                        _adt.InsertAudit("frmCountryInfo", "CountryInfo", IUMode, "", master.CountryID);
                        return isTrue;
                    }
                    catch (Exception ex)
                    {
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

        public bool UpdateCountryInfo(CountryInfo master)
        {
            bool isTrue = false;
            IUMode = "U";
            if (master != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.CountryInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.CountryName).IsModified = true;
                        entry.Property(e => e.ShortName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = master.CountryCode;
                        MaxID = master.CountryID.ToString();

                        _adt.InsertAudit("frmCountryInfo", "CountryInfo", IUMode, "", master.CountryID);
                        return isTrue;
                    }
                    catch (Exception ex)
                    {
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

        public object GetCountryList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var countryList = db.CountryInfoes.Select(x => x).OrderBy(x => x.CountryName).ToList();
                return countryList;
            }
        }

        public object GetActiveCountryList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var countryList = db.CountryInfoes.Where(f => f.Status == "Active").DefaultIfEmpty().Select(x => x).OrderBy(x => x.CountryName).ToList();
                return countryList;
            }
        }
    }
}