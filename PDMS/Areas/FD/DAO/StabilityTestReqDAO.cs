using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class StabilityTestReqDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        
        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var AllProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.FDStabilityBatchTrials select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department
                                      }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public object GetBatchList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var StabilityBatchList =
                    (from p in db.FDStabilityBatchTrials
                     where p.ProjectNo == ProjectNo
                     orderby p.ProjectNo, p.BatchNo
                     select new
                     {
                         p.BatchNo,
                         p.BatchSize
                     }).Distinct().ToList();
                return StabilityBatchList;
            }
        }

        public bool SaveStabilityTestReq(FDStabilityTestRequestMst mst, List<FDStabilityTestRequestDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.StabilityTestReqMstID == 0)
                    {
                        int no = (from a in db.FDStabilityTestRequestMsts
                                  where a.ProjectNo == mst.ProjectNo
                                  select a.TestReqNo).Count();

                        string tempNo = (no + 1).ToString("00");

                        string TestReqNo = "TR-" + mst.ProjectNo + tempNo;

                        mst.TestReqNo = TestReqNo;
                        mst.TestReqDate = DateTime.Now;
                        mst.PreparedBy = userId.ToString();
                        db.FDStabilityTestRequestMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.FDStabilityTestRequestMsts.Where(w => w.StabilityTestReqMstID == mst.StabilityTestReqMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                            item.SampleDetails = mst.SampleDetails;
                            item.SampleQty = mst.SampleQty;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.StabilityTestReqMstID.ToString();
                    MaxCode = mst.TestReqNo;
                    //  MaxCode = mst.InformProjectItemMstID.ToString();
                    _adt.InsertAudit("frmStabilityTestReq", "FDStabilityTestRequestMst", IUMode, mst.ProjectNo, mst.StabilityTestReqMstID);

                    var minDate = db.FDStabilityTestRequestMsts.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.TestReqDate);
                    var maxDate = db.FDStabilityTestRequestMsts.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.TestReqDate);

                    var noOfTestReq = (from a in db.FDStabilityTestRequestMsts
                                       where a.ProjectNo == mst.ProjectNo
                                       select a.TestReqNo).Count();

                    var status = "No of Test Request Send :" + " " + noOfTestReq;

                    var enteredBy = userId.ToString();
                    DateTime enteredate = DateTime.Now;
                    _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, mst.StabilityTestReqMstID);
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
                    var del = (from y in db.FDStabilityTestRequestDtls
                               where y.StabilityTestReqMstID == mst.StabilityTestReqMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.FDStabilityTestRequestDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.StabilityTestReqMstID = mst.StabilityTestReqMstID;

                            db.FDStabilityTestRequestDtls.Add(fdDtl);
                            db.SaveChanges();
                            _adt.InsertAudit("frmStabilityTestReq", "FDStabilityTestRequestDtl", IUMode, mst.ProjectNo, fdDtl.StabilityTestReqDtlID);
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

        //public int GetSlNo(int  mstId)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        int slno = (from a in db.FDStabilityTestRequestMsts
        //                    join r in db.FDStabilityTestRequestDtls on a.StabilityTestReqMstID equals r.StabilityTestReqMstID
        //                    where a.StabilityTestReqMstID == mstId
        //                    select r.SlNo).Count();

        //        int SlNo = slno + 1;

        //        return SlNo;
        //    }
        //}

        public object GetStabilityTestReqMstList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var dtlList = (from m in db.FDStabilityTestRequestMsts
                               join p in db.VW_ProductInfo on m.ProjectNo equals p.ProjectNo
                               join r in db.EmpProjectMappings on m.ProjectNo equals r.ProjectNo
                               where r.EmployeeID == empId
                               orderby m.ProjectNo descending, m.BatchNo, m.TestReqNo
                               select new
                               {
                                   m.StabilityTestReqMstID,
                                   m.ProjectNo,
                                   p.GenericStrength,
                                   p.Department,
                                   TherapeuticClass = p.TherapeuticName,
                                   DosageForm = p.DosageName,
                                   m.BatchNo,
                                   m.BatchSize,
                                   m.TestReqNo,
                                   m.TestReqDate,
                                   m.SampleDetails,
                                   m.SampleQty,
                                   m.UnitMeasure,
                                   m.Remarks
                               }).ToList().OrderByDescending(x => x.ProjectNo);

                return dtlList;
            }
        }

        public object GetStabilityTestReqDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from m in db.FDStabilityTestRequestMsts
                               join d in db.FDStabilityTestRequestDtls on m.StabilityTestReqMstID equals d.StabilityTestReqMstID
                               where m.StabilityTestReqMstID == mstId
                               select new
                               {
                                   d.StabilityTestReqMstID,
                                   d.StabilityTestReqDtlID,
                                   d.SlNo,
                                   d.ParameterName
                               }).ToList();

                return dtlList;
            }
        }
    }
}