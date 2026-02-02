using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class ProposalTypeInfoDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public List<ProposalTypeInfo> GetProposalTypeInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = db.ProposalTypeInfoes.Select(x => x).ToList();
                return thList;
            }
        }

        public bool InsertProposalType(ProposalTypeInfo master)
        {
            bool isTrue = false;
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.ProposalTypeInfoes.Select(x => x.ProposalTypeID).Count();
                        var mxCode = obj.ProposalTypeInfoes.Max(s => s.ProposalTypeCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.ProposalTypeCode = (mxId + 1).ToString("0000");
                        obj.ProposalTypeInfoes.Add(master);
                        obj.SaveChanges();

                        isTrue = true;
                        MaxCode = master.ProposalTypeCode;
                        MaxID = master.ProposalTypeID.ToString();

                        _adt.InsertAudit("frmProposalTypeInfo", "ProposalTypeInfo", IUMode, "", master.ProposalTypeID);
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

        public bool UpdateProposalType(ProposalTypeInfo master)
        {
            bool isTrue = false;
            IUMode = "U";

            if (master != null)
            {
                try
                {
                    using (PDMSEntities db = new PDMSEntities())
                    {
                        db.ProposalTypeInfoes.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ProposalTypeName).IsModified = true;
                        entry.Property(e => e.ProposalTypeDetails).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();

                        isTrue = true;
                        MaxCode = master.ProposalTypeCode;
                        MaxID = master.ProposalTypeID.ToString();

                        _adt.InsertAudit("frmProposalTypeInfo", "ProposalTypeInfo", IUMode, "", master.ProposalTypeID);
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