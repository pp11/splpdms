using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class StrengthInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public List<StrengthInfo> GeStrengthInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.StrengthInfoes.Select(x => x).OrderBy(x => x.StrengthName).ToList();
                return thList;
            }
        }

        public bool InsertStrength(StrengthInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.StrengthInfoes.Select(x => x.StrengthID).Count();
                        var mxCode = obj.StrengthInfoes.Max(s => s.StrengthCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.StrengthCode = (mxId + 1).ToString("0000");

                        obj.StrengthInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.StrengthCode;
                        MaxID = master.StrengthID.ToString();

                        _adt.InsertAudit("frmStrengthInfo", "StrengthInfo", IUMode, "", master.StrengthID);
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

            return false;
        }

        public bool UpdateStrength(StrengthInfo master)
        {
            bool isTrue = false;
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.StrengthInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.StrengthName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();

                        isTrue = true;
                        MaxCode = master.StrengthCode;
                        MaxID = master.StrengthID.ToString();

                        _adt.InsertAudit("frmStrengthInfo", "StrengthInfo", IUMode, "", master.StrengthID);
                        return isTrue;
                    }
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
            return false;
        }

        public object GetActiveStrengthInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.StrengthInfoes.Select(x => x).Where(x => x.Status == "Active").OrderBy(x => x.StrengthName).ToList();
                return thList;
            }
        }
    }
}