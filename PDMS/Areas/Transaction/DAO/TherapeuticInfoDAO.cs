using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class TherapeuticInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public List<TherapeuticInfo> GeTherapeuticInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.TherapeuticInfoes.Select(x => x).OrderBy(x => x.TherapeuticName).ToList();
                return thList;
            }
        }

        public List<TherapeuticInfo> GetActiveTherapeuticClassList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.TherapeuticInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.TherapeuticName).ToList();
                return dptList;
            }
        }

        public bool InsertTherapeutic(TherapeuticInfo master)
        {
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.TherapeuticInfoes.Select(x => x.TherapeuticID).Count();
                        var mxCode = obj.TherapeuticInfoes.Max(s => s.TherapeuticCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.TherapeuticCode = (mxId + 1).ToString("0000");
                        obj.TherapeuticInfoes.Add(master);
                        obj.SaveChanges();

                        MaxCode = master.TherapeuticCode;
                        MaxID = master.TherapeuticID.ToString();

                        _adt.InsertAudit("frmTherapeuticInfo", "TherapeuticInf", IUMode, "", master.TherapeuticID);
                        return true;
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

        public bool UpdateTherapeutic(TherapeuticInfo master)
        {
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.TherapeuticInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.TherapeuticName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        MaxCode = master.TherapeuticCode;
                        MaxID = master.TherapeuticID.ToString();

                        _adt.InsertAudit("frmTherapeuticInfo", "TherapeuticInfo", IUMode, "", master.TherapeuticID);
                        return true;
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