using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class FDBatchTestRequestDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForFDBatchTestRequest()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allproject = (from bt in db.FDBatchTrials
                                  join vb in db.VW_BatchTrialTestReqType on bt.ProjectNo equals vb.ProjectNo
                                  join vp in db.VW_ProductInfo on bt.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on bt.ProjectNo equals r.ProjectNo
                                  where !(from bts in db.FDBatchTestRequestMsts
                                          where vb.ProjectNo == bts.ProjectNo
    && vb.BatchNo == bts.BatchNo && vb.TrialNo == bts.TrialNo && vb.testReqType == bts.TestReqType
                                          select bts.ProjectNo).Contains(bt.ProjectNo)
                                  &&
                                  r.EmployeeID == empId && bt.TrialNo == vb.TrialNo && bt.BatchNo == vb.BatchNo
                                  select new
                                  {
                                      bt.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allproject;
            }
        }

        public object GetTrialInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allTrialNo = (from bt in db.FDBatchTrials.AsEnumerable()

                                  where bt.ProjectNo == projectNo
                                  select new
                                  {
                                      bt.TrialNo,
                                      bt.BatchNo,
                                      bt.BatchSize,
                                      TrialDuration = String.Join("-", string.Format("{0:dd/MM/yy}", bt.StartDate), string.Format("{0:dd/MM/yy}", bt.EndDate))
                                      //TrialDuration= bt.StartDate.ToString()+"-"+bt.EndDate.ToString()
                                      // StartDate = SqlFunctions.DateName("day", bt.StartDate) + "/" + SqlFunctions.DateName("month", bt.StartDate) + "/" + SqlFunctions.DateName("year", bt.StartDate),
                                      // EndDate = SqlFunctions.DateName("day", bt.EndDate) + "/" + SqlFunctions.DateName("month", bt.EndDate) + "/" + SqlFunctions.DateName("year", bt.EndDate)
                                      //TrialDuration = SqlFunctions.DateName("day", bt.StartDate) + "/" + SqlFunctions.DateName("month", bt.StartDate) + "/" + SqlFunctions.DateName("year", bt.StartDate)
                                      //+ "-"+ SqlFunctions.DateName("day", bt.EndDate) + "/" + SqlFunctions.DateName("month", bt.EndDate) + "/" + SqlFunctions.DateName("year", bt.EndDate)
                                  }).Distinct().ToList();
                return allTrialNo;
            }
        }

        public object GetTestInfoByTrialNo(string ProjectNo, string TrialNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //var allTrialNo = (from bt in db.FDBatchTrials
                //    where bt.TrialNo == TrialNo
                //                  select new
                //    {
                //        PhysicalTestStatus=bt.PhysicalTestStatus=="Yes" ? "PhysicalTestStatus":"",
                //        ChemicalTestStatus=bt.ChemicalTestStatus == "Yes" ? "ChemicalTestStatus" : "",
                //        MicrobiologicalTestStatus=bt.MicrobiologicalTestStatus == "Yes" ? "MicrobiologicalTestStatus" : "",

                //                  }).Distinct().ToList();
                try
                {
                    //var allTrialNo = db.Database.SqlQuery<string>(
                    //    "select TestType from FDBatchTrial Unpivot"
                    //    + "(Value for TestType in (PhysicalTestStatus, ChemicalTestStatus, MicrobiologicalTestStatus))"
                    //    + "u where TrialNo = '" + TrialNo + "' AND Value = 'YES'").ToList();
                    //return allTrialNo;
                    var allTrialNo = (from bt in db.VW_BatchTrialTestReqType
                                      where bt.TrialNo == TrialNo && bt.ProjectNo == ProjectNo
                                            && !(from btr in db.FDBatchTestRequestMsts
                                                 where bt.TrialNo == btr.TrialNo
                                                  && bt.ProjectNo == btr.ProjectNo
                                                 select btr.TestReqType).Contains(bt.testReqType)
                                      select new
                                      { bt.testReqType }).Distinct().ToList();
                    return allTrialNo;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public bool InsertOrUpdateFDBatchTestRequest(FDBatchTestRequestMst master, List<FDBatchTestRequestDtl> dtl, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        if (master.BatchTestReqMstID == 0)
                        {
                            string empID = HttpContext.Current.Session["empID"].ToString();
                            master.RequestBy = empID;
                            //int mxCode = obj.FDBatchTrials.Where(a => a.ProjectNo == master.ProjectNo).Select(s => s.ProjectNo).Count();
                            int mxCode = obj.FDBatchTestRequestMsts.Where(a => a.ProjectNo == master.ProjectNo).Select(s => s.ProjectNo).Count();
                            //master.TestReqNo = "TR/" + master.TestReqType.Substring(0, 3) + "/" + (mxCode + 1).ToString();
                            master.TestReqNo = "TR/" + master.ProjectNo + "/" + (mxCode + 1);
                            obj.FDBatchTestRequestMsts.Add(master);
                            obj.SaveChanges();

                            MaxID = master.BatchTestReqMstID.ToString();
                            MaxCode = master.TestReqNo;
                            //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                            var minDate = obj.FDBatchTestRequestMsts.Where(x => x.ProjectNo == master.ProjectNo).Min(s => s.TestReqDate);
                            var maxDate = obj.FDBatchTestRequestMsts.Where(x => x.ProjectNo == master.ProjectNo).Max(s => s.TestReqDate);
                            var enteredBy = empId.ToString();
                            var trialCount = (from a in obj.FDBatchTrials
                                              where a.ProjectNo == master.ProjectNo
                                              select a.TrialNo).Count();

                            var testReqCount = (from a in obj.FDBatchTestRequestMsts
                                                where a.ProjectNo == master.ProjectNo
                                                select a.TrialNo).Distinct().Count();

                            var status = "No of Trial : " + trialCount + ", " + "No of Test Request" + testReqCount;
                            _adt.InsertActivityStatus(master.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, master.BatchTestReqMstID);

                            _adt.InsertAudit("frmFDBatchTestRequest", "FDBatchTestRequestMst", IUMode, master.ProjectNo, master.BatchTestReqMstID);
                            isTrue = true;
                        }
                        else
                        {
                            obj.FDBatchTestRequestMsts.Attach(master);
                            IUMode = "U";
                            var entry = obj.Entry(master);
                            entry.State = EntityState.Modified;
                            entry.Property(e => e.UnitMeasure).IsModified = true;
                            entry.Property(e => e.SampleDetails).IsModified = true;
                            entry.Property(e => e.SampleQty).IsModified = true;
                            entry.Property(e => e.Remarks).IsModified = true;
                            entry.Property(e => e.RequestBy).IsModified = false;
                            entry.Property(e => e.TestReqType).IsModified = false;

                            obj.SaveChanges();

                            MaxID = master.BatchTestReqMstID.ToString();
                            MaxCode = master.TestReqNo;

                            _adt.InsertAudit("frmFDBatchTestRequest", "FDBatchTestRequestMst", IUMode, master.ProjectNo, master.BatchTestReqMstID);
                            var minDate = obj.FDBatchTestRequestMsts.Where(x => x.ProjectNo == master.ProjectNo).Min(s => s.TestReqDate);
                            var maxDate = obj.FDBatchTestRequestMsts.Where(x => x.ProjectNo == master.ProjectNo).Max(s => s.TestReqDate);
                            var enteredBy = empId.ToString();
                            var trialCount = (from a in obj.FDBatchTrials
                                              where a.ProjectNo == master.ProjectNo
                                              select a.TrialNo).Count();

                            var testReqCount = (from a in obj.FDBatchTestRequestMsts
                                                where a.ProjectNo == master.ProjectNo
                                                select a.TrialNo).Distinct().Count();

                            var status = "No of Trial : " + trialCount + ", " + "No of Test Request" + testReqCount;
                            _adt.InsertActivityStatus(master.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, master.BatchTestReqMstID);

                            isTrue = true;
                        }

                        if (isTrue)
                        {
                            using (PDMSEntities db = new PDMSEntities())
                            {
                                var x = (from y in db.FDBatchTestRequestDtls
                                         where y.BatchTestReqMstID == master.BatchTestReqMstID
                                         select y).ToList();
                                if (x.Count > 0)
                                {
                                    db.FDBatchTestRequestDtls.RemoveRange(x);
                                    db.SaveChanges();
                                }

                                if (dtl != null)
                                {
                                    foreach (var dtlValue in dtl)
                                    {
                                        dtlValue.BatchTestReqMstID = master.BatchTestReqMstID;

                                        db.FDBatchTestRequestDtls.Add(dtlValue);

                                        db.SaveChanges();
                                    }
                                }
                            }
                        }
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
                        else
                        {
                            return false;
                        }
                    }
                }
            }
            return isTrue;
        }

        public object GetFDBatchTestRequestList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allFDBatchTestRequest = (from btr in db.FDBatchTestRequestMsts.AsEnumerable()
                                             join bt in db.FDBatchTrials on btr.ProjectNo equals bt.ProjectNo
                                             join vp in db.VW_ProductProposal on bt.ProjectNo equals vp.ProjectNo
                                             join r in db.EmpProjectMappings on btr.ProjectNo equals r.ProjectNo
                                             where r.EmployeeID == empId && btr.TrialNo == bt.TrialNo && btr.BatchNo == bt.BatchNo
                                             select new
                                             {
                                                 btr.BatchTestReqMstID,
                                                 btr.ProjectNo,
                                                 btr.TestReqNo,
                                                 btr.TestReqDate,
                                                 testReqType = btr.TestReqType,
                                                 btr.TrialNo,
                                                 TrialDuration = String.Join("-", string.Format("{0:dd/MM/yy}", bt.StartDate), string.Format("{0:dd/MM/yy}", bt.EndDate)),
                                                 btr.BatchNo,
                                                 bt.BatchSize,
                                                 btr.SampleDetails,
                                                 btr.SampleQty,
                                                 btr.UnitMeasure,
                                                 btr.Remarks,
                                                 vp.GenericStrength,
                                                 vp.DosageName,
                                                 vp.Department
                                             }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allFDBatchTestRequest;
            }
        }

        public object GetFDBatchTestRequesDtl(string batchTestReqMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intBatchTestReqMstId = Convert.ToInt32(batchTestReqMstId);

                var allFdBatchTestRequestDtl = (from btr in db.FDBatchTestRequestDtls
                                                where btr.BatchTestReqMstID == intBatchTestReqMstId
                                                select new
                                                {
                                                    btr.SlNo,
                                                    btr.ParameterName
                                                }).Distinct().ToList();
                return allFdBatchTestRequestDtl;
            }
        }
    }
}