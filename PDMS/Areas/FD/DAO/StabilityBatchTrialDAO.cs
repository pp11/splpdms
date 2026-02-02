using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class StabilityBatchTrialDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        //private int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.BatchTestResultMsts select c.ProjectNo).Contains(pa.ProjectNo)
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
                                      }
                    ).ToList();
                return allProjectList;
            }
        }

        public bool InsertStabilityBatchTrial(FDStabilityBatchTrial fDStabilityBatchTrial, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (fDStabilityBatchTrial != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDStabilityBatchTrial.TrialBy = empId;

                        int trialNo = (from a in obj.FDStabilityBatchTrials
                                       where a.ProjectNo == fDStabilityBatchTrial.ProjectNo
                                       select a.ProjectNo).Count();

                        fDStabilityBatchTrial.TrialNo = (trialNo + 1);

                        obj.FDStabilityBatchTrials.Add(fDStabilityBatchTrial);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDStabilityBatchTrial.FDStabilityBatchTrialID.ToString();
                        MaxCode = fDStabilityBatchTrial.TrialNo.ToString();

                        _adt.InsertAudit("frmStabilityBatchTrial", "FDStabilityBatchTrial", IUMode, fDStabilityBatchTrial.ProjectNo, fDStabilityBatchTrial.FDStabilityBatchTrialID);

                        var minDate = obj.FDStabilityBatchTrials.Where(x => x.ProjectNo == fDStabilityBatchTrial.ProjectNo).Min(s => s.StartDate);
                        var maxDate = obj.FDStabilityBatchTrials.Where(x => x.ProjectNo == fDStabilityBatchTrial.ProjectNo).Max(s => s.EndDate);

                        string status;

                        if (fDStabilityBatchTrial.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDStabilityBatchTrial.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId, fDStabilityBatchTrial.FDStabilityBatchTrialID);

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

        public bool UpdateStabilityBatchTrial(FDStabilityBatchTrial fDStabilityBatchTrial, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDStabilityBatchTrial != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDStabilityBatchTrials.Attach(fDStabilityBatchTrial);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDStabilityBatchTrial.TrialBy = empID;
                        var entry = db.Entry(fDStabilityBatchTrial);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDStabilityBatchTrial.FDStabilityBatchTrialID.ToString();

                        _adt.InsertAudit("frmStabilityBatchTrial", "FDStabilityBatchTrial", IUMode, fDStabilityBatchTrial.ProjectNo, fDStabilityBatchTrial.FDStabilityBatchTrialID);

                        var minDate = db.FDStabilityBatchTrials.Where(x => x.ProjectNo == fDStabilityBatchTrial.ProjectNo).Min(s => s.StartDate);
                        var maxDate = db.FDStabilityBatchTrials.Where(x => x.ProjectNo == fDStabilityBatchTrial.ProjectNo).Max(s => s.EndDate);

                        string status;

                        if (fDStabilityBatchTrial.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDStabilityBatchTrial.ProjectNo, "", formName, deptName, minDate, maxDate, status, empID, fDStabilityBatchTrial.FDStabilityBatchTrialID);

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

        public object GetStabilityBatchTrialList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var stabilityBatchTrialList = (from a in db.FDStabilityBatchTrials
                                               join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                               join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                               where r.EmployeeID == empId
                                               orderby a.ProjectNo descending, a.BatchNo
                                               select new
                                               {
                                                   a.FDStabilityBatchTrialID,
                                                   a.ProjectNo,
                                                   b.GenericStrength,
                                                   b.DosageForm,
                                                   b.DosageName,
                                                   b.Department,
                                                   b.TherapeuticName,
                                                   a.TrialNo,
                                                   a.BatchNo,
                                                   a.BatchSize,
                                                   a.StartDate,
                                                   a.EndDate,
                                                   a.Remarks
                                               }).ToList();
                return stabilityBatchTrialList;
            }
        }
    }
}