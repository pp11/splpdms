using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class GenericInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        //private readonly string _empId = HttpContext.Current.Session["empID"].ToString();
        public List<GenericInfo> GetGenericInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.GenericInfoes.Select(x => x).OrderBy(x => x.GenericName).ToList();
                return thList;
            }
        }
        internal object GetActiveGenericInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.GenericInfoes.Select(x => x).Where(x=>x.Status== "Active").OrderBy(x => x.GenericName).ToList();
                return thList;
            }
        }
        public bool InsertGeneric(GenericInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.GenericInfoes.Select(x => x.GenericID).Count();
                        var mxCode = obj.GenericInfoes.Max(s => s.GenericCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.GenericCode = (mxId + 1).ToString("0000");
                        obj.GenericInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.GenericCode;
                        MaxID = master.GenericID.ToString();

                        _adt.InsertAudit("frmGenericInfo", "GenericInfo", IUMode, "", master.GenericID);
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

       

        public bool UpdateGeneric(GenericInfo master)
        {
            bool isTrue = false;
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.GenericInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.GenericName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();

                        isTrue = true;
                        MaxCode = master.GenericCode;
                        MaxID = master.GenericID.ToString();

                        _adt.InsertAudit("frmGenericInfo", "GenericInfo", IUMode, "", master.GenericID);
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