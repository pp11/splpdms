using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_V.DAO
{
    public class ValidationInitiationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from a in db.AdlValidationDocCollects select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertValidationInitiation(AdlValidationInitiateNumber adlValidationInitiateNumber, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";

            if (adlValidationInitiateNumber != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                        obj.AdlValidationInitiateNumbers.Add(adlValidationInitiateNumber);
                        obj.SaveChanges();

                        MaxID = adlValidationInitiateNumber.InitiateNumberID.ToString();

                        _adt.InsertAudit("frmValidationInitiation", "AdlValidationInitiateNumber", IUMode, adlValidationInitiateNumber.ProjectNo, adlValidationInitiateNumber.InitiateNumberID);

                        var minDate = obj.AdlValidationInitiateNumbers.Where(x => x.ProjectNo == adlValidationInitiateNumber.ProjectNo).Min(s => s.NoReceiveDate);
                        var maxDate = obj.AdlValidationInitiateNumbers.Where(x => x.ProjectNo == adlValidationInitiateNumber.ProjectNo).Max(s => s.NoReceiveDate);

                        int status2 = (from a in obj.AdlValidationInitiateNumbers
                                       where a.ProjectNo == adlValidationInitiateNumber.ProjectNo
                                       && a.TaskType == "Document"
                                       select a.InitiateNumberID).Count();

                        int status1 = (from a in obj.AdlValidationInitiateNumbers
                                       where a.ProjectNo == adlValidationInitiateNumber.ProjectNo
                                       && a.TaskType == "Logbook"
                                       select a.InitiateNumberID).Count();

                        var status = "";

                        if (adlValidationInitiateNumber.NoReceiveDate != null)
                        {
                            status = " Document Initiation : " + status2 + ", Logbook Initiation : " + status1;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlValidationInitiateNumber.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId.ToString(), adlValidationInitiateNumber.InitiateNumberID);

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

        public bool UpdateValidationInitiation(AdlValidationInitiateNumber adlValidationInitiateNumber, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            IUMode = "U";
            if (adlValidationInitiateNumber != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlValidationInitiateNumbers.Attach(adlValidationInitiateNumber);
                        var entry = db.Entry(adlValidationInitiateNumber);

                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.ProtocolNo).IsModified = true;
                        entry.Property(e => e.InitiationNo).IsModified = true;
                        entry.Property(e => e.NoReceiveDate).IsModified = true;
                        entry.Property(e => e.NoRequestDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlValidationInitiateNumber.InitiateNumberID.ToString();

                        _adt.InsertAudit("frmValidationInitiation", "AdlValidationInitiateNumber", IUMode, adlValidationInitiateNumber.ProjectNo, adlValidationInitiateNumber.InitiateNumberID);

                        var minDate = db.AdlValidationInitiateNumbers.Where(x => x.ProjectNo == adlValidationInitiateNumber.ProjectNo).Min(s => s.NoReceiveDate);
                        var maxDate = db.AdlValidationInitiateNumbers.Where(x => x.ProjectNo == adlValidationInitiateNumber.ProjectNo).Max(s => s.NoReceiveDate);

                        int status2 = (from a in db.AdlValidationInitiateNumbers
                                       where a.ProjectNo == adlValidationInitiateNumber.ProjectNo
                                       && a.TaskType == "Document"
                                       select a.InitiateNumberID).Count();

                        int status1 = (from a in db.AdlValidationInitiateNumbers
                                       where a.ProjectNo == adlValidationInitiateNumber.ProjectNo
                                       && a.TaskType == "Logbook"
                                       select a.InitiateNumberID).Count();

                        var status = "";

                        if (adlValidationInitiateNumber.NoReceiveDate != null)
                        {
                            status = " Document Initiation : " + status2 + ", Logbook Initiation : " + status1;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlValidationInitiateNumber.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId.ToString(), adlValidationInitiateNumber.InitiateNumberID);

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

        public object GetValidationInitiationList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var validationInitiationList = (from a in db.AdlValidationInitiateNumbers
                                                join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                                join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                                where r.EmployeeID == empId
                                                orderby a.ProjectNo descending
                                                select new
                                                {
                                                    a.InitiateNumberID,
                                                    a.ProjectNo,
                                                    b.GenericStrength,
                                                    b.DosageForm,
                                                    b.DosageName,
                                                    b.Department,
                                                    b.TherapeuticName,
                                                    a.ValidationType,
                                                    a.TaskType,
                                                    a.NoRequestDate,
                                                    a.NoReceiveDate,
                                                    a.ProtocolNo,
                                                    a.InitiationNo,
                                                    a.Remarks
                                                }).ToList();
                return validationInitiationList;
            }
        }
    }
}