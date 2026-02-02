using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class FpMethodFinalizeDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.MicroFpDocumentations
                                      join pa in db.VW_ProductInfo on p.ProjectNo equals pa.ProjectNo
                                      join a in db.VW_MicroSamplingDuration on p.SamplingNo equals a.SamplingNo
                                      join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                                      where !(from s in db.MicroFpMethodFinalizes where s.SamplingNo == p.SamplingNo select s.ProjectNo).Contains(p.ProjectNo)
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

        public bool InsertFpMethodFinalize(MicroFpMethodFinalize microFpMethodFinalize, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (microFpMethodFinalize != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        int approvedBy = Convert.ToInt32(empID);
                        microFpMethodFinalize.FinalizeBy = empID;

                        if (microFpMethodFinalize.FinalizeStatus == "Approved")
                        {
                            microFpMethodFinalize.ApprovedBy = approvedBy;
                            microFpMethodFinalize.ApprovedDate = DateTime.Now;
                        }

                        obj.MicroFpMethodFinalizes.Add(microFpMethodFinalize);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = microFpMethodFinalize.FinalizeID.ToString();

                        microFpMethodFinalize.FinalizeID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmFpMethodFinalize", "MicroFpMethodFinalize", IUMode, microFpMethodFinalize.ProjectNo, microFpMethodFinalize.FinalizeID);

                        var minDate = obj.MicroFpMethodFinalizes.Where(x => x.ProjectNo == microFpMethodFinalize.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.MicroFpMethodFinalizes
                                            where a.ProjectNo == microFpMethodFinalize.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.MicroFpMethodFinalizes.Where(x => x.ProjectNo == microFpMethodFinalize.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var docCount = (from a in obj.MicroFpDocumentations
                                        where a.ProjectNo == microFpMethodFinalize.ProjectNo && a.EndDate != null
                                        select a.SamplingNo).Count();

                        var finalizeCount = (from a in obj.MicroFpMethodFinalizes
                                             where a.ProjectNo == microFpMethodFinalize.ProjectNo && a.EndDate != null
                                             && a.FinalizeStatus == "Approved"
                                             select a.SamplingNo).Count();

                        var status = "No of Trial Documented:" + " " + docCount + " ," + "No of Finalize done : " + finalizeCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpMethodFinalize.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpMethodFinalize.FinalizeID);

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

        public bool UpdateFpMethodFinalize(MicroFpMethodFinalize microFpMethodFinalize, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (microFpMethodFinalize != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroFpMethodFinalizes.Attach(microFpMethodFinalize);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        int approvedBy = Convert.ToInt32(empID);
                        microFpMethodFinalize.FinalizeBy = empID;

                        if (microFpMethodFinalize.FinalizeStatus == "Approved")
                        {
                            microFpMethodFinalize.ApprovedBy = approvedBy;
                            microFpMethodFinalize.ApprovedDate = DateTime.Now;
                        }
                        var entry = db.Entry(microFpMethodFinalize);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.TransferDate).IsModified = true;
                        entry.Property(e => e.ApprovedBy).IsModified = true;
                        entry.Property(e => e.ApprovedDate).IsModified = true;
                        entry.Property(e => e.FinalizeStatus).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = microFpMethodFinalize.FinalizeID.ToString();

                        _adt.InsertAudit("frmFpMethodFinalize", "MicroFpMethodFinalize", IUMode, microFpMethodFinalize.ProjectNo, microFpMethodFinalize.FinalizeID);

                        var minDate = db.MicroFpMethodFinalizes.Where(x => x.ProjectNo == microFpMethodFinalize.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.MicroFpMethodFinalizes
                                            where a.ProjectNo == microFpMethodFinalize.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.MicroFpMethodFinalizes.Where(x => x.ProjectNo == microFpMethodFinalize.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var docCount = (from a in db.MicroFpDocumentations
                                        where a.ProjectNo == microFpMethodFinalize.ProjectNo && a.EndDate != null
                                        select a.SamplingNo).Count();

                        var finalizeCount = (from a in db.MicroFpMethodFinalizes
                                             where a.ProjectNo == microFpMethodFinalize.ProjectNo && a.EndDate != null
                                             && a.FinalizeStatus == "Approved"
                                             select a.SamplingNo).Count();

                        var status = "No of Trial Documented:" + " " + docCount + " ," + "No of Finalize done : " + finalizeCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpMethodFinalize.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpMethodFinalize.FinalizeID);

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

        public object GetFpMethodFinalizeList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var FpMethodFinalizeList = (from a in db.MicroFpMethodFinalizes
                                            join d in db.VW_ProductProposal on a.ProjectNo equals d.ProjectNo
                                            join c in db.VW_MicroSamplingDuration on a.SamplingNo equals c.SamplingNo
                                            join e in db.EmployeeInfoes on a.ApprovedBy equals e.EmployeeID into empName
                                            from e in empName.DefaultIfEmpty()
                                            join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                            where r.EmployeeID == empId && a.ProjectNo == c.ProjectNo
                                            orderby a.ProjectNo descending
                                            select new
                                            {
                                                a.FinalizeID,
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
                                                a.TransferDate,
                                                a.FinalizeStatus,
                                                a.ApprovedBy,
                                                a.ApprovedDate,
                                                a.Remarks,
                                                e.EmployeeName
                                            }).ToList();
                return FpMethodFinalizeList;
            }
        }
    }
}