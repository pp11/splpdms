using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class InformPPICDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
       
        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.PoPvBatchDetails select c.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.FDInformPPICs select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.Department,
                                          pa.TherapeuticName
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertInformPPIC(FDInformPPIC fDInformPPIC, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (fDInformPPIC != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDInformPPIC.InformedBy = empID;
                        obj.FDInformPPICs.Add(fDInformPPIC);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDInformPPIC.FdInformedPpicID.ToString();

                        _adt.InsertAudit("frmInformPPIC", "FDInformPPIC", IUMode, fDInformPPIC.ProjectNo, fDInformPPIC.FdInformedPpicID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;
                        _adt.InsertActivityStatus(fDInformPPIC.ProjectNo, "", formName, deptName, enteredate, enteredate, "Complete", enteredBy, fDInformPPIC.FdInformedPpicID);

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

        public bool UpdateInformPPIC(FDInformPPIC fDInformPPIC, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDInformPPIC != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDInformPPICs.Attach(fDInformPPIC);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDInformPPIC.InformedBy = empID;
                        var entry = db.Entry(fDInformPPIC);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.InformedDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDInformPPIC.FdInformedPpicID.ToString();

                        _adt.InsertAudit("frmInformPPIC", "FDInformPPIC", IUMode, fDInformPPIC.ProjectNo, fDInformPPIC.FdInformedPpicID);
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

        public object GetInformPPICList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var InformPPICList = (from a in db.FDInformPPICs
                                      join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      orderby a.ProjectNo descending
                                      select new
                                      {
                                          a.FdInformedPpicID,
                                          a.ProjectNo,
                                          b.GenericStrength,
                                          b.DosageForm,
                                          b.DosageName,
                                          b.TherapeuticName,
                                          b.Department,
                                          a.InformedDate,
                                          a.Remarks
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return InformPPICList;
            }
        }
    }
}