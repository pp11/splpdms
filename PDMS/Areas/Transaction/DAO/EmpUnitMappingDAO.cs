using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class EmpUnitMappingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetEmpMappingList(int empID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var thList = (from t in db.EmployeeInfoes
                              from u in db.CompanyInfoes
                              from v in db.CompUnitInfoes
                              from x in db.EmpUnitMappings
                              where x.EmpID == empID
                                  && x.EmpID == t.EmployeeID
                                  && x.CompanyCode == u.CompanyCode
                                  && x.UnitCode == v.CompUnitCode
                              select new
                              {
                                  x.ID,
                                  t.EmployeeID,
                                  t.EmployeeName,
                                  u.CompanyCode,
                                  u.CompanyName,
                                  v.CompUnitCode,
                                  v.CompUnitName
                              }).ToList();

                return thList;
            }
        }

        public bool InsertEmpUnitMapping(EmpUnitMapping master)
        {
            IUMode = "I";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    int mxId = obj.EmpUnitMappings.Select(x => x.ID).DefaultIfEmpty(0).Max();
                    //var mxCode = obj.EmpUnitMappings.Max(s => s.);
                    //int mxId = Convert.ToInt32(mxCode ?? "0");
                    master.ID = (mxId + 1);

                    try
                    {
                        obj.EmpUnitMappings.Add(master);
                        obj.SaveChanges();

                        MaxCode = master.ID.ToString();
                        MaxID = master.ID.ToString();

                        _adt.InsertAudit("frmEmpUnitMapping", "EmpUnitMapping", IUMode, "", master.ID);
                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE") || ex.InnerException.InnerException.Message.ToUpper().Contains("DUPLICATE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }

            return false;
        }

        public bool DeleteEmpUnitMapping(int id)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    IUMode = "U";

                    var delMap = db.EmpUnitMappings.FirstOrDefault(x => x.ID == id);

                    db.EmpUnitMappings.Remove(delMap ?? throw new InvalidOperationException());
                    db.SaveChanges();

                    _adt.InsertAudit("frmEmpUnitMapping", "EmpUnitMapping", IUMode, "", id);
                    return true;
                }
                catch (Exception)
                {
                    // ignored
                }
            }
            return false;
        }
    }
}