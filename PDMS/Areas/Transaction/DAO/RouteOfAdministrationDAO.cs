using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class RouteOfAdministrationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public List<RouteOfAdministration> GetActiveRouteOfAdministrationList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.RouteOfAdministrations.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.RouteOfAdminName).ToList();
                return dptList;
            }
        }

        public bool InsertRouteOfAdministration(RouteOfAdministration master)
        {
            bool isTrue = false;
            IUMode = "I";
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.RouteOfAdministrations.Select(x => x.RouteOfAdminID).Count();
                        var mxCode = obj.RouteOfAdministrations.Max(s => s.RouteOfAdminCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.RouteOfAdminCode = (mxId + 1).ToString("0000");
                        obj.RouteOfAdministrations.Add(master);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = master.RouteOfAdminCode;
                        MaxID = master.RouteOfAdminID.ToString();
                        _adt.InsertAudit("RouteOfAdministration", "RouteOfAdministration", IUMode, "", master.RouteOfAdminID);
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

        public bool UpdateRouteOfAdministration(RouteOfAdministration master)
        {
            bool isTrue = false;
            IUMode = "U";
            if (master != null)
            {
                //int mxId = _db.RouteOfAdministrations.Max(x => x == null ? 0 : x.masterID);

                //master.masterCode = (mxId + 1).ToString("0000");

                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.RouteOfAdministrations.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        //entry.Property(e => e.masterID).IsModified = true;
                        //entry.Property(e => e.masterCode).IsModified = true;
                        entry.Property(e => e.RouteOfAdminName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = master.RouteOfAdminCode;
                        MaxID = master.RouteOfAdminID.ToString();
                        _adt.InsertAudit("RouteOfAdministration", "RouteOfAdministration", IUMode, "", master.RouteOfAdminID);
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

        public object GetRouteOfAdministrationList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var masterList = db.RouteOfAdministrations.Select(x => x).OrderBy(x => x.RouteOfAdminName).ToList();
                return masterList;
            }
        }
    }
}