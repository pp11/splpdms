using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class FinalStpSpecPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.AdlStabilityStudyMsts select c.ProjectNo).Contains(pa.ProjectNo)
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
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertFinalStpSpecPrepare(AdlFpFinalStpSpecPrepare adlFpFinalStpSpecPrepare, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";

            if (adlFpFinalStpSpecPrepare != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpFinalStpSpecPrepare.PreparedBy = empId;
                        obj.AdlFpFinalStpSpecPrepares.Add(adlFpFinalStpSpecPrepare);
                        obj.SaveChanges();

                        MaxID = adlFpFinalStpSpecPrepare.FinalStpSpecID.ToString();

                        _adt.InsertAudit("frmFinalStpSpecPrepare", "AdlFpFinalStpSpecPrepare", IUMode, adlFpFinalStpSpecPrepare.ProjectNo, adlFpFinalStpSpecPrepare.FinalStpSpecID);

                        var minDate = obj.AdlFpFinalStpSpecPrepares.Where(x => x.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.AdlFpFinalStpSpecPrepares
                                            where a.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.AdlFpFinalStpSpecPrepares.Where(x => x.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empId;

                        var specCount = (from a in obj.AdlFpFinalStpSpecPrepares
                                         where a.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var stpCount = (from a in obj.AdlFpFinalStpSpecPrepares
                                        where a.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (specCount > 0 && stpCount > 0)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(adlFpFinalStpSpecPrepare.ProjectNo, "", formName, deptName, minDate, mDate, _status, enteredBy, adlFpFinalStpSpecPrepare.FinalStpSpecID);

                        return true;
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
            return false;
        }

        public bool UpdateFinalStpSpecPrepare(AdlFpFinalStpSpecPrepare adlFpFinalStpSpecPrepare, string formName, string deptName)
        {
            //bool isTrue = ;
            IUMode = "U";
            if (adlFpFinalStpSpecPrepare != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlFpFinalStpSpecPrepares.Attach(adlFpFinalStpSpecPrepare);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpFinalStpSpecPrepare.PreparedBy = empId;
                        var entry = db.Entry(adlFpFinalStpSpecPrepare);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ShareDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlFpFinalStpSpecPrepare.FinalStpSpecID.ToString();

                        _adt.InsertAudit("frmFinalStpSpecPrepare", "AdlFpFinalStpSpecPrepare", IUMode, adlFpFinalStpSpecPrepare.ProjectNo, adlFpFinalStpSpecPrepare.FinalStpSpecID);

                        var minDate = db.AdlFpFinalStpSpecPrepares.Where(x => x.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.AdlFpFinalStpSpecPrepares
                                            where a.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.AdlFpFinalStpSpecPrepares.Where(x => x.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empId;

                        var specCount = (from a in db.AdlFpFinalStpSpecPrepares
                                         where a.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var stpCount = (from a in db.AdlFpFinalStpSpecPrepares
                                        where a.ProjectNo == adlFpFinalStpSpecPrepare.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (specCount > 0 && stpCount > 0)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(adlFpFinalStpSpecPrepare.ProjectNo, "", formName, deptName, minDate, mDate, _status, enteredBy, adlFpFinalStpSpecPrepare.FinalStpSpecID);

                        return true;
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
            return false;
        }

        public object GetFinalStpSpecPrepareList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var finalStpSpecPrepareList = (from a in db.AdlFpFinalStpSpecPrepares
                                               join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                               join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                               where r.EmployeeID == empId
                                               orderby a.ProjectNo descending
                                               select new
                                               {
                                                   a.FinalStpSpecID,
                                                   a.ProjectNo,
                                                   b.GenericStrength,
                                                   a.MethodType,
                                                   b.DosageForm,
                                                   b.DosageName,
                                                   b.Department,
                                                   b.TherapeuticName,
                                                   a.StartDate,
                                                   a.EndDate,
                                                   a.ShareDate,
                                                   a.Remarks
                                               }).ToList().OrderByDescending(x => x.ProjectNo);

                return finalStpSpecPrepareList;
            }
        }

        public string GetDuplicateMethod(string projectNo, string methodType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.AdlFpFinalStpSpecPrepares
                            where a.ProjectNo == projectNo
                               && a.MethodType == methodType
                            select a.ProjectNo).Count();

                string countMethodType = slno.ToString();
                return countMethodType;
            }
        }
    }
}