using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class DesignationInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public List<DesignationInfo> GetDesignationInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.DesignationInfoes.Select(x => x).OrderBy(x => x.DesignationName).ToList();
                return thList;
            }
        }

        public bool InsertDesignation(DesignationInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    //int mxId = obj.DesignationInfoes.Select(x => x.DesignationID).Count();
                    var mxCode = obj.DesignationInfoes.Max(s => s.DesignationCode);
                    int mxId = Convert.ToInt32(mxCode ?? "0");
                    master.DesignationCode = (mxId + 1).ToString("0000");

                    try
                    {
                        obj.DesignationInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.DesignationCode;
                        MaxID = master.DesignationID.ToString();

                        _adt.InsertAudit("frmDesignationInfo", "DesignationInfo", IUMode, "", master.DesignationID);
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

                        //if (ex.GetBaseException() is SqlException)
                        //{
                        //    IUMode = "Unique";
                        //    //Violation of primary key/Unique constraint can be handled here. Also you may //check if Exception Message contains the constraint Name
                        //}
                    }
                }
            }

            return false;
        }

        public bool UpdateDesignation(DesignationInfo master)
        {
            bool isTrue = false;
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        try
                        {
                            db.DesignationInfoes.Attach(master);

                            var entry = db.Entry(master);
                            entry.State = EntityState.Modified;

                            entry.Property(e => e.DesignationName).IsModified = true;
                            entry.Property(e => e.Status).IsModified = true;

                            db.SaveChanges();

                            isTrue = true;
                            MaxCode = master.DesignationCode;
                            MaxID = master.DesignationID.ToString();

                            _adt.InsertAudit("frmDesignationInfo", "DesignationInfo", IUMode, "", master.DesignationID);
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
                catch (Exception)
                {
                    return isTrue;
                }
            }
            return false;
        }

        public object GetActiveDesignationInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var dsList = db.DesignationInfoes.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.DesignationName).ToList();
                    return dsList;
                }
                catch (Exception e)
                {
                    Console.WriteLine(e);
                    throw;
                }
            }
        }
    }
}