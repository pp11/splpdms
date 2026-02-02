using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace PDMS.Areas.Security.DAO
{
    public class MLConfDAO : ReturnData
    {
        public List<MLMng> GetMlList()
        {
            using (PDMSSecurityEntities db = new PDMSSecurityEntities())
            {
                var mlList = db.MLMngs.Select(x => x).ToList();
                return mlList;
            }
        }

        public bool InsertMlConf(MLConf mlConf)
        {
            if (mlConf != null)
            {
                using (PDMSSecurityEntities obj = new PDMSSecurityEntities())
                {
                    var dbchk = obj.MLConfs.FirstOrDefault(x => x.SM_ID == mlConf.SM_ID && x.Emp_ID == mlConf.Emp_ID && x.ML_ID == mlConf.ML_ID);

                    if (dbchk != null)
                    {
                        IUMode = "Unique";
                        return true;
                    }

                    try
                    {
                        IUMode = "I";

                        mlConf.SM_Url = mlConf.SM_Url.Split('/').Last();

                        obj.MLConfs.Add(mlConf);
                        obj.SaveChanges();
                        return true;
                    }
                    catch (Exception)
                    {
                        return false;
                    }
                }
            }
            return false;
        }

        public bool UpdateMlConf(MLConf mlConf)
        {
            if (mlConf != null)
            {
                try
                {
                    using (PDMSSecurityEntities db = new PDMSSecurityEntities())
                    {
                        db.MLConfs.Attach(mlConf);

                        var entry = db.Entry(mlConf);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.MH_ID).IsModified = true;
                        entry.Property(e => e.SM_ID).IsModified = true;
                        entry.Property(e => e.ML_ID).IsModified = true;
                        entry.Property(e => e.Dept_Code).IsModified = true;
                        entry.Property(e => e.Emp_ID).IsModified = true;
                        entry.Property(e => e.Act_Type).IsModified = true;

                        db.SaveChanges();

                        IUMode = "U";

                        return true;
                    }
                }
                catch
                {
                    return false;
                }
            }
            return false;
        }

        public bool DeleteMlConf(int id)
        {
            try
            {
                IUMode = "D";

                using (PDMSSecurityEntities db = new PDMSSecurityEntities())
                {
                    var delMl = (from t in db.MLConfs
                                 where t.ID == id
                                 select t).FirstOrDefault();
                    if (delMl != null)
                    {
                        db.MLConfs.Remove(delMl);
                        db.SaveChanges();

                        return true;
                    }
                }
            }
            catch
            {
                return false;
            }

            return false;
        }

        public object GetMlListBySubDeptUser(int smId, string deptCode)
        {
            try
            {
                using (PDMSSecurityEntities db = new PDMSSecurityEntities())
                {
                    var mlList = (from t in db.MLConfs
                                  join u in db.VW_Login on t.Emp_ID equals u.EmployeeID
                                  join sm in db.SecSMs on t.SM_ID equals sm.ID
                                  join ml in db.MLMngs on t.ML_ID equals ml.ID
                                  where t.SM_ID == smId && t.Dept_Code == deptCode
                                  select new
                                  {
                                      t.ID,
                                      t.MH_ID,
                                      t.SM_ID,
                                      t.Notify_For,
                                      sm.Nm,
                                      t.Dept_Code,
                                      u.DepartmentName,
                                      t.Emp_ID,
                                      ml.Mail_Body,
                                      ml.Mail_Sub,
                                      ml.ML_Name,
                                      u.EmployeeName,
                                      u.DesignationName
                                  }).ToList();

                    return mlList;
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                throw;
            }
        }
    }
}