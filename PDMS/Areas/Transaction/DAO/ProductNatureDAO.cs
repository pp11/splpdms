using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class ProductNatureDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProductNatureList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var productNatureList = db.ProductNatures.Select(x => x).OrderBy(x => x.ProductNatureName).ToList();
                return productNatureList;
            }
        }

        public List<ProductNature> GetActiveNatureOfProductList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dptList = db.ProductNatures.Where(f => f.Status == "Active").Select(x => x).OrderBy(x => x.ProductNatureName).ToList();
                return dptList;
            }
        }

        public bool InsertProductNature(ProductNature master)
        {
            bool isTrue = false;
            IUMode = "I";
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //int mxId = obj.ProductNatures.Select(x => x.ProductNatureID).Count();
                        var mxCode = obj.ProductNatures.Max(s => s.ProductNatureCode);
                        int mxId = Convert.ToInt32(mxCode ?? "0");
                        master.ProductNatureCode = (mxId + 1).ToString("0000");
                        obj.ProductNatures.Add(master);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = master.ProductNatureCode;
                        MaxID = master.ProductNatureID.ToString();

                        _adt.InsertAudit("frmProductNature", "ProductNature", IUMode, "", master.ProductNatureID);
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

        public bool UpdateProductNature(ProductNature master)
        {
            bool isTrue = false;
            IUMode = "U";
            if (master != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.ProductNatures.Attach(master);

                        var entry = db.Entry(master);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ProductNatureName).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxCode = master.ProductNatureCode;
                        MaxID = master.ProductNatureID.ToString();

                        _adt.InsertAudit("frmProductNature", "ProductNature", IUMode, "", master.ProductNatureID);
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