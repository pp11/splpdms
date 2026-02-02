using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class ProductionClearanceDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        
        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from a in db.VW_ProductInfo
                            join b in db.PMDMaterialRequisitions on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.ProductionClearances select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertData(ProductionClearance data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.ProductionClearances.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.ProdClearanceID.ToString();
                        _adt.InsertAudit("frmProductionClearance", "ProductionClearance", IUMode, data.ProjectNo, data.ProdClearanceID);
                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.ClearanceDate, data.ClearanceDate, "Complete", enteredBy, data.ProdClearanceID);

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

        public bool UpdateData(ProductionClearance data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.ProductionClearances.Attach(data);
                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ClearanceDate).IsModified = true;
                        entry.Property(e => e.CompleteDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.ProdClearanceID.ToString();
                        _adt.InsertAudit("frmProductionClearance", "ProductionClearance", IUMode, "", data.ProdClearanceID);

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.ClearanceDate, data.ClearanceDate, "Complete", enteredBy, data.ProdClearanceID);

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

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.ProductionClearances
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join x in db.ProductLaunchings on a.ProjectNo equals x.ProjectNo into leftJoin
                            from x in leftJoin.DefaultIfEmpty()
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                a.ClearanceDate,
                                a.CompleteDate,
                                a.Remarks,
                                a.ProdClearanceID,
                                LaunchingID = (int?)x.LaunchingID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}