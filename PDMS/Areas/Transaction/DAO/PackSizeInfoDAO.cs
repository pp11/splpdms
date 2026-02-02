using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class PackSizeInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetPackSizeInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var packSizeInfoList = db.PackSizeInfoes.Select(x => x).OrderBy(x => x.PackSizeName).ToList();
                return packSizeInfoList;
            }
        }

        public List<PackSizeInfo> GetActivePackSizeList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.PackSizeInfoes.Where(f => f.Status == "Active").DefaultIfEmpty().Select(x => x).OrderBy(x => x.PackSizeName).ToList();
                return dptList;
            }
        }

        public bool InsertPackSizeInfo(PackSizeInfo master)
        {
            bool isTrue = false;
            IUMode = "I";
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.PackSizeInfoes.Select(x => x.PackSizeID).Count();
                        var mxCode = obj.PackSizeInfoes.Max(s => s.PackSizeCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.PackSizeCode = (mxId + 1).ToString("0000");
                        obj.PackSizeInfoes.Add(master);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = master.PackSizeCode;
                        MaxID = master.PackSizeID.ToString();

                        _adt.InsertAudit("frmPackSizeInfoes", "PackSizeInfo", IUMode, "", master.PackSizeID);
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

        public bool UpdatePackSizeInfo(PackSizeInfo master)
        {
            bool isTrue = false;
            IUMode = "U";
            if (master != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PackSizeInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.PackSizeName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = master.PackSizeCode;
                        MaxID = master.PackSizeID.ToString();

                        _adt.InsertAudit("frmPackSizeInfoes", "PackSizeInfo", IUMode, "", master.PackSizeID);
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
    }
}