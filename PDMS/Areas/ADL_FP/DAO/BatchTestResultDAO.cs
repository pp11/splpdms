using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class BatchTestResultDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForBatchTestResult()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allproject = (from btr in db.FDBatchTestRequestMsts
                                  join vp in db.VW_ProductProposal on btr.ProjectNo equals vp.ProjectNo

                                  where !(from bt in db.BatchTestResultMsts select bt.TestReqNo).Contains(btr.TestReqNo)
                                  && btr.TestReqType != "Microbiological"
                                  select new
                                  {
                                      btr.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList();
                return allproject;
            }
        }

        public object GetTrialRequestInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allTrialNo = (from btr in db.FDBatchTestRequestMsts
                                  join bt in db.FDBatchTrials on btr.TrialNo equals bt.TrialNo
                                  where btr.ProjectNo == projectNo && btr.TestReqType != "Microbiological"
                                  && !(from btm in db.BatchTestResultMsts select btm.TestReqNo).Contains(btr.TestReqNo)
                                  && btr.ProjectNo == bt.ProjectNo && btr.BatchNo == bt.BatchNo
                                  select new
                                  {
                                      btr.BatchTestReqMstID,
                                      btr.TestReqNo,
                                      btr.TestReqDate,
                                      btr.TestReqType,
                                      btr.TrialNo,
                                      btr.BatchNo,
                                      bt.BatchSize,
                                      btr.SampleDetails,
                                      btr.SampleQty,
                                      btr.Remarks
                                  }).Distinct().ToList();
                return allTrialNo;
            }
        }

        public object GetTestParamInfoByTestReqNo(string testReqNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allTrialNo = (from btr in db.FDBatchTestRequestMsts
                                  join btrd in db.FDBatchTestRequestDtls on btr.BatchTestReqMstID equals btrd.BatchTestReqMstID

                                  where btr.TestReqNo == testReqNo && btr.TestReqType != "Microbiological"
                                  select new
                                  {
                                      btrd.SlNo,
                                      btrd.ParameterName
                                  }).Distinct().ToList();
                return allTrialNo;
            }
        }

        public bool InsertOrUpdateBatchTestResult(BatchTestResultMst master, List<BatchTestResultDtl> dtl, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (master != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        if (master.BatchTestResultMstID == 0)
                        {
                            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                            master.PreparedBy = empId;
                            master.DepartmentCode = departmentCode;
                            obj.BatchTestResultMsts.Add(master);
                            obj.SaveChanges();
                            MaxID = master.BatchTestResultMstID.ToString();
                            MaxCode = master.TestReqNo;
                            //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                            _adt.InsertAudit("frmBatchTestResult", "BatchTestResultMst", IUMode, master.ProjectNo, master.BatchTestResultMstID);

                            isTrue = true;
                        }
                        else
                        {
                            obj.BatchTestResultMsts.Attach(master);

                            var entry = obj.Entry(master);
                            entry.State = EntityState.Modified;
                            entry.Property(e => e.ProjectNo).IsModified = true;
                            entry.Property(e => e.TestReqNo).IsModified = true;
                            entry.Property(e => e.Startdate).IsModified = true;
                            entry.Property(e => e.EndDate).IsModified = true;
                            entry.Property(e => e.Remarks).IsModified = true;
                            entry.Property(e => e.PreparedBy).IsModified = false;
                            entry.Property(e => e.TestReqType).IsModified = false;
                            entry.Property(e => e.TestReqDate).IsModified = false;
                            entry.Property(e => e.DepartmentCode).IsModified = false;

                            obj.SaveChanges();

                            MaxID = master.BatchTestResultMstID.ToString();
                            MaxCode = master.TestReqNo;

                            _adt.InsertAudit("frmBatchTestResult", "BatchTestResultMst", IUMode, master.ProjectNo, master.BatchTestResultMstID);
                            isTrue = true;
                        }

                        if (isTrue)
                        {
                            using (PDMSEntities db = new PDMSEntities())
                            {
                                var x = (from y in db.BatchTestResultDtls
                                         where y.BatchTestResultMstID == master.BatchTestResultMstID
                                         select y).ToList();
                                if (x.Count > 0)
                                {
                                    db.BatchTestResultDtls.RemoveRange(x);
                                    db.SaveChanges();
                                }

                                if (dtl != null)
                                {
                                    foreach (var dtlValue in dtl)
                                    {
                                        dtlValue.BatchTestResultMstID = master.BatchTestResultMstID;

                                        db.BatchTestResultDtls.Add(dtlValue);

                                        db.SaveChanges();
                                    }
                                }
                            }
                        }
                        var minDate = obj.BatchTestResultMsts.Where(x => x.ProjectNo == master.ProjectNo).Min(s => s.Startdate);

                        var endDateCount = (from a in obj.BatchTestResultMsts
                                            where a.ProjectNo == master.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.BatchTestResultMsts.Where(x => x.ProjectNo == master.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var testRequestCount = (from a in obj.FDBatchTestRequestMsts
                                                where a.ProjectNo == master.ProjectNo
                                                && a.TestReqType != "Microbiological"
                                                select a.TestReqNo).Count();

                        var batchAnalysisCount = (from a in obj.BatchTestResultMsts
                                                  where a.ProjectNo == master.ProjectNo
                                                  && a.TestReqType != "Microbiological"
                                                  select a.TestReqNo).Count();

                        var status = "No of Test Request Send:" + " " + testRequestCount + " " + "No of Batch Analysis : " + batchAnalysisCount;

                        var enteredBy = empId;

                        _adt.InsertActivityStatus(master.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, master.BatchTestResultMstID);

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
                        return false;
                    }
                }
            }
            return isTrue;
        }

        public object GetBatchTestResultList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allTrialNo = (from btr in db.BatchTestResultMsts
                                  join vp in db.VW_ProductProposal on btr.ProjectNo equals vp.ProjectNo
                                  join bt in db.FDBatchTrials on btr.TrialNo equals bt.TrialNo
                                  join btrm in db.FDBatchTestRequestMsts on btr.TestReqNo equals btrm.TestReqNo
                                  where btr.ProjectNo==bt.ProjectNo

                                  select new
                                  {
                                      btr.BatchTestResultMstID,
                                      btr.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      btrm.BatchTestReqMstID,
                                      btr.TestReqNo,
                                      btr.TestReqDate,
                                      btr.TestReqType,
                                      btr.TrialNo,
                                      btr.BatchNo,
                                      bt.BatchSize,
                                      btr.Startdate,
                                      btr.EndDate,
                                      btrm.SampleDetails,
                                      btrm.SampleQty,
                                      RemarksBatchTestReq = btrm.Remarks,
                                      btr.Status,
                                      btr.Remarks
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allTrialNo;
            }
        }

        public object GetTestParamDtl(string batchTestResultMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intBatchTestResultMstId = Convert.ToInt32(batchTestResultMstId);
                var allTestParam = (from btr in db.BatchTestResultDtls
                                    where btr.BatchTestResultMstID == intBatchTestResultMstId

                                    select new
                                    {
                                        btr.SlNo,
                                        btr.ParameterName,
                                        btr.ActualResult,
                                        btr.ExpectedResult
                                    }).Distinct().ToList();
                return allTestParam;
            }
        }
    }
}