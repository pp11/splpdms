using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class OtherCompanyDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public bool InsertCompanyInfo(PharmaCompanyInfo company)
        {
            bool isTrue = false;
            IUMode = "I";

            if (company != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.CompanyInfoes.Select(x => x.CompanyID).Count();
                        var mxCode = obj.PharmaCompanyInfoes.Max(s => s.CompanyCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        company.CompanyCode = (mxId + 1).ToString("0000");
                        obj.PharmaCompanyInfoes.Add(company);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = company.CompanyCode;
                        MaxID = company.CompanyID.ToString();

                        _adt.InsertAudit("frmOtherCompanyInfo", "PharmaCompanyInfo", IUMode, "", company.CompanyID);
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

        public bool UpdateCompanyInfo(PharmaCompanyInfo company)
        {
            IUMode = "U";
            if (company != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PharmaCompanyInfoes.Attach(company);

                        var entry = db.Entry(company);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.CompanyCode).IsModified = false;
                        entry.Property(e => e.CompanyName).IsModified = true;
                        entry.Property(e => e.Address).IsModified = true;
                        entry.Property(e => e.CompType).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();

                        MaxCode = company.CompanyCode;
                        MaxID = company.CompanyID.ToString();

                        _adt.InsertAudit("frmOtherCompanyInfo", "PharmaCompanyInfo", IUMode, "", company.CompanyID);
                        return true;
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

        public object GetOtherCompanyList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var companyList = db.PharmaCompanyInfoes.Select(x => x).OrderBy(x => x.CompanyName).ToList();
                return companyList;
            }
        }

        public object GetOtherCompanyListByType(string compType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var companyList = db.PharmaCompanyInfoes.Where(x=> x.CompType == compType && x.Status == "Active").Select(x => x).OrderBy(x => x.CompanyName).ToList();
                return companyList;
            }
        }


    }
}