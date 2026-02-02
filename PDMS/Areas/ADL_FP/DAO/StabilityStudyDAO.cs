using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class StabilityStudyDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.FDStabilityTestRequestMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.AdlStabilityStudyMsts select x.TestReqNo).Contains(a.TestReqNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.TestReqNo,
                                a.TestReqDate,
                                a.BatchNo,
                                a.BatchSize,
                                a.SampleDetails,
                                a.SampleQty,
                                a.UnitMeasure,
                                mstRemarks = a.Remarks
                            }).Distinct().ToList();

                return list;
            }
        }

        public object GetParameter(string projectNo, string testReqNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (

                            from c in db.FDStabilityTestRequestMsts
                            join d in db.FDStabilityTestRequestDtls on c.StabilityTestReqMstID equals d.StabilityTestReqMstID
                            where c.ProjectNo == projectNo
                            && c.TestReqNo == testReqNo
                            select new
                            {
                                d.SlNo,
                                d.ParameterName
                            }).ToList();

                return list;
            }
        }

        public bool InsertOrUpdateData(AdlStabilityStudyMst stabilityMst, List<AdlStabilityStudyDtl> stabilityDtl, string formName, string deptName)
        {
            bool isTrue = false;
            string durationName = "";
            string status = "";
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            IUMode = "I";

            if (stabilityMst.ADLStabilityStudyMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //tfrMstDb.TfrDate = DateTime.Today;
                        //tfrMstDb.PreparedDate = DateTime.Today;
                        stabilityMst.TestBy = userId.ToString();
                        obj.AdlStabilityStudyMsts.Add(stabilityMst);
                        obj.SaveChanges();

                        MaxID = stabilityMst.ADLStabilityStudyMstID.ToString();

                        _adt.InsertAudit("frmStabilityStudy", "StabilityStudy", IUMode, stabilityMst.ProjectNo, userId);

                        var minDate = obj.AdlStabilityStudyMsts.Where(x => x.ProjectNo == stabilityMst.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.AdlStabilityStudyMsts
                                            where a.ProjectNo == stabilityMst.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.AdlStabilityStudyMsts.Where(x => x.ProjectNo == stabilityMst.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var durationList = (from a in obj.AdlStabilityStudyMsts
                                            where a.ProjectNo == stabilityMst.ProjectNo
                                            select new
                                            {
                                                a.Duration,
                                                a.BatchNo
                                            })
                                            .ToList();

                        if (durationList.Any())
                        {
                            foreach (var item in durationList)
                            {
                                if (durationName == "")
                                {
                                    durationName = item.Duration;
                                }
                                else
                                {
                                    durationName = durationName + ',' + item.Duration;
                                }
                            }

                            status = durationName + " " + "Stability Complete";
                        }
                        else
                        {
                            status = "Stability Not Done";
                        }

                        var enteredBy = userId.ToString();

                        _adt.InsertActivityStatus(stabilityMst.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, stabilityMst.ADLStabilityStudyMstID);

                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.AdlStabilityStudyMsts.Attach(stabilityMst);
                        var entry = db.Entry(stabilityMst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Duration).IsModified = true;
                        entry.Property(e => e.StabilityResult).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        entry.Property(e => e.ModeOfPackaging).IsModified = true;
                        entry.Property(e => e.StorageCondition).IsModified = true;
                        entry.Property(e => e.FDShareDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        db.SaveChanges();

                        MaxID = stabilityMst.ADLStabilityStudyMstID.ToString();

                        _adt.InsertAudit("frmStabilityStudy", "StabilityStudy", IUMode, stabilityMst.ProjectNo, userId);

                        var minDate = db.AdlStabilityStudyMsts.Where(x => x.ProjectNo == stabilityMst.ProjectNo).Max(s => s.StartDate);

                        var endDateCount = (from a in db.AdlStabilityStudyMsts
                                            where a.ProjectNo == stabilityMst.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.AdlStabilityStudyMsts.Where(x => x.ProjectNo == stabilityMst.ProjectNo).Min(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }

                        var durationList = (from a in db.AdlStabilityStudyMsts
                                            where a.ProjectNo == stabilityMst.ProjectNo
                                            select new
                                            {
                                                a.Duration,
                                                a.BatchNo
                                            })
                                        .ToList();

                        if (durationList.Any())
                        {
                            foreach (var item in durationList)
                            {
                                if (durationName == "")
                                {
                                    durationName = item.Duration;
                                }
                                else
                                {
                                    durationName = durationName + ',' + item.Duration;
                                }
                            }

                            status = durationName + " " + "Stability Complete";
                        }
                        else
                        {
                            status = "Stability Not Done";
                        }

                        var enteredBy = userId.ToString();

                        _adt.InsertActivityStatus(stabilityMst.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, stabilityMst.ADLStabilityStudyMstID);

                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        isTrue = false;
                    }
                }
            }

            if (isTrue)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in obj.AdlStabilityStudyDtls
                                 where y.ADLStabilityStudyMstID == stabilityMst.ADLStabilityStudyMstID
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            obj.AdlStabilityStudyDtls.RemoveRange(x);
                            obj.SaveChanges();
                        }
                        if (stabilityDtl != null)
                        {
                            foreach (var rec in stabilityDtl)
                            {
                                rec.ADLStabilityStudyMstID = stabilityMst.ADLStabilityStudyMstID;
                                obj.AdlStabilityStudyDtls.Add(rec);
                                obj.SaveChanges();
                            }
                        }
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        isTrue = false;
                    }
                }
            }

            return isTrue;
        }

        

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlStabilityStudyMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.FDStabilityTestRequestMsts on a.ProjectNo equals c.ProjectNo
                            join d in db.EmpProjectMappings on a.ProjectNo equals d.ProjectNo
                            where a.TestReqNo == c.TestReqNo
                            && d.EmployeeID == empId
                            select new
                            {
                                a.ADLStabilityStudyMstID,
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.TestReqNo,
                                a.TestReqDate,
                                a.Duration,
                                a.StabilityResult,
                                a.StartDate,
                                a.EndDate,
                                a.ModeOfPackaging,
                                a.StorageCondition,
                                a.TestBy,
                                a.FDShareDate,
                                a.Remarks,
                                c.BatchNo,
                                c.BatchSize,
                                c.SampleDetails,
                                c.SampleQty,
                                c.UnitMeasure,
                                mstRemarks = c.Remarks
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }
        internal object SearchDtl(string mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intAdlStabilityStudyMstId = Convert.ToInt32(mstId);

                var list = (from b in db.AdlStabilityStudyDtls
                            where b.ADLStabilityStudyMstID == intAdlStabilityStudyMstId
                            select new
                            {
                                b.SlNo,
                                b.ParameterName,
                                b.ExpectedResult,
                                b.ActualResult
                            }).Distinct().ToList();

                return list;
            }
        }
        public object GetProjectListForStabilityRpt()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.FDBatchTrials
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join u in db.ProjectApprovalMsts on b.ProjectNo equals u.ProjectNo
                            join cmp in db.CompanyInfoes on u.CompanyCode equals cmp.CompanyCode
                            join unt in db.CompUnitInfoes on u.CompUnitCode equals unt.CompUnitCode
                            join d in db.EmpProjectMappings on a.ProjectNo equals d.ProjectNo
                            where d.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                b.TherapeuticName,
                                cmp.CompanyCode,
                                cmp.CompanyName,
                                unt.CompUnitCode,
                                unt.CompUnitName,
                                a.StartDate,
                                a.EndDate,
                                a.Remarks,
                            }).ToList();
                return list;
            }
        }

        public object GetStabilityRpt(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = db.VW_RPT_StabilityStudy.Where(x => x.ProjectNo == projNo).Distinct().ToList();
                return list;
            }
        }
    }
}