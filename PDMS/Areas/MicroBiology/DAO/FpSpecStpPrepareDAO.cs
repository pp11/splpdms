using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class FpSpecStpPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from p in db.FDBatchTestRequestMsts
                                      join pa in db.VW_ProductInfo on p.ProjectNo equals pa.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      orderby p.ProjectNo descending
                                      select new
                                      {
                                          p.ProjectNo,
                                          pa.ApprovalDate,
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

        public bool InsertFpSpecStpPrepare(MicroFpSpecStpPrepare microFpSpecStpPrepare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (microFpSpecStpPrepare != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        microFpSpecStpPrepare.PreparedBy = empID;
                        obj.MicroFpSpecStpPrepares.Add(microFpSpecStpPrepare);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = microFpSpecStpPrepare.SpecStpID.ToString();

                        microFpSpecStpPrepare.SpecStpID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmFpSpecStpPrepare", "MicroFpSpecStpPrepare", IUMode, microFpSpecStpPrepare.ProjectNo, microFpSpecStpPrepare.SpecStpID);

                        var minDate = obj.MicroFpSpecStpPrepares.Where(x => x.ProjectNo == microFpSpecStpPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.MicroFpSpecStpPrepares
                                            where a.ProjectNo == microFpSpecStpPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.MicroFpSpecStpPrepares.Where(x => x.ProjectNo == microFpSpecStpPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;

                        var SpecCount = (from a in obj.MicroFpSpecStpPrepares
                                         where a.ProjectNo == microFpSpecStpPrepare.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var StpCount = (from a in obj.MicroFpSpecStpPrepares
                                        where a.ProjectNo == microFpSpecStpPrepare.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (SpecCount > 0 && StpCount > 0)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(microFpSpecStpPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpSpecStpPrepare.SpecStpID);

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

        public bool UpdateFpSpecStpPrepare(MicroFpSpecStpPrepare microFpSpecStpPrepare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (microFpSpecStpPrepare != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroFpSpecStpPrepares.Attach(microFpSpecStpPrepare);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        microFpSpecStpPrepare.PreparedBy = empID;
                        var entry = db.Entry(microFpSpecStpPrepare);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.MethodType).IsModified = false;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = microFpSpecStpPrepare.SpecStpID.ToString();

                        _adt.InsertAudit("frmFpSpecStpPrepare", "MicroFpSpecStpPrepare", IUMode, microFpSpecStpPrepare.ProjectNo, microFpSpecStpPrepare.SpecStpID);

                        var minDate = db.MicroFpSpecStpPrepares.Where(x => x.ProjectNo == microFpSpecStpPrepare.ProjectNo).Max(s => s.StartDate);

                        var endDateCount = (from a in db.MicroFpSpecStpPrepares
                                            where a.ProjectNo == microFpSpecStpPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.MicroFpSpecStpPrepares.Where(x => x.ProjectNo == microFpSpecStpPrepare.ProjectNo).Min(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;

                        var SpecCount = (from a in db.MicroFpSpecStpPrepares
                                         where a.ProjectNo == microFpSpecStpPrepare.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var StpCount = (from a in db.MicroFpSpecStpPrepares
                                        where a.ProjectNo == microFpSpecStpPrepare.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (SpecCount > 0 && StpCount > 0)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(microFpSpecStpPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, microFpSpecStpPrepare.SpecStpID);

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

        public object GetFpSpecStpPrepareList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var FpSpecStpPrepareList = (from a in db.MicroFpSpecStpPrepares
                                            join d in db.VW_ProductInfo on a.ProjectNo equals d.ProjectNo
                                            join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                            where r.EmployeeID == empId
                                            orderby a.ProjectNo descending
                                            select new
                                            {
                                                a.SpecStpID,
                                                a.ProjectNo,
                                                d.GenericStrength,
                                                d.DosageName,
                                                d.TherapeuticName,
                                                d.Department,
                                                a.MethodType,
                                                a.StartDate,
                                                a.EndDate,
                                                a.Remarks
                                            }
                ).ToList();
                return FpSpecStpPrepareList;
            }
        }

        public string GetDuplicateMethod(string ProjectNo, string MethodType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.MicroFpSpecStpPrepares
                            where a.ProjectNo == ProjectNo
                            && a.MethodType == MethodType
                            select a.ProjectNo).Count();

                string countMethodType = slno.ToString();
                return countMethodType;
            }
        }
    }
}