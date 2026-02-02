using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class FDBatchTrialDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForFDBatchTrial()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from fp in db.FDPrototypeTrials
                                  join vp in db.VW_ProductInfo on fp.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on fp.ProjectNo equals r.ProjectNo
                                  where r.EmployeeID == empId
                                  select new
                                  {
                                      fp.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProject;
            }
        }

        public bool InsertOrUpdateFDBatchTrial(FDBatchTrial master, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        if (master.FDBatchTrialID == 0)
                        {
                            int mxCode = obj.FDBatchTrials.Where(a => a.ProjectNo == master.ProjectNo).Select(s => s.ProjectNo).Count();
                            //int mxId = mxCode ?? "0";
                            master.TrialNo = (mxCode + 1).ToString();
                            string empID = HttpContext.Current.Session["empID"].ToString();
                            master.TrialBy = empID;
                            obj.FDBatchTrials.Add(master);
                            obj.SaveChanges();
                            MaxID = master.FDBatchTrialID.ToString();
                            MaxCode = master.TrialNo;

                            _adt.InsertAudit("frmFDBatchTrial", "FDBatchTrial", IUMode, master.ProjectNo, master.FDBatchTrialID);

                            var enteredBy = empId.ToString();

                            var minDate = obj.FDBatchTrials.Where(x => x.ProjectNo == master.ProjectNo).Min(s => s.StartDate);
                            var maxDate = obj.FDBatchTrials.Where(x => x.ProjectNo == master.ProjectNo).Max(s => s.EndDate);

                            var trialCount = (from a in obj.FDBatchTrials
                                              where a.ProjectNo == master.ProjectNo
                                              select a.TrialNo).Count();

                            var status = "No of Batch Trial : " + trialCount;
                            _adt.InsertActivityStatus(master.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, master.FDBatchTrialID);

                            return true;
                        }
                        else
                        {
                            obj.FDBatchTrials.Attach(master);

                            var entry = obj.Entry(master);
                            entry.State = EntityState.Modified;

                            entry.Property(e => e.TrialNo).IsModified = false;
                            entry.Property(e => e.BatchNo).IsModified = true;
                            entry.Property(e => e.BatchSize).IsModified = true;
                            entry.Property(e => e.TrialDescription).IsModified = true;
                            entry.Property(e => e.ChemicalTestStatus).IsModified = true;
                            entry.Property(e => e.MicrobiologicalTestStatus).IsModified = true;
                            entry.Property(e => e.PhysicalTestStatus).IsModified = true;
                            entry.Property(e => e.Status).IsModified = true;
                            entry.Property(e => e.TrialBy).IsModified = false;

                            obj.SaveChanges();

                            MaxCode = master.TrialNo;
                            MaxID = master.FDBatchTrialID.ToString();

                            _adt.InsertAudit("frmFDBatchTrial", "FDBatchTrial", IUMode, master.ProjectNo, master.FDBatchTrialID);

                            var enteredBy = empId.ToString();

                            var minDate = obj.FDBatchTrials.Where(x => x.ProjectNo == master.ProjectNo).Min(s => s.StartDate);
                            var maxDate = obj.FDBatchTrials.Where(x => x.ProjectNo == master.ProjectNo).Max(s => s.EndDate);

                            var trialCount = (from a in obj.FDBatchTrials
                                              where a.ProjectNo == master.ProjectNo
                                              select a.TrialNo).Count();

                            var status = "No of Batch Trial : " + trialCount;
                            _adt.InsertActivityStatus(master.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, master.FDBatchTrialID);

                            return true;
                        }
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        else
                        {
                            return false;
                        }
                    }
                }
            }
            return false;
        }

        public object GetFDBatchTrialList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from fb in db.FDBatchTrials
                                  join vp in db.VW_ProductInfo on fb.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on fb.ProjectNo equals r.ProjectNo
                                  where r.EmployeeID == empId
                                  select new
                                  {
                                      fb.FDBatchTrialID,
                                      fb.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      fb.TrialNo,
                                      fb.BatchNo,
                                      fb.BatchSize,
                                      fb.StartDate,
                                      fb.EndDate,
                                      fb.TrialDescription,
                                      fb.PhysicalTestStatus,
                                      fb.ChemicalTestStatus,
                                      fb.MicrobiologicalTestStatus,
                                      fb.Status,
                                      fb.Remarks
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProject;
            }
        }

        ///report

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from vp in db.VW_ProductInfo
                            join u in db.FDBatchTrials on vp.ProjectNo equals u.ProjectNo
                            join pa in db.ProjectApprovalMsts on vp.ProjectNo equals pa.ProjectNo
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                            join e in db.EmpProjectMappings on u.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                vp.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.TherapeuticName,
                                vp.Department,
                                co.CompanyName,
                                cu.CompUnitName
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object FDBatchTrialHtryForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_FDBatchHtry
                             where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.CompUnitName,
                                 vr.BatchNo,
                                 vr.TrialNo,
                                 vr.TrialDuration,
                                 vr.TestReqType,
                                 vr.TestReqNo,
                                 vr.TestReqDate,
                                 vr.AnalysisDurationByADLFP,
                                 vr.Result,
                                 vr.MicroBiologySamplingStatus,
                                 vr.MicroBiologyTestReult
                             }).Distinct().ToList().OrderBy(x => x.BatchNo);

                return pList;
            }
        }
    }
}