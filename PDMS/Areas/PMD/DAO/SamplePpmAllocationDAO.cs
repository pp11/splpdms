using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class SamplePpmAllocationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.PMDPpmPrintings select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName
                                      }
                    ).ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public bool InsertSamplePpmAllocation(PMDSamplePpmAllocation pMDSamplePpmAllocation, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (pMDSamplePpmAllocation != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        pMDSamplePpmAllocation.AllocatedBy = empID;
                        obj.PMDSamplePpmAllocations.Add(pMDSamplePpmAllocation);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = pMDSamplePpmAllocation.SampleAllocationID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmSamplePpmAllocation", "PMDSamplePpmAllocation", IUMode, pMDSamplePpmAllocation.ProjectNo, pMDSamplePpmAllocation.SampleAllocationID);

                        var minDate = obj.PMDSamplePpmAllocations.Where(x => x.ProjectNo == pMDSamplePpmAllocation.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.PMDSamplePpmAllocations
                                            where a.ProjectNo == pMDSamplePpmAllocation.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.PMDSamplePpmAllocations.Where(x => x.ProjectNo == pMDSamplePpmAllocation.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;
                        string status = "";

                        var sampleCount = (from a in obj.PMDSamplePpmAllocations
                                           where a.ProjectNo == pMDSamplePpmAllocation.ProjectNo
                                           && a.EndDate != null && a.Type == "Sample"
                                           select a.ProjectNo).Count();

                        var PPMCount = (from a in obj.PMDSamplePpmAllocations
                                        where a.ProjectNo == pMDSamplePpmAllocation.ProjectNo
                                        && a.EndDate != null && a.Type == "PPM"
                                        select a.ProjectNo).Count();
                        if (sampleCount > 0 && PPMCount > 0)
                        {
                            status = "Both Sample & PPM Allocation Complete";
                        }
                        else if (sampleCount > 0 && PPMCount == 0)
                        {
                            status = "Sample Allocation Complete";
                        }
                        else if (PPMCount > 0 && sampleCount == 0)
                        {
                            status = "PPM Allocation Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(pMDSamplePpmAllocation.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, pMDSamplePpmAllocation.SampleAllocationID);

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

        public bool UpdateSamplePpmAllocation(PMDSamplePpmAllocation pMDSamplePpmAllocation, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (pMDSamplePpmAllocation != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDSamplePpmAllocations.Attach(pMDSamplePpmAllocation);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        pMDSamplePpmAllocation.AllocatedBy = empID;
                        var entry = db.Entry(pMDSamplePpmAllocation);

                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDSamplePpmAllocation.SampleAllocationID.ToString();

                        _adt.InsertAudit("frmSamplePpmAllocation", "PMDSamplePpmAllocation", IUMode, pMDSamplePpmAllocation.ProjectNo, pMDSamplePpmAllocation.SampleAllocationID);

                        var minDate = db.PMDSamplePpmAllocations.Where(x => x.ProjectNo == pMDSamplePpmAllocation.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.PMDSamplePpmAllocations
                                            where a.ProjectNo == pMDSamplePpmAllocation.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.PMDSamplePpmAllocations.Where(x => x.ProjectNo == pMDSamplePpmAllocation.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;
                        string status = "";

                        var sampleCount = (from a in db.PMDSamplePpmAllocations
                                           where a.ProjectNo == pMDSamplePpmAllocation.ProjectNo
                                           && a.EndDate != null && a.Type == "Sample"
                                           select a.ProjectNo).Count();

                        var PPMCount = (from a in db.PMDSamplePpmAllocations
                                        where a.ProjectNo == pMDSamplePpmAllocation.ProjectNo
                                        && a.EndDate != null && a.Type == "PPM"
                                        select a.ProjectNo).Count();
                        if (sampleCount > 0 && PPMCount > 0)
                        {
                            status = "Both Sample & PPM Allocation Complete";
                        }
                        else if (sampleCount > 0 && PPMCount == 0)
                        {
                            status = "Sample Allocation Complete";
                        }
                        else if (PPMCount > 0 && sampleCount == 0)
                        {
                            status = "PPM Allocation Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(pMDSamplePpmAllocation.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, pMDSamplePpmAllocation.SampleAllocationID);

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

        public object GetSamplePpmAllocationList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var SamplePpmAllocationList = (from a in db.PMDSamplePpmAllocations
                                               join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                               join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                               where r.EmployeeID == empId
                                               orderby a.ProjectNo descending
                                               select new
                                               {
                                                   a.SampleAllocationID,
                                                   a.ProjectNo,
                                                   b.GenericStrength,
                                                   b.DosageForm,
                                                   b.DosageName,
                                                   b.TherapeuticName,
                                                   a.Type,
                                                   a.StartDate,
                                                   a.EndDate,
                                                   a.Remarks
                                               }
                ).ToList().OrderByDescending(x => x.ProjectNo);
                return SamplePpmAllocationList;
            }
        }

        public string GetDuplicateTechData(string ProjectNo, string TechDataType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.PMDSamplePpmAllocations
                            where a.ProjectNo == ProjectNo
                            && a.Type == TechDataType
                            select a.ProjectNo).Count();

                string countTechDataType = slno.ToString();
                return countTechDataType;
            }
        }
    }
}