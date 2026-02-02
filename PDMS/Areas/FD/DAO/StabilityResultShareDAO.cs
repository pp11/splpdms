using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class StabilityResultShareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlStabilityStudyMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.FDStabilityBatchTrials on a.ProjectNo equals c.ProjectNo
                            join d in db.PackagingModeInfoes on a.ModeOfPackaging equals d.PackagingCode
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where !(from x in db.FDStabilityResultShares select x.TestReqNo).Contains(a.TestReqNo)
                            && a.BatchNo == c.BatchNo
                            && e.EmployeeID == empId
                            && a.FDShareDate != null
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.TestReqNo,
                                a.TestReqDate,
                                a.BatchNo,
                                c.BatchSize,
                                a.Duration,
                                a.StorageCondition,
                                a.StartDate,
                                a.EndDate,
                                ModeOfPackaging = d.PackagingName,
                                Result = a.StabilityResult,
                                a.ADLStabilityStudyMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InserData(FDStabilityResultShare data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();
            string depID = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.ShareBy = empID;
                        obj.FDStabilityResultShares.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.StabilityReportShareID.ToString();
                        _adt.InsertAudit("frmStabilityResultShare", "StabilityResultShare", IUMode, data.ProjectNo, data.StabilityReportShareID);

                        var minDate = obj.FDStabilityResultShares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.QAShareDate);
                        var maxDate = obj.FDStabilityResultShares.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.QAShareDate);

                        var status = "";

                        if (data.QAShareDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, maxDate, status, empID, data.StabilityReportShareID);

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

        public bool UpdateData(FDStabilityResultShare data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            string empID = HttpContext.Current.Session["empID"].ToString();
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        data.ShareBy = empID;
                        db.FDStabilityResultShares.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.QAShareDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        MaxID = data.StabilityReportShareID.ToString();
                        isTrue = true;

                        _adt.InsertAudit("frmStabilityResultShare", "StabilityResultShare", IUMode, data.ProjectNo, data.StabilityReportShareID);

                        var minDate = db.FDStabilityResultShares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.QAShareDate);
                        var maxDate = db.FDStabilityResultShares.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.QAShareDate);

                        var status = "";

                        if (data.QAShareDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, maxDate, status, empID, data.StabilityReportShareID);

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

        public object SearchData()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from a in db.FDStabilityResultShares
                            join c in db.FDStabilityTestRequestMsts on a.TestReqNo equals c.TestReqNo
                            join e in db.AdlStabilityStudyMsts on a.TestReqNo equals e.TestReqNo
                            join f in db.PackagingModeInfoes on e.ModeOfPackaging equals f.PackagingCode
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join h in db.EmpProjectMappings on a.ProjectNo equals h.ProjectNo
                            where h.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.TestReqNo,
                                a.TestReqDate,
                                a.BatchNo,
                                c.BatchSize,
                                a.Duration,
                                e.StorageCondition,
                                ModeOfPackaging = f.PackagingName,
                                a.Result,
                                a.QAShareDate,
                                a.Remarks,
                                a.ShareBy,
                                a.StabilityReportShareID,
                                e.ADLStabilityStudyMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}