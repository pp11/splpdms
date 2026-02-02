using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class FpSamplingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.MicroFpSpecStpPrepares
                                      join pa in db.VW_ProductInfo on p.ProjectNo equals pa.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      orderby p.ProjectNo descending
                                      select new
                                      {
                                          p.ProjectNo,
                                          ApprovedDate = pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department
                                      }
                    ).Distinct().ToList();
                return AllProjectList;
            }
        }

        public object GetTrialList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var TrialList = (from a in db.FDBatchTestRequestMsts.AsEnumerable()
                                 join b in db.FDBatchTrials on new
                                 {
                                     Key1 = a.ProjectNo,
                                     Key2 = a.BatchNo
                                 }
                                                             equals
                                                             new
                                                             {
                                                                 Key1 = b.ProjectNo,
                                                                 Key2 = b.BatchNo
                                                             }
                                 where a.ProjectNo == ProjectNo && a.TestReqType == "Microbiological"
                                 && !(from s in db.MicroFpSamplings where s.TestRequestNo == a.TestReqNo select s.TestRequestNo).Contains(a.TestReqNo)
                                 orderby a.ProjectNo descending
                                 select new
                                 {
                                     a.ProjectNo,
                                     a.TrialNo,
                                     TrialDuration = String.Join("-", string.Format("{0:dd/MM/yy}", b.StartDate), string.Format("{0:dd/MM/yy}", b.EndDate)),
                                     a.BatchNo,
                                     a.TestReqType,
                                     a.TestReqNo,
                                     a.TestReqDate
                                 }
                               ).Distinct().ToList();
                return TrialList;
            }
        }

        public bool InsertFpSampling(MicroFpSampling microFpSampling, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (microFpSampling != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        microFpSampling.SamplingBy = empID;

                        int samplingNo = (from a in obj.MicroFpSamplings
                                          where a.ProjectNo == microFpSampling.ProjectNo
                                          select a.ProjectNo).Count();

                        microFpSampling.SamplingNo = samplingNo + 1;

                        obj.MicroFpSamplings.Add(microFpSampling);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = microFpSampling.SamplingID.ToString();
                        MaxCode = microFpSampling.SamplingNo.ToString();

                        microFpSampling.SamplingID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmFpSampling", "MicroFpSampling", IUMode, microFpSampling.ProjectNo, microFpSampling.SamplingID);

                        var minDate = obj.MicroFpSamplings.Where(x => x.ProjectNo == microFpSampling.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.MicroFpSamplings
                                            where a.ProjectNo == microFpSampling.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.MicroFpSamplings.Where(x => x.ProjectNo == microFpSampling.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var testRequestCount = (from a in obj.FDBatchTestRequestMsts
                                                where a.ProjectNo == microFpSampling.ProjectNo
                                                && a.TestReqType == "Microbiological"
                                                select a.TestReqNo).Count();

                        var samplingCount = (from a in obj.MicroFpSamplings
                                             where a.ProjectNo == microFpSampling.ProjectNo
                                             && a.EndDate != null
                                             select a.TestRequestNo).Count();

                        var status = "No of Test Request Send:" + " " + testRequestCount + " ," + "No of Batch Analysis : " + samplingCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpSampling.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpSampling.SamplingID);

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

        public bool UpdateFpSampling(MicroFpSampling microFpSampling, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (microFpSampling != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroFpSamplings.Attach(microFpSampling);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        microFpSampling.SamplingBy = empID;
                        var entry = db.Entry(microFpSampling);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = microFpSampling.SamplingID.ToString();
                        MaxCode = microFpSampling.SamplingNo.ToString();

                        _adt.InsertAudit("frmFpSampling", "MicroFpSampling", IUMode, microFpSampling.ProjectNo, microFpSampling.SamplingID);

                        var minDate = db.MicroFpSamplings.Where(x => x.ProjectNo == microFpSampling.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.MicroFpSamplings
                                            where a.ProjectNo == microFpSampling.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.MicroFpSamplings.Where(x => x.ProjectNo == microFpSampling.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var testRequestCount = (from a in db.FDBatchTestRequestMsts
                                                where a.ProjectNo == microFpSampling.ProjectNo
                                                && a.TestReqType == "Microbiological"
                                                select a.TestReqNo).Count();

                        var samplingCount = (from a in db.MicroFpSamplings
                                             where a.ProjectNo == microFpSampling.ProjectNo && a.EndDate != null
                                             select a.TestRequestNo).Count();

                        var status = "No of Test Request Send:" + " " + testRequestCount + " ," + "No of batch Sampling : " + samplingCount;

                        var enteredBy = empID;

                        _adt.InsertActivityStatus(microFpSampling.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpSampling.SamplingID);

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

        public object GetFpSamplingList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var FpSamplingList = (from a in db.MicroFpSamplings/*.AsEnumerable()*/
                                      join d in db.VW_ProductInfo on a.ProjectNo equals d.ProjectNo
                                      join c in db.VW_ProjectTrialDuration on a.TestRequestNo equals c.TestReqNo
                                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      orderby a.ProjectNo descending
                                      select new
                                      {
                                          a.SamplingID,
                                          a.SamplingNo,
                                          a.SamplingReceiveDate,
                                          a.ProjectNo,
                                          d.GenericStrength,
                                          d.DosageName,
                                          d.TherapeuticName,
                                          d.Department,
                                          a.TrialNo,
                                          c.TrialDuration,
                                          a.BatchNo,
                                          a.TestRequestNo,
                                          c.TestReqDate,
                                          a.StartDate,
                                          a.EndDate,
                                          a.Remarks
                                      }).ToList();
                return FpSamplingList;
            }
        }
    }
}