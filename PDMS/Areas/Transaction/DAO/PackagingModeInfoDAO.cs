using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class PackagingModeInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        //private readonly string _empId = HttpContext.Current.Session["empID"].ToString();
        public List<PackagingModeInfo> GetPackagingModeInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.PackagingModeInfoes.Select(x => x).ToList();
                return thList;
            }
        }

        public List<PackagingModeInfo> GetActivePackagingList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.PackagingModeInfoes.Where(f => f.Status == "Active").Select(x => x).ToList();
                return dptList;
            }
        }

        public bool InsertPackagingMode(PackagingModeInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int mxId = obj.PackagingModeInfoes.Select(x => x.PackagingID).Count();
                        master.PackagingCode = (mxId + 1).ToString("0000");
                        obj.PackagingModeInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.PackagingCode;
                        MaxID = master.PackagingID.ToString();

                        _adt.InsertAudit("frmPackagingModeInfo", "PackagingModeInfo", IUMode, "", master.PackagingID);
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

        public bool UpdatePackagingMode(PackagingModeInfo master)
        {
            bool isTrue = false;
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.PackagingModeInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.PackagingName).IsModified = true;
                        entry.Property(e => e.PackagingDetails).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();

                        isTrue = true;
                        MaxCode = master.PackagingCode;
                        MaxID = master.PackagingID.ToString();

                        _adt.InsertAudit("frmPackagingModeInfo", "PackagingModeInfo", IUMode, "", master.PackagingID);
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
    }
}