using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class DepartmentInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public List<DepartmentInfo> GetDepartmentInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.DepartmentInfoes.Select(x => x).OrderBy(x => x.DepartmentName).ToList();
                return thList;
            }
        }

        public bool InsertDepartment(DepartmentInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    //int mxId = obj.DepartmentInfoes.Select(x => x.DepartmentID).Count();
                    var mxCode = obj.DepartmentInfoes.Max(s => s.DepartmentCode);
                    int mxId = Convert.ToInt32(mxCode ?? "0");
                    master.DepartmentCode = (mxId + 1).ToString("0000");

                    try
                    {
                        obj.DepartmentInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.DepartmentCode;
                        MaxID = master.DepartmentID.ToString();

                        _adt.InsertAudit("frmDepartmentInfo", "DepartmentInfo", IUMode, "", master.DepartmentID);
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

        public bool UpdateDepartment(DepartmentInfo master)
        {
            bool isTrue = false;
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.DepartmentInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.DepartmentName).IsModified = true;
                        entry.Property(e => e.ShortName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();

                        isTrue = true;
                        MaxCode = master.DepartmentCode;
                        MaxID = master.DepartmentID.ToString();

                        _adt.InsertAudit("frmDepartmentInfo", "DepartmentInfo", IUMode, "", master.DepartmentID);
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

        public object GetActiveDepartmentInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.DepartmentInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.DepartmentName).ToList();
                return dptList;
            }
        }
    }
}