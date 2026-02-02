using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class DosageFormInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetDosageList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var DosageFormList = db.DosageFormInfoes.Select(x => x).OrderBy(x => x.DosageName).ToList();
                return DosageFormList;
            }
        }

        public List<DosageFormInfo> GetActiveDosageFormList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.DosageFormInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.DosageName).ToList();
                return dptList;
            }
        }

        public bool InsertDosageFormInfo(DosageFormInfo master)
        {
            bool isTrue = false;
            IUMode = "I";
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.DosageFormInfoes.Select(t => t.DosageID).Count();
                        var mxCode = obj.DosageFormInfoes.Max(s => s.DosageCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.DosageCode = (mxId + 1).ToString("0000");
                        obj.DosageFormInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.DosageCode;
                        MaxID = master.DosageID.ToString();

                        _adt.InsertAudit("frmDosageFormInfo", "DosageFormInfo", IUMode, "", master.DosageID);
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

        public bool UpdateDosageFormInfo(DosageFormInfo master)
        {
            bool isTrue = false;
            IUMode = "U";
            if (master != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.DosageFormInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.DosageName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = master.DosageCode;
                        MaxID = master.DosageID.ToString();

                        _adt.InsertAudit("frmDosageFormInfo", "DosageFormInfo", IUMode, "", master.DosageID);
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