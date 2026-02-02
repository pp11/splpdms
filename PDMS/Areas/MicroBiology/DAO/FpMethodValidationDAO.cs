using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class FpMethodValidationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.MicroFpMethodFinalizes
                                      join pa in db.VW_ProductInfo on p.ProjectNo equals pa.ProjectNo
                                      join a in db.VW_MicroSamplingDuration on p.SamplingNo equals a.SamplingNo
                                      join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                                      where !(from s in db.MicroFpMethodValidations where s.SamplingNo == p.SamplingNo select s.ProjectNo).Contains(p.ProjectNo)
                                      && r.EmployeeID == empId && p.FinalizeStatus == "Approved"
                                      && p.ProjectNo == a.ProjectNo
                                      orderby p.ProjectNo descending
                                      select new
                                      {
                                          p.ProjectNo,
                                          ApprovedDate = pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department,
                                          p.SamplingNo,
                                          a.SamplingDuration,
                                          p.TrialNo,
                                          p.BatchNo
                                      }
                    ).Distinct().ToList();
                return AllProjectList;
            }
        }

        public bool InsertFpMethodValidation(MicroFpMethodValidation microFpMethodValidation, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (microFpMethodValidation != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        int approvedBy = Convert.ToInt32(empID);
                        microFpMethodValidation.ValidatedBy = empID;

                        int validationNo = (from a in obj.MicroFpMethodValidations
                                            where a.ProjectNo == microFpMethodValidation.ProjectNo
                                            select a.ProjectNo).Count();

                        microFpMethodValidation.ValidationNo = validationNo + 1;

                        obj.MicroFpMethodValidations.Add(microFpMethodValidation);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = microFpMethodValidation.ValidationID.ToString();
                        MaxCode = microFpMethodValidation.ValidationNo.ToString();

                        microFpMethodValidation.ValidationID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmFpMethodValidation", "MicroFpMethodValidation", IUMode, microFpMethodValidation.ProjectNo, microFpMethodValidation.ValidationID);

                        var minDate = obj.MicroFpMethodValidations.Where(x => x.ProjectNo == microFpMethodValidation.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.MicroFpMethodValidations
                                            where a.ProjectNo == microFpMethodValidation.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.MicroFpMethodValidations.Where(x => x.ProjectNo == microFpMethodValidation.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var finalizeCount = (from a in obj.MicroFpMethodFinalizes
                                             where a.ProjectNo == microFpMethodValidation.ProjectNo && a.EndDate != null
                                             && a.FinalizeStatus == "Approved"
                                             select a.SamplingNo).Count();

                        var validationCount = (from a in obj.MicroFpMethodValidations
                                               where a.ProjectNo == microFpMethodValidation.ProjectNo && a.EndDate != null
                                               && a.ValidationStatus == "Validate"
                                               select a.SamplingNo).Count();

                        var status = "No of Trial finalize:" + " " + finalizeCount + " ," + "No of Validation done : " + validationCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpMethodValidation.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpMethodValidation.ValidationID);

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

        public bool UpdateFpMethodValidation(MicroFpMethodValidation microFpMethodValidation, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (microFpMethodValidation != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroFpMethodValidations.Attach(microFpMethodValidation);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        int approvedBy = Convert.ToInt32(empID);
                        microFpMethodValidation.ValidatedBy = empID;

                        var entry = db.Entry(microFpMethodValidation);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ValidationStatus).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = microFpMethodValidation.ValidationID.ToString();
                        MaxCode = microFpMethodValidation.ValidationNo.ToString();

                        _adt.InsertAudit("frmFpMethodValidation", "MicroFpMethodValidation", IUMode, microFpMethodValidation.ProjectNo, microFpMethodValidation.ValidationID);

                        var minDate = db.MicroFpMethodValidations.Where(x => x.ProjectNo == microFpMethodValidation.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.MicroFpMethodValidations
                                            where a.ProjectNo == microFpMethodValidation.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.MicroFpMethodValidations.Where(x => x.ProjectNo == microFpMethodValidation.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var finalizeCount = (from a in db.MicroFpMethodFinalizes
                                             where a.ProjectNo == microFpMethodValidation.ProjectNo && a.EndDate != null
                                             && a.FinalizeStatus == "Approved"
                                             select a.SamplingNo).Count();

                        var validationCount = (from a in db.MicroFpMethodValidations
                                               where a.ProjectNo == microFpMethodValidation.ProjectNo && a.EndDate != null
                                               && a.ValidationStatus == "Validate"
                                               select a.SamplingNo).Count();

                        var status = "No of Trial finalize:" + " " + finalizeCount + " ," + "No of Validation done : " + validationCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpMethodValidation.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpMethodValidation.ValidationID);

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

        public object GetFpMethodValidationList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var FpMethodValidationList = (from a in db.MicroFpMethodValidations.AsEnumerable()
                                              join d in db.VW_ProductProposal on a.ProjectNo equals d.ProjectNo
                                              join c in db.VW_MicroSamplingDuration on a.SamplingNo equals c.SamplingNo
                                              join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                              where r.EmployeeID == empId && a.ProjectNo == c.ProjectNo
                                              orderby a.ProjectNo, a.ValidationNo descending
                                              select new
                                              {
                                                  a.ValidationID,
                                                  a.ValidationNo,
                                                  a.ProjectNo,
                                                  d.GenericStrength,
                                                  d.DosageName,
                                                  d.TherapeuticName,
                                                  a.TrialNo,
                                                  a.BatchNo,
                                                  a.SamplingNo,
                                                  c.SamplingDuration,
                                                  a.StartDate,
                                                  a.EndDate,
                                                  a.ValidationStatus,
                                                  a.Remarks
                                              }).ToList();
                return FpMethodValidationList;
            }
        }
    }
}