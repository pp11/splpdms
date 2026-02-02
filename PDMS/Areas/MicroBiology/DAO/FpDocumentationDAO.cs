using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class FpDocumentationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.MicroFpTestingMsts
                                      join pa in db.VW_ProductInfo on p.ProjectNo equals pa.ProjectNo
                                      join a in db.VW_MicroSamplingDuration on p.SamplingNo equals a.SamplingNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from s in db.MicroFpDocumentations where s.SamplingNo == p.SamplingNo select s.ProjectNo).Contains(p.ProjectNo)
                                      && r.EmployeeID == empId && p.ProjectNo == a.ProjectNo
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

        public bool InsertFpDocumentation(MicroFpDocumentation microFpDocumentation, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (microFpDocumentation != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        microFpDocumentation.DocumentedBy = empID;

                        obj.MicroFpDocumentations.Add(microFpDocumentation);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = microFpDocumentation.DocumentationID.ToString();

                        microFpDocumentation.DocumentationID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmFpDocumentation", "MicroFpDocumentation", IUMode, microFpDocumentation.ProjectNo, microFpDocumentation.DocumentationID);

                        var minDate = obj.MicroFpDocumentations.Where(x => x.ProjectNo == microFpDocumentation.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.MicroFpDocumentations
                                            where a.ProjectNo == microFpDocumentation.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.MicroFpDocumentations.Where(x => x.ProjectNo == microFpDocumentation.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var testingCount = (from a in obj.MicroFpTestingMsts
                                            where a.ProjectNo == microFpDocumentation.ProjectNo && a.EndDate != null
                                            select a.SamplingNo).Count();

                        var docCount = (from a in obj.MicroFpDocumentations
                                        where a.ProjectNo == microFpDocumentation.ProjectNo && a.EndDate != null
                                        select a.SamplingNo).Count();

                        var status = "No of Trial Tested:" + " " + testingCount + " ," + "No of documentation Complete : " + docCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpDocumentation.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpDocumentation.DocumentationID);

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

        public bool UpdateFpDocumentation(MicroFpDocumentation microFpDocumentation, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (microFpDocumentation != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroFpDocumentations.Attach(microFpDocumentation);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        microFpDocumentation.DocumentedBy = empID;
                        var entry = db.Entry(microFpDocumentation);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = microFpDocumentation.DocumentationID.ToString();

                        _adt.InsertAudit("frmFpDocumentation", "MicroFpDocumentation", IUMode, microFpDocumentation.ProjectNo, microFpDocumentation.DocumentationID);

                        var minDate = db.MicroFpDocumentations.Where(x => x.ProjectNo == microFpDocumentation.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.MicroFpDocumentations
                                            where a.ProjectNo == microFpDocumentation.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.MicroFpDocumentations.Where(x => x.ProjectNo == microFpDocumentation.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var testingCount = (from a in db.MicroFpTestingMsts
                                            where a.ProjectNo == microFpDocumentation.ProjectNo && a.EndDate != null
                                            select a.SamplingNo).Count();

                        var docCount = (from a in db.MicroFpDocumentations
                                        where a.ProjectNo == microFpDocumentation.ProjectNo && a.EndDate != null
                                        select a.SamplingNo).Count();

                        var status = "No of Trial Tested:" + " " + testingCount + " ," + "No of documentation Complete : " + docCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpDocumentation.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpDocumentation.DocumentationID);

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

        public object GetFpDocumentationList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var FpDocumentationList = (from a in db.MicroFpDocumentations
                                           join d in db.VW_ProductProposal on a.ProjectNo equals d.ProjectNo
                                           join c in db.VW_MicroSamplingDuration on a.SamplingNo equals c.SamplingNo
                                           join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                           where r.EmployeeID == empId && a.ProjectNo == c.ProjectNo
                                           orderby a.ProjectNo descending
                                           select new
                                           {
                                               a.DocumentationID,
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
                                               a.Remarks
                                           }).ToList();
                return FpDocumentationList;
            }
        }
    }
}