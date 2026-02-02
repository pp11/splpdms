using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class FpTestingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.VW_MicroSamplingDuration
                                      join pa in db.VW_ProductInfo on p.ProjectNo equals pa.ProjectNo
                                      join a in db.VW_ProjectTrialDuration on p.TestRequestNo equals a.TestReqNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from s in db.MicroFpTestingMsts where s.SamplingNo == p.SamplingNo select s.ProjectNo).Contains(p.ProjectNo)
                                      && r.EmployeeID == empId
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
                                          p.SamplingDuration,  //SamplingDuration = String.Join("-", string.Format("{0:dd/MM/yy}", p.StartDate), string.Format("{0:dd/MM/yy}", p.EndDate)),
                                          p.TrialNo,
                                          p.BatchNo,
                                          p.TestRequestNo,
                                          a.TestReqDate
                                      }
                    ).Distinct().ToList();

                return AllProjectList;
            }
        }

        public bool SaveFpTesting(MicroFpTestingMst mst, List<MicroFpTestingDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.TestMstID == 0)
                    {
                        mst.TestedBy = userId.ToString();
                        db.MicroFpTestingMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.MicroFpTestingMsts.Where(w => w.TestMstID == mst.TestMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                            item.StartDate = mst.StartDate;
                            item.EndDate = mst.EndDate;
                        }
                        db.SaveChanges();
                    }

                    MaxID = mst.TestMstID.ToString();
                    _adt.InsertAudit("frmFpTesting", "MicroFpTestingMst", IUMode, mst.ProjectNo, mst.TestMstID);

                    var minDate = db.MicroFpTestingMsts.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.StartDate);

                    var endDateCount = (from a in db.MicroFpTestingMsts
                                        where a.ProjectNo == mst.ProjectNo
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                    DateTime? mDate;
                    if (endDateCount > 0)
                    {
                        mDate = db.MicroFpTestingMsts.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.EndDate);
                    }
                    else
                    {
                        mDate = null;
                    }

                    var samplingCount = (from a in db.MicroFpSamplings
                                         where a.ProjectNo == mst.ProjectNo && a.EndDate != null
                                         select a.SamplingNo).Count();

                    var testingCount = (from a in db.MicroFpTestingMsts
                                        where a.ProjectNo == mst.ProjectNo && a.EndDate != null
                                        select a.SamplingNo).Count();

                    var status = "No of Test Request Sampled:" + " " + samplingCount + " ," + "No of Batch tested : " + testingCount;

                    var enteredBy = userId.ToString();

                    _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, mst.TestMstID);
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return false;
                    }
                }
                try
                {
                    var del = (from y in db.MicroFpTestingDtls
                               where y.TestMstID == mst.TestMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.MicroFpTestingDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.TestMstID = mst.TestMstID;

                            db.MicroFpTestingDtls.Add(fdDtl);
                            db.SaveChanges();

                            _adt.InsertAudit("frmFpTesting", "MicroFpTestingDtl", IUMode, mst.ProjectNo, fdDtl.TestDtlID);
                        }
                    }
                    else
                    {
                        return false;
                    }
                }
                catch
                {
                    // ignored
                }
            }
            return true;
        }

        public object GetFpTestingMstList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var MstList = (from m in db.MicroFpTestingMsts
                               join p in db.VW_ProductInfo on m.ProjectNo equals p.ProjectNo
                               join q in db.VW_MicroSamplingDuration on m.SamplingNo equals q.SamplingNo
                               join a in db.VW_ProjectTrialDuration on q.TestRequestNo equals a.TestReqNo
                               join r in db.EmpProjectMappings on m.ProjectNo equals r.ProjectNo
                               where r.EmployeeID == empId && m.ProjectNo == q.ProjectNo
                               orderby m.ProjectNo descending
                               select new
                               {
                                   m.TestMstID,
                                   m.ProjectNo,
                                   p.GenericStrength,
                                   p.Department,
                                   TherapeuticClass = p.TherapeuticName,
                                   DosageForm = p.DosageName,
                                   m.BatchNo,
                                   m.TrialNo,
                                   m.SamplingNo,
                                   q.SamplingDuration,
                                   m.StartDate,
                                   m.EndDate,
                                   q.TestRequestNo,
                                   a.TestReqDate,
                                   m.Remarks,
                               }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return MstList;
            }
        }

        public object GetFpTestingDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from m in db.MicroFpTestingMsts
                               join d in db.MicroFpTestingDtls on m.TestMstID equals d.TestMstID
                               where m.TestMstID == mstId
                               select new
                               {
                                   d.TestMstID,
                                   d.TestDtlID,
                                   d.SlNo,
                                   d.ParameterName,
                                   d.Specification,
                                   d.Result
                               }).ToList();

                return dtlList;
            }
        }
    }
}